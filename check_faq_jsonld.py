#!/usr/bin/env python3
"""Check that the FAQPage JSON-LD answers match the visible FAQ."""

from __future__ import annotations

import html
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

DEFAULT_HTML = Path(__file__).resolve().parent / "docs" / "index.html"
BLOCK_TAGS = {
    "address", "article", "aside", "blockquote", "br", "dd", "div", "dl", "dt",
    "figcaption", "figure", "footer", "h1", "h2", "h3", "h4", "h5", "h6",
    "header", "hr", "li", "main", "nav", "ol", "p", "pre", "section", "table",
    "tbody", "td", "tfoot", "th", "thead", "tr", "ul",
}


def clean(text: str, unescape_entities: bool = False) -> str:
    if unescape_entities:
        text = html.unescape(text)
    return re.sub(r"\s+", " ", text).strip()


class FaqParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ld_blocks: list[str] = []
        self.faqs: list[dict[str, str]] = []
        self._ld_chunks: list[str] | None = None
        self._detail: dict[str, list[str]] | None = None
        self._details_depth = 0
        self._in_summary = False

    def _append(self, text: str) -> None:
        if self._detail is None:
            return
        key = "question" if self._in_summary else "answer"
        self._detail[key].append(text)

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attrs_dict = {k.lower(): (v or "") for k, v in attrs}
        if tag == "script" and attrs_dict.get("type", "").lower() == "application/ld+json":
            self._ld_chunks = []
            return

        if self._detail is None:
            if tag == "details" and "faq-item" in attrs_dict.get("class", "").split():
                self._detail = {"question": [], "answer": []}
                self._details_depth = 1
                self._in_summary = False
            return

        if tag == "details":
            self._details_depth += 1
        elif tag == "summary":
            self._in_summary = True
        elif tag in BLOCK_TAGS:
            self._append(" ")

    def handle_endtag(self, tag: str) -> None:
        if tag == "script" and self._ld_chunks is not None:
            self.ld_blocks.append("".join(self._ld_chunks))
            self._ld_chunks = None
            return

        if self._detail is None:
            return

        if tag == "summary":
            self._in_summary = False
        elif tag == "details":
            self._details_depth -= 1
            if self._details_depth == 0:
                self.faqs.append({
                    "question": clean("".join(self._detail["question"])),
                    "answer": clean("".join(self._detail["answer"])),
                })
                self._detail = None
                self._in_summary = False
        elif tag in BLOCK_TAGS:
            self._append(" ")

    def handle_data(self, data: str) -> None:
        if self._ld_chunks is not None:
            self._ld_chunks.append(data)
        elif self._detail is not None:
            self._append(data)


def load_schema_faq(blocks: list[str]) -> list[dict[str, str]]:
    faq_page = None
    for block in blocks:
        try:
            data = json.loads(block)
        except ValueError:
            continue
        items = data if isinstance(data, list) else [data]
        for item in items:
            if isinstance(item, dict) and item.get("@type") == "FAQPage":
                faq_page = item
                break
        if faq_page is not None:
            break

    if faq_page is None:
        raise ValueError("FAQPage JSON-LD block not found")

    entries = faq_page.get("mainEntity", [])
    if not isinstance(entries, list):
        raise ValueError("FAQPage mainEntity is not a list")

    result = []
    for entry in entries:
        if not isinstance(entry, dict):
            raise ValueError("FAQPage mainEntity entry is not an object")
        answer_obj = entry.get("acceptedAnswer", {})
        result.append({
            "question": clean(str(entry.get("name", "")), unescape_entities=True),
            "answer": clean(
                str(answer_obj.get("text", "")) if isinstance(answer_obj, dict) else "",
                unescape_entities=True,
            ),
        })
    return result


def first_difference(left: str, right: str) -> str:
    limit = min(len(left), len(right))
    index = next((i for i in range(limit) if left[i] != right[i]), limit)
    start = max(0, index - 40)
    end = min(max(len(left), len(right)), index + 80)
    return (
        f"first difference at character {index}:\n"
        f"  schema:  {left[start:end]!r}\n"
        f"  visible: {right[start:end]!r}"
    )


def main() -> int:
    html_path = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_HTML
    if not html_path.exists():
        print(f"ERROR: HTML file not found: {html_path}", file=sys.stderr)
        return 1

    parser = FaqParser()
    parser.feed(html_path.read_text(encoding="utf-8"))
    parser.close()

    try:
        schema_entries = load_schema_faq(parser.ld_blocks)
    except ValueError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    visible_entries = parser.faqs
    errors: list[str] = []

    if len(schema_entries) != len(visible_entries):
        errors.append(
            f"count mismatch: {len(schema_entries)} schema entries, "
            f"{len(visible_entries)} visible FAQ entries"
        )

    for index, (schema, visible) in enumerate(zip(schema_entries, visible_entries), 1):
        if schema["question"] != visible["question"]:
            errors.append(
                f"question mismatch at item {index}:\n"
                f"  schema:  {schema['question']!r}\n"
                f"  visible: {visible['question']!r}"
            )
        if schema["answer"] != visible["answer"]:
            errors.append(
                f"answer mismatch at item {index} ({schema['question']}):\n"
                + first_difference(schema["answer"], visible["answer"])
            )

    if errors:
        print(f"FAIL: {len(errors)} problem(s) found in {html_path}", file=sys.stderr)
        for error in errors:
            print(f"- {error}", file=sys.stderr)
        return 1

    print(
        f"OK: all {len(schema_entries)} FAQPage JSON-LD answers match the visible FAQ "
        f"in {html_path.as_posix()}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
