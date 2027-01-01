📋 Changelog 📋

📅 01.01.27 - Version 1.1.32

🆕 New Features
🆕 MCP Onboarding Checks And Rejected Capabilities: the MCP tab shows a plain checklist for each server: Connection, Handshake, Sign in, Server reachable, Tools found, Tool schemas and Capabilities. Each check shows as passed or needs attention. The tab also lists each capability the server rejected or did not offer in plain words, for example that a long task must finish in a single request, that progress is not shown while a tool runs, or that a running tool cannot be stopped from the app. Older server reports stay readable.
🆕 Missed Chat Events Replay After A Reconnect: the chat stream now acknowledges each turn event it shows. After a reconnect, only the events that were not acknowledged are replayed, and the app resumes its session. An unknown event id is ignored with one warning.

🔄 Improvements & Changes
🔄 The Prompt Queue Fits The Chat Layout: while prompts wait for the current turn, the prompt queue window now sits in the layout flow, so chat content and the status line move up instead of being covered. Rows keep the drag grip, the prompt text and the Apply, Edit and Delete buttons. The top grip resizes the window and remembers its height, and rows reorder by pointer drag or with the arrow keys.
🔄 OpenUI Answers Repair Before The Markdown Fallback: when an OpenUI answer has no valid program, simple Markdown is first converted to one OpenUI program. If that fails, one model repair runs per turn with a token cap and the remaining turn time. A repaired answer must keep the exact words and numbers of the original, pass the schema check and go through review. When repair fails, the answer downgrades to the default Markdown view and the turn is marked as a fallback.
🔄 A Write Reminder Only For A Real Save Ask: the write reminder is added only when the turn has a workspace, a write tool, no write receipt and either an explicit save request or an approved pending write action. Plain chat requests get no reminder, an approved write action keeps the reminder after an earlier attempt, and pasted content such as code, quotes and email quote headers is ignored when the request is checked. Save words cover English, German, Spanish and French.
🔄 Code Search Ranks The Definition First: code search skips matches inside strings and comments, ranks the declared symbol above other hits and rebuilds a stale index after a miss.
🔄 Window Corners And The Region Selector Follow The Theme: the window chrome corner cutout and edge follow the theme radius, the region selector backdrop and selection follow the theme colours, and the chat screenshot border and the icon rail follow the theme.

🐛 Bug Fixes
🐛 Web Research Stays On The Request: a web lookup turn no longer arms memory search or opens an unrelated library document. Single word library stems and trigger phrases need a direct cue, trigger phrases match whole words only, and memory triggers and document names are matched only in the current request and not inside pasted text. The changelog.md file name stays in the library read vocabulary. A memory search result now has the same shape as other tool results, so a turn that reads memory no longer fails.
🐛 A Failed Turn Answers Through The Recovery Model: when a turn fails before the answer finishes, the recovery model writes an answer through the delivery gate and the OpenUI guard instead of only the generic failure notice. A raised turn error takes the same recovery path, and the research evidence notice runs on the recovered answer before it is published.
🐛 Code Claims Cite The File And Line They Name: a file or symbol name in a claim now decides which code record supports it, a claim with no matching code anchor is no longer accepted, and each code search hit keeps its own file and line as the evidence location.
🐛 An OpenUI Turn Without A Program Uses The Default View: a new delivery check sends an OpenUI turn without a valid program to the default Markdown view and records the missing program. The reviewer and delivery checks share one format rule, and repeated review retries for the same missing format answer stop.
🐛 MCP Servers Complete The Handshake Without A Session Header: after a successful initialize, the server receives the initialized notification, with the session header only when the server supplied one. A resumed session does not send it again, a reconnect that initializes again does, and an initialize error fails the handshake without sending it.
🐛 Packaged Builds Carry Monid And OpenAlex MCP Servers: the Monid and OpenAlex server files and tool schema files now ship in the packaged app, so both MCP families are available in an install.
🐛 The Server Starts Without Tkinter: the server no longer loads the Tkinter library when it starts, so a headless or minimal system starts without the desktop library.
🐛 The Tray Order Check Confirms The Seen Icons: after an apply or a restore, the tray order is marked as verified only when the moved icons were read back in the requested order, and an empty read back is rejected.
🐛 A Tool Word Pulls Only Its Own Tool: a family pattern on an MCP server no longer credits sibling tools, so a word that belongs to one tool does not pull a different tool from the same server into the answer.

🛡️ Security & Stability
🛡️ Logs Stay Free Of User Text: log lines show lengths, counts and exception class names instead of message text, file names, queries and raw error messages, and a few noisy third party loggers stay at WARNING.
🛡️ The Trace Archive Redacts Prompt Fields: the trace archive now redacts the turn message, the run summary objective and any trace span that echoes the message; memory readback spans keep only a length. Route warnings include the trace id.
🛡️ Approvals Bind To The Arguments That Run: the final approval check uses the normalized arguments the tool receives, so an approval for the raw call no longer covers repaired arguments. A mixed batch of reads and writes is blocked as a unit.
🛡️ An Uncertain Tool Side Effect Is Not Sent Twice: after a timeout or a crash, a stale write claim settles as outcome unknown unless the provider supports deduplication or reconciliation proved the write did not run. A confirmed outcome is replayed instead of sent again, so a write is not repeated blindly.

📅 29.12.26 - Version 1.1.31

🔄 Improvements & Changes
🔄 OpenUI Validation Contract Shared With The Renderer: the frontend validates identifiers, strings, numbers, references, cycles, action lists and orphaned definitions from a shared contract, and splits raw helper programs. Backend and renderer checks run against the same contract.
🔄 OpenUI Repair Traces Are Counted Once: each OpenUI repair is recorded once per turn and rule with stage counts. Recovery counts are kept in fallback logs, trace metadata, delivery status and response metadata.

🐛 Bug Fixes
🐛 Recovered OpenUI Answers Keep Readable Content: malformed OpenUI programs are recovered as readable Markdown, and raw OpenUI statements are stripped from recovered prose and claim footers. Inline code and URL paths stay intact.
🐛 Raw Helper Programs And Parenthesized Footers Are Detected: raw helper programs and parenthesized footers no longer cause false schema errors. When direct finalization cannot recover content, the fixed OpenUI fallback notice is used.
🐛 Valid Content Stays Beside A Malformed Block: valid prose and valid OpenUI blocks remain when another block is malformed. The block notice appears only for the failed block. A valid raw OpenUI program is kept when a later fenced block is malformed, including when prose comes first, and only the malformed fence is replaced with the notice.
🐛 Mixed OpenUI Content Renders In Visible And Claim Views: prose and valid OpenUI blocks show together in visible and claim views, and the block notice shows only for failed blocks. The fallback status and reason code are recorded at each mutation boundary.

📅 27.12.26 - Version 1.1.30

🆕 New Features
🆕 Fallback Chains In The Health Dashboard: the Fallback Chains card groups rows into Chat, Routing, Quality and Status tabs. Each row has a stable role key and issue count, each tab shows a badge, and the selected tab resets when it is missing. All eight roles are listed, the judge default fallback links are added, and the binding check covers every role slot. Loading, error and empty states use the shared loader, and switching a tab keeps panels mounted.
🆕 Linux And macOS Support: on Linux the desktop folder and the installed app location resolve from XDG paths, launchers show names without the .desktop suffix, and Open Terminal supports ptyxis, kgx and other emulators with the selected folder. macOS builds convert a brand .ico or .png to .icns, pad a non square icon instead of stretching it, and find Cargo and Tesseract in Homebrew paths. 

🔄 Improvements & Changes
🔄 Shipped macOS App Name Follows The Brand: the app ships as Sorana.app, and Info.plist uses the brand name. Tier and mode stay in the build folder path and the log.
🔄 Chat Chrome And Memory Queue Health: the chat sidebar toggle moves into the top chrome for the main shell and chat windows, and chat window titles use a middle dot. Memory queue leases are hardened, and memory queue health shows in memory settings and agent memory tabs.
🔄 macOS Build Tooling: macos_ci.py reads the Actions quota, warns when the balance is low, supports --dry-run for local checks, and stores the last run per edition. The macOS workflow restores ccache, Cargo, pip and npm caches, with the ccache key following the source hash and a 2G CI cap.
🔄 macOS Fetch Keeps Each Edition: fetching a macOS artifact writes to its own dist-macos/<brand>-<tier>-<mode> folder and clears only that folder, so fetching one edition keeps the others.
🔄 A stale macOS fetch now says the artifact was downloaded and only the version check failed.
🔄 Forced Thinking And Reasoning Reserves: forced final answer rounds follow the user's thinking setting while tools stay suppressed, and the explicit force disable thinking path is kept. OpenUI and native reasoning reserves are added, retry and truncation caps are fixed, reasoning token usage is extracted, fallback notices are scoped from background jobs, the memory subgraph includes message_count, and empty provider responses are reported. Background memory workers share one job target helper, and the status and empty reply clauses combine without repeating a host.
🔄 OpenUI Schema Rules Come From The Shared Spec: the backend schema table is generated from the shared prompt spec, and the prompt no longer states Badge word limits, List item limits, or Table row and column limits that the schema does not enforce. A malformed program records a stable fallback reason code.
🔄 Build Script Version Step: the Windows build script asks for the brand version before a shell or Linux full build (auto increment patch, custom, or keep) and writes the version only after you confirm.

🐛 Bug Fixes
🐛 Retired Role Rows Stay Visible And Clearable: a saved role binding whose model is no longer discovered shows as a pinned unavailable row in GET /api/models, and Model Manager offers Clear <Role> menu items, so clearing a retired Memory binding lets memory fall back to Quick. Matching roles merge onto one row with the shared id matcher.
🐛 Memory Search Counts Active Rows: /api/memory/search counts active memory rows instead of the page length.
🐛 Windows Calls Stay Import Safe On POSIX: taskbar, tray, shell pins and window backend imports no longer reach Windows only calls on Linux and macOS, so the backend starts on POSIX hosts.
🐛 Duplicate Add Server Button Removed: the duplicate Add server button and the unused MCPServerDialog are removed, and the MCP wizard manager action opens the mcp-servers window.
🐛 Desktop Icons Menu Follows Capabilities: the Desktop icons menu item is gated on backend capabilities and shows the host reason. Update downloads point at the correct site or latest Aicono release, and the ripgrep install maps each host architecture to the real versioned asset.
🐛 A Repaired OpenUI Program Keeps Its Answer: an optional prop type mismatch or a pruned array item that the parser already repaired now renders the repaired program instead of replacing the whole answer with the raw source fallback. A required prop, nested path, parse, or runtime error still uses the Markdown fallback. The prompt checks the Card variant rule and the component variable rule, and the library check repairs safe parser mismatches.
🐛 Malformed OpenUI Programs Are Blocked Before Delivery: the OpenUI schema check runs before review and on every terminal, extraction, timeout, recursion and late fallback path, so malformed output cannot reach chat. A late response replacement runs the guard again, and the fallback marker cannot bypass schema rejection.
🐛 Trace Window Stops Its Update Loop: the TraceWindow canvas and SVG keep 100 percent width, and the resize observer compares each measurement with the current width, so a scrollbar width change no longer causes a repeated update loop or maximum update depth.

📅 26.12.26 - Version 1.1.29

🆕 New Features
🆕 Read Documents In The Right Panel Browser: text, HTML, Markdown, image and PDF files now open inside the local browser in the right panel. Markdown renders as a styled page, plain text and configuration files show in a formatted block, HTML files keep their own layout in a sandboxed frame, images scale to the page and PDF files open in a PDF frame. The page follows the light and dark theme, supports real links between local documents, and reloads when the file changes on disk or when the window gets focus again. A file over the read limit shows a notice that the file is longer than shown, and a failed read offers Open in default app and Try again.
🆕 Open Documents From Files And Canvas Cards: clicking a supported document in the right panel file explorer, or a document card on the workspace canvas, opens it in a browser tab in the right panel instead of the default app. Other file types still open in the default app.
🆕 Search Engine Roles, Fallback Tiers And Live Quota: the Search Engines wizard and the health card show each engine role (primary, fallback or manual), its fallback tier, the calls left this turn and its live quota state (ok, cooling, quota dead or unconfigured). You can save the fallback order, and fallback engines that are disabled or out of quota show why they did not run. A quota dead marker survives a restart, follows the provider reset time and clears when the API key changes.

🔄 Improvements & Changes
🔄 One List Of Supported Document Types: the panel file explorer, the panel browser and the canvas card handler now share one list of document types and one title helper, so the same file opens the same way from every entry point.
🔄 The File Explorer Has A Folder Path And Reveal: the right panel file explorer has a Folder path field, a Go to folder action and a Choose folder button. A row menu offers Open in Explorer and Open external viewer, and the panel opens the agent folder when the Workspace tab shows a managed source folder.
🔄 Web Search Records Skipped Fallback Engines: the tool call ledger (schema version 6) and the search result report list every fallback engine that was skipped and why (enough results, budget, quota dead, cooling or time budget). Chat web fetch and the MCP web server share one recovery path: a short page shows the SPA warning, a blocked page shows the 403 hint, and Firecrawl replaces it when configured.
🔄 Reviewer Evidence Fits Its Prompt Budget: reviewer evidence rows share one digest budget, a long numeric tool result can use the spare room, rows that still overflow keep both ends, and the reviewer prompt stays under a measured character ceiling. Evidence that was cut short is grouped behind one neutral note instead of appearing as a warning.
🔄 Memory Reads Stay Current: a tiny newer profile stub no longer hides a rich older profile, a self recall prompt keeps its readback hits ahead of background profiles, pending extraction and review entries now stay for 90 days instead of 14, and stale running extraction rows are closed as interrupted.

🐛 Bug Fixes
🐛 Numeric Answers Cite The Tool Payload: CoinGecko price rows cited an unrelated audit document and validation ran for five minutes. A single shared period word such as day no longer arms a document, a cue must point at the document name, rounded figures bind to the tool payload that holds them, every checkable figure in a claim must match evidence, signed figures keep their sign, and computed summaries (average, median, high to low decline, recovery, daily change, first to last change, total, range and ratio) are checked against the tool series. A numeric failure now records the written figure and a cause code (sign, rounding, field, date, value or computed).
🐛 Superseded Memories Stay Out Of Every Read Path: memory tools, prompts, profiles, review evidence, consolidation, retention, sync, staleness detection, search and stats now skip rows marked superseded. A superseded preference or style rule no longer blocks storing a new rule, and the agent sync memory count ignores superseded rows. A pending extraction entry now survives a close for 90 days.
🐛 A Refused Web Fetch Is Not Also A Search Snippet: a fetch that failed no longer appears in the Searched (not fetched) bucket, so the footer lists the URL once, in the Fetch failed bucket.
🐛 A Logging Failure Does Not Cost A Turn: a quality or review log call that raises is caught, so it cannot stop the answer or skip the quality state write.
🐛 Stray Tool Closing Tags Stay Out Of Answers: closing tags from an XML tool call whose opener never appeared no longer reach the reader or the claim reviewer.
🐛 Memory Profile Consolidation Turns Reasoning Fallback Off: single shot and iterative profile consolidation now disable the reasoning fallback, so a reasoning only reply no longer becomes an empty profile.
🐛 Right Panel State Stays In Its Window: each window now keeps its own right panel open state, width, tabs and browser history. The main, workspace agent and project windows no longer share or overwrite each other's panel tabs and recent pages, and the main window keeps the panel state saved by earlier versions.

📅 24.12.26 - Version 1.1.28

🆕 New Features
🆕 Quality Decision Reporting: every quality decision now carries a stable identifier and a schema version, and all quality decision writers use one transition path. A calibration report groups judge results by prompt hash, judge model, judge role, judge independence and response type. The reviewer statistics keep their old OpenTelemetry keys and add the skip and calibration reports.
🆕 A Leaner Chat Window Rail: the standalone chat window rail shows only the Agents and Close glyphs. About, Manage Models and Health stay reachable from the main window rail.

🔄 Improvements & Changes
🔄 One Visible Answer And One Judge View: reviewer, verdict, judge, completion, claim map and memory capture read one visible answer view and one judge input. Evidence records keep bounded full content, so source facts in the middle of a page reach the judge.
🔄 Judge Evidence Fits The Budget Better: judge evidence excerpts rank facts from the question and the visible answer, a small row set can use more of the digest budget, and tight payload budgets keep useful detail and section markers.
🔄 One Judge Outcome Path: one JudgeOutcome recorder owns judge results, with judge provenance, settled decision protection and fixed skip detail codes. Unsupported decision schema versions are rejected on read. The numeric judge score veto is retired from the quick round, the synthesis reviewer and the advisor check, while the grounding coverage floor and the advisor disagreement downgrade stay.
🔄 Shared Response Type Resolver: the quality decision helper and the publication ledger share one response type fallback order, and a stale delivery exemption cannot replace a settled decision type.
🔄 Finalizer And Evidence Cleanup: the finalizer, refusal reason handling and disabled server apology matcher use one result and ordered stages. Reviewer evidence text helpers moved into the shared judge evidence module, claim tokenization and entity matching share one date gate, and memory scope entity matching reuses its extracted names.

🐛 Bug Fixes
🐛 The Judge Sees The Facts On A Page: web research evidence kept only a 900 char preview, so facts in the middle of a five page turn never reached the judge. Evidence records now keep up to 4000 chars of full content, and the judge digest keeps the page facts.
🐛 An Oracle Draw Reaches The Judge: a nested I Ching draw now reaches the evidence envelope and the judge digest, with derived identities before the text packets. A stale turn 1 deferral notice stays out of the session evidence cache, and the 1200 char cache keeps the reading numbers.
🐛 Workspace MCP Servers Start: an enabled MCP server saved in a workspace agent as only an enabled flag now resolves the global server definition, so TMDB, CoinGecko and other external servers start and call tools. Explicit disabled entries stay disabled, structured binding overrides keep the global transport, args and prompt fields, and the tools summary resolves the same way.
🐛 MCP Prompt Cleanup Keeps Its Text: prompt injection skips explicit disabled servers and no longer appends their system prompt. Legacy prompt block cleanup keeps surrounding text, handles CRLF separators and repeated blocks, and strips stale MCP prompt sections when no server is enabled.
🐛 A Rejected Preserved Answer Keeps Its Reason: the refusal notice and logs now carry the real reason a preserved answer was rejected, and planning notes are told apart from a layer 4 rejection.
🐛 Disabled Server Apology Is Checked Tightly: confirmed structured failures are separated from the legacy apology matcher, and a partial answer still counts as an answer.
🐛 Chat Title Backfill Reports Skipped Sessions: apply and dry run use one scan, return the same skipped session count and follow the same limit rule.
🐛 The OpenAlex Board Filter Accepts Unnamed Icons: icons without a name field still match by title, author, year, open access and citations.

🛡️ Security & Stability
🛡️ Review Events Are Written Once: review events dedupe on the durable sink and a bounded process cache, and a failed review event write goes to a bounded retry queue. A failed quality decision write leaves state, skip counts and review events unchanged.
🛡️ Pending Judge Outcomes Are Bounded: the pending judge outcome field is declared in the state schema, keeps at most 8 entries, and a failed or empty terminal write restores the pending outcome.

📅 22.12.26 - Version 1.1.27

🆕 New Features
🆕 A Right Panel For Files, Terminal, Browser And Git: the main window and the workspace window now open a right panel from the top bar. It holds a file explorer, a live terminal, a local browser and a git log. Tabs keep their state, the tab menu sits in the window title bar, and the panel toggle sits beside the sash. The file explorer adds New file and New folder, a row context menu, Refresh and Retry, a limit notice for large folders, and a filter that searches every folder in the workspace. The terminal runs a live shell, interrupts a running command, stops child processes and keeps exit codes.
🆕 Monid As A Source And A Search Engine: a Monid workspace source opens posts as a board and groups them. A Monid MCP server, with an API key and help entry, serves web and LinkedIn search, and Monid web search works as a budgeted fallback engine. Posts open in the right panel browser on a double click, and the board offers filters, saved browser tabs and post actions.
🆕 OpenUI Answers: a new Default and OpenUI render path toggle renders an OpenUI fence as a rich answer with tabs, accordion, display elements and actions. Appearance gains OpenUI style presets that follow the theme, and answer typography is easier to read. Claims and citations map to the visible OpenUI text, and the format prompt follows the component catalog.
🆕 OpenAlex As A Workspace Source: an OpenAlex source reads papers into a board and groups them. A paper opens in the local browser, with filters, a tooltip and open access actions. An OpenAlex MCP server with API key auth ships beside it.
🆕 Prompt Queue While A Turn Runs: you can queue prompts from the composer while a turn is running. Queues are kept per conversation, survive a reload and a restart, reconnect to a running turn, and offer header controls plus undo for Clear and Delete.
🆕 A Prompt History Window: press ArrowUp in an empty composer to open your prompt history. The window is resizable, uses glyph buttons, and lets you edit and delete a stored prompt.
🆕 Vision Reasons And Screenshots In Chat: a failed vision call now reports the provider failure reason and shows a clear failed capture. A turn screenshot is stored on the user row and shown in the user bubble.
🆕 A Resizable Chat Sidebar: the chats sidebar is back with a drag sash to resize it.
🆕 Open Windows In The Rail: the shared window shell marks open agent windows in the rail, learns child windows on mount, and adopts a saved agent in the matching window scope.

🔄 Improvements & Changes
🔄 One Web Search Engine Ledger: every web search records the engine it used on the tool call ledger and on trace tool spans, and a shared audit helper reports which engine answered. Every engine fallback is recorded whether it came from chat, explorer or a fallback route.
🔄 Monid Quota And Safety: Monid engines share one quota cooldown and cache, honor a LinkedIn retry_after value, guard LinkedIn fetches, and clear the quota marker when the key is saved. A named engine that is disabled falls back to auto.
🔄 Workspace Canvas Split Into Parts: the canvas is split into frame components and board hooks, with the same frame behavior and tests.
🔄 Shared Folder Resolver: one resolver names the workspace folder for the rail, the System agent and the right panel.
🔄 Browser History And Embed Fallback: browser history keeps the page title and original URL, and a pasted embed URL shows the fallback view. A page link inside an embed opens in the external browser.
🔄 OpenUI Prompt And Parse Cleanup: the OpenUI prompt follows the component catalog, greetings no longer require OpenUI Lang, plain text renders safely, and a stale parse error during streaming is ignored.
🔄 Question Judge Gets Tool Evidence: the judge reads the evidence digest, the turn tool evidence and the vision observation, and status notices stay out of the quality score.
🔄 Monid And OpenAlex Filters Trimmed: unused tool filters are removed and shared link resolution is used for plan splitter links.

🐛 Bug Fixes
🐛 Chat Session Titles Read OpenUI Text: a session titled from an OpenUI reply now uses the visible text, not the fence label. Titles already saved with a fence label are repaired by a backfill.
🐛 An Empty Draft Reopens: reopening a chat with an empty draft now restores it and keeps the current vision evidence.
🐛 A Duplicate Turn Is Refused Cleanly: a duplicate turn refusal and a stop now reconcile, and delivery status follows the final text when it changes.
🐛 Prompt Queues Hold On Reconnect: saved queue rows are kept while the session list fails or a turn reconnects, an undo or retry hold is hardened, and session lookup retries after a failed New Chat.
🐛 A Clarification Turn Is Not Graded: a clarification turn and an app generated notice stay out of the quality judge, and the exemption holds through a withheld answer.
🐛 The Right Panel Keeps Its Window Behavior: the right panel opens in chat and workspace windows, uses the agent folder, keeps focus in its menu after a tab closes, and draws its menus on opaque theme surfaces.
🐛 The Rail Clears A Stale Window Glyph: a focused window updates the rail glyph, window close is announced before destroy, and the region selector overlay stays transparent.
🐛 The File Explorer Finds Folders And Limits: the filter walks every workspace folder, caches its search, reveals a match, and shows the entry limit notice instead of stopping.
🐛 Fitted Groups Stay Clear Of Board Controls: a fitted group stays clear of the board controls, and a double click in the overview reaches a grouped card.
🐛 Monid Posts Keep Their Group: a refreshed post list keeps each group by identity, a post tooltip is clamped, and every Monid platform is kept.
🐛 External Tools Are Discovered Safely: discovery, dispatch guard errors and schema promotion are hardened, and a refused discovery replay no longer records promotions.
🐛 Chat Ledger Reads Old Schema Versions Safely: the chat ledger schema version reader handles every row version.

🛡️ Security & Stability
🛡️ Monid Keys Stay In The Environment: the Monid key is read from MONID_LIVE_API_KEY, and no key is written to a config file.
🛡️ OpenUI Actions Wait For The Render Path: OpenUI actions are blocked while OpenUI is inactive, and the inspect widget is gated behind the developer debug flag.
🛡️ Usage Counters Stay Per Call: Monid usage counters are isolated per tool call context, and cooldown skips on a paid cap and clamps usage deltas.


📅 18.12.26 - Version 1.1.26

🆕 New Features
🆕 Remote MCP Servers Refresh Their Token And Recover: a remote MCP server now refreshes its access token on one shared path. A call or a tool discovery that gets an HTTP 401 retries once with a fresh token. A revoked sign in marks the server as signed out, and the server row and configure dialog show one Reconnect action. A shared notice shows the last refresh error, its time, and a live wait countdown. A token that another caller already refreshed is reused instead of a second exchange.
🆕 ListenBrainz Export Progress Survives A Restart: an export now records the real date range of the imported data, keeps its phase, chunks and progress text across a restart, and reuses a stored export only when its bounds are trusted. The export shows building, downloading and importing phases, and the pending marker has a versioned schema.
🆕 Canvas Boards Share One Viewport And Card Size: every canvas board now uses one card size rule and one camera owner. Fit, hit tests, wires and menu rows use the same card box. The composition board keeps its camera per workspace root, refits on resize, and keeps a hand framed view across a remount.

🐛 Bug Fixes
🐛 Chat Sidebar Refreshes After A Delete: deleting a chat session in the Manage Agent window or in a chat window now refreshes every open chat sidebar.
🐛 ListenBrainz Chart Notes Read As Prose: chart notes no longer mix metadata and counting notes in table like text.
🐛 Reasoning Models Get A Larger Review Budget: the planner review token budget is raised for reasoning models.
🐛 ListenBrainz Export Reuse Is Trusted: an adopted pending export keeps its own range, and a malformed or inferred range cannot approve reuse.

🔄 Improvements & Changes
🔄 ListenBrainz Export Jobs Split Into Modules: the export coordinator is split into progress, reuse, pending marker and polling modules, with the same storage hooks and facade exports.
🔄 Clearer Export And Approval Logs: export month wording names the server build month, and approval pauses and expected tool refusals log at INFO with clear wording.

📅 15.12.26 - Version 1.1.25

🆕 New Features
🆕 Driver Store On A Board (Windows only): the Driver Store opens from the Open menu, cards show provider, class, version and signer, and the 3D graph shows package size and age. The card menu offers Open folder, Copy path, Copy published name and Export package. You can view the devices that use a package, and you can delete a package after you type its published name. The app asks for Windows approval when it needs admin rights.
🆕 Member Tools And Details In The Graphs: the Memory Graph, Workspace Graph and Agent Sync Graph share member list tools for search, sort, paging, Show all and Show less. A member opens in its own details dialog while the hub, group or link stays selected. Node menus add Focus In Graph and Agent Sync node actions. The Memory Graph hub list shows the matched count while a filter is active.
🆕 Message Navigator Hill: ticks near the mouse grow longer step by step and share one right edge. Colour and opacity follow the hill strength. The active line stays apart, touch does not set the centre, and reduced motion grows only the focused tick.

🔄 Improvements & Changes
🔄 Hubs Size By Their Share: Memory Graph hubs, Workspace Graph group hubs and Agent Sync anchor hubs now use one size range and one weight share rule. App and driver filters sort by size, and log hubs show occurrence totals.
🔄 Shared Graph Controls: the three graphs share one node menu, member row, member list hook, hub size helper, control styles and filter chip. Keyboard navigation, focus return and member rows work the same way in all three graphs.
🔄 Clear Build Version And Full Port Search: a build lock stops two builds from overwriting the version stamp, and stamp files restore only when they still hold the build's own value. Port search now walks to the last port instead of stopping after a fixed span, so a reserved port range no longer blocks startup.
🔄 One Library Mention Gate: library routing, the planner, writer evidence and the RAG decision share one catalogue resolver and one role gate. Plain writer requests such as "Write a cover letter" no longer become a document read. Known titles and library cues still work. Role phrases now cover English, German, Spanish, French, Italian, Dutch and Polish, and English titles stay titles.

🐛 Bug Fixes
🐛 The First Answer And Stop Are Kept: a reviewed answer is preserved when the multi angle wave runs. A stopped turn ends its retry and planner review, and the cancellation notice appears. Cancelled and app caused failures stay out of the learned store.
🐛 Group Titles Follow Wrapped Text: every group title draws and hit tests above its frame on all boards, and the hit strip is sized from the full wrapped title block.
🐛 External Tools Reach The Model: tools from external servers such as CoinGecko are kept under manifest mode, and their schemas load from the discovery cache. A refused discovery replay no longer records promotions, earns a discovery round or extends the round ceiling.
🐛 A Named I Ching Document Loads From A Library Cue: a request that names a project loads it beside a cover letter and CV, and "see my library" and "library" cues reach the writer evidence and catalogue.
🐛 Driver Store Reads The Real pnputil Headers: the reader reads the DriverName column, matches folders on the full original INF name, handles UTF-16 and UTF-8 INF files, and reports a clear error when the store cannot be read.
🐛 Role Gate Keeps Titles And Quoted Phrases: English titles such as The Teacher and The Manager, English plural role requests, and quoted foreign phrases stay accurate.

📅 12.12.26 - Version 1.1.24

🆕 New Features
🆕 Your Installed Apps On One Board: Sorana now reads the apps installed on your computer on Windows, Linux and MacOS. Open the board from the canvas menu or the toolbar and it groups your apps for you. The graph shows each app by the size it takes on disk, and the inspector lets you act on an app from the graph.
🆕 Tray App Icons On One Board: a new board reads the icons in your tray area. You can back up the current order, check that the icons belong together, and move them into a new order in an order dialog. You can apply the new order or restore the old one.
🆕 Search Deeper In The Workspace Graph: graph search now also looks inside nested node data. A right click in the graph shows the shared app menu, and hover, click and menu now pick the hub near your pointer.
🆕 Asked Before A Source Read: when a saved board already exists for a source, Sorana asks before it reads the source again. App boards also get a fallback menu.

🐛 Bug Fixes
🐛 Plain Answers Stay Answers: a plain answer written inside a code fence now stays an answer again. A streamed answer is kept, and a good short answer is no longer refused.
🐛 Named Documents Stay In A Writer Answer: when you ask for a CV or a letter with named documents, those documents are loaded and ranked, and every loaded document is recorded. Writer turns now stay on your library and pasted requests stay in their scope.
🐛 Agent Cards Stay Off Other Boards: project agent cards no longer leak onto layout, windows, taskbar, tray or installed apps boards. The old Projects board chat store is retired from chat routes and writes.
🐛 App Groups Fit Their Frames: app group titles stay inside their frames. Groups are spaced evenly and damaged boards are repaired, the fixed card size survives a save, and the card menu uses the folder path.
🐛 Tray And Taskbar Order Is Clear: missing cards are listed and the rest still applies. The order dialog shows each error and each backup path once, live icons are found in every shell form, and each live record moves to its canvas slot.
🐛 Saved Groups Are Reused On Update: every board, apps, taskbar, tray, windows, collections, git, calendar, library, chat, logs and polymarket, now reuses your saved groups on an update instead of grouping from scratch.

🔄 Improvements & Changes
🔄 One Grouping For Many Boards: tray, taskbar and windows boards now share one saved grouping lookup and the same label helpers, so an update reads and writes groups the same way everywhere.

📅 10.12.26 - Version 1.1.23

🆕 New Features
🆕 A Notice For Missing Data: when chat or an I Ging tool cannot start because its data is missing, you now get a clear notice that names the missing data. The notice stays in place, and the open debt for that turn is closed, so the same failure is not reported again. The reinstall notice for a coded failure also stays in place past the fresh window.

🔄 Improvements & Changes
🔄 Pending Approvals Survive A Busy File: pending approvals are now written safely by two running instances on the same file, and the writes are serialized across processes. A save that is refused for a moment is retried, and a save that cannot be written ends with a clean refusal and no leftover temp file. A failure in the log no longer stops the pending approvals from being read.
🔄 Web Search Limits Are Held At Every Entry Point: the limits for a web search are now checked and corrected at every entry point of a turn, and writer turns that use the web are marked as such.
🔄 The Build Fails When Required Data Is Missing: a packaged build now stops with an error when a required data file is missing, instead of shipping without it.

🐛 Bug Fixes
🐛 A Late Answer Is Delivered As Late: an answer that arrives after the watchdog has stopped is now defined and delivered as a late answer. A repaired checkpoint no longer shows as degraded.
🐛 The Memory Words File Is Read From The Shipped Copy: the app reads the memory words file that ships with the build. If the file fails to load, you now get a warning.
🐛 The I Ging Data Ships In The Packaged Build: the I Ging data folder is now part of the packaged build, so the tools no longer start with an empty data set. A failed owed draw with no data now shows an honest notice.


📅 09.12.26 - Version 1.1.22

🆕 New Features
🆕 Taskbar Icons As A Source (Windows only): the icons pinned to the Windows taskbar open as cards on the canvas and can be grouped like any other source. The order dialog previews the full order as read row by row from the live pin list, asks for a confirmation before it writes, and then writes that order back to the taskbar, where the app restarts to take it. Only the last three backups stay, older backups are removed at startup and after an apply, and a backup can be restored from the same dialog. The dialog also shows health facts: when the list was read, when it was last written, and how many backups are kept.
🆕 A Window Board That Shows Its State: the windows board now reports whether it is live, stale or held, asks before an apply, and mirrors board edits to the real desktop on the next tick, including the front to back order of the windows. The mirror chip hides while the desktop mirror is switched off, and Applying is shown in that state instead of looking idle.
🆕 The Reasoning Bubble Rests As The Setting Says: the resting state of the reasoning bubble in chat now follows the setting you chose.

🔄 Improvements & Changes
🔄 Group Frames Follow The Front Card: whole groups paint in a single order, and a windows board frame is sized and placed from its front card, so frames no longer cover cards that belong to another group.
🔄 Grouping Walks To A Backup Model: when the model that answers a grouping call fails, the walk continues with the backup and spare models, credits the model that actually answered, and stops at once when you cancel. A dead model stays marked for the whole run, and the run warns you when no useful backup model is left. Embedding walks to its backup model on a server error the same way, and a call can carry a time budget so it stops instead of running on.
🔄 A Saved Board Opens At Startup From The Cache: saved source boards reopen from the cache at startup, so opening the app no longer needs a folder scan to show them.
🔄 Every Board Names Its Source: a saved board carries the source it belongs to, so a taskbar board, a window board and a folder board keep their own saved layout and cannot take over each others layout.

🐛 Bug Fixes
🐛 The Taskbar Pins Are Rebuilt From The Layout File: after the pins are cleared, the apply rebuilds them from the layout file as clean named copies and drops the old numbered shortcuts, so the taskbar shows the same order the canvas shows. When the policy value refuses the write, the layout file is kept instead of being lost.
🐛 The Order An Apply Wrote Is The Order It Reads Back: an apply now records the order it just wrote, so the next preview and the health facts start from what is on the taskbar and not from an older read.
🐛 Old Taskbar Backups Are Removed Even When A Pinned Folder Is Read Only: a backup folder the prune cannot remove is logged and retried at the next prune, and an old backup is renamed first so a later restart still cleans it up. The taskbar board also reloads when a grouping job for it finishes, so it shows the new grouping without a reopen.
🐛 A Chat Keeps Working After The Checkpoint Store Moves: child graphs are isolated from the inherited sync durability, so a chat store that mounts under a new parent folder keeps working instead of failing its checkpoint writes.
🐛 Configured Models Stay In The Backend Wizard: a model you configured stays visible in the wizard, and the managed models are loaded before the capability check runs.
🐛 The Apply Prompt Stays When Mirroring Is Off: the prompt to apply the windows board is no longer dismissed by switching the desktop mirror off.

🛡️ Security & Stability
🛡️ A Grouping Run Holds A Dead Model For The Whole Run: a model that failed is skipped for the rest of the run instead of being tried again on the next batch, so a long grouping run cannot spend its time on a model that already failed.


📅 06.12.26 - Version 1.1.21

🆕 New Features
🆕 Chat History As A Source: an agent's whole chat history opens as a board beside folders and archives, and can be grouped, reopened from history, rescanned or removed like any other source. Every board now names the source it belongs to, so a folder, desktop, window, browser or collection board no longer inherits the saved layout another board wrote last.
🆕 A Browser Board: open browser tabs become cards on a board through the browser integration instead of the old embedded view, with a toolbar, a tab list and a connection check that no longer reports a closed connection as live.
🆕 Calendar And Library Boards: Google Calendar events and an agent's Library documents open as managed boards with classification, grouping and history rows.
🆕 A Chat Session As A Board: one chat session can be read into a grouped board too, and opening it again asks rebuild or update instead of replacing the groups you arranged.
🆕 Project Chats Stay In Their Project: project chats are scoped to the project folder, a one time relocation carries the older shared rows over while keeping the session ids, a migration can be undone from its record, and attachments travel with the migrated session.
🆕 One Actions Menu Per Panel: Library, Memory and Chats collapse their flat button bars into one grouped menu with a tooltip per row; uploading, vision and adding files or folders sit behind one Upload / Process trigger, and Refresh stays in the bar because it is the only control that reads again the work another window wrote.

🔄 Improvements & Changes
🔄 A Saved Source Board Keeps Your Arrangement: a refresh merges the new read into the layout you made instead of resetting cards and frames.
🔄 Calendar Boards Keep Their Window: a historical board stays on its saved anchor, a range change keeps it, and Today is the only control that returns to the current date. Reads wait for Start, and a saved connection is checked before a run, so a revoked or failing sign in is reported instead of an empty board, with the setup notice naming the route your build shows.
🔄 A Large Codebase Index Resumes: a workspace over the file limit, or an index build that ran out of time, no longer starts over. A finished index is reused, a stopped build keeps the files it finished, and a result says whether it covered the whole workspace.
🔄 Graph Details Open On A Click: workspace graph nodes open their details in a resizable panel that keeps its width per graph, a double click opens the wider dialog, a hub memory opens from the memory graph the same way, and the agent sync graph shares the panel.
🔄 A Refused Answer Can Be Redeemed: a refused answer stays available, a pasted article no longer arms an edit grant, and a folder you name outranks one remembered from an earlier turn.
🔄 The Chat Read Reports Its Cap: a cut read says so, the board and the history row keep the count (500 of 1,200 messages), and a rescan reuses the cap the board was built with.
🔄 A Chat Session Board Survives An Update: update and rescan keep your groups instead of rebuilding over them.
🔄 Chat Cards Say What They Are: a tool step names the tool it ran, a chat job no longer borrows the archive wording, and every job badge carries its own phase.
🔄 Explorer Indexing Asks For The Workspace: reading a project asks for the folder before it indexes it.
🔄 Two Projects Copy At Once: project chat migration no longer blocks other projects behind one slow first read.
🔄 Session History Opens Faster: the workspace list is read from a saved index instead of walking every workspace on each request.

🐛 Bug Fixes
🐛 The Model Manager Lists A Configured Model: a model left out of the provider's model list now has its own row, once, shown as unavailable.
🐛 Model Discovery Finds The Port The Server Uses: discovery checked a saved port while the server ran on another, so a family of models was missing. It now resolves the port first and rewrites the saved endpoints with it.
🐛 A Model Seen Under Two Providers Is Listed Once: the duplicate is gone, pinning a model twice cannot list it twice, and promoting a discovered model reaches the request instead of stopping at the list.
🐛 A Model The Provider Does Not Serve Is Held: one refused link used to be retried on every call of the turn. The binding is now held for 15 minutes, and the fallback notice names the memory, reviewer and judge chains when no link answered.
🐛 Health Cards Follow The Live Quota Ledger: the quota pause and tip rows froze after their first read and now update.
🐛 Process Documents Stays In The Menu: the row disappeared when the Library was opened from the rail without an agent. It is now listed in every scope and disabled with the reason where it cannot run.
🐛 A Chat Store With Only Messages Now Migrates: the migration stopped before it reached those stores, so a kept message was rolled back. Both now work.
🐛 A Stale Refusal Is Dropped: a server that stopped answering no longer refuses a tool that works.
🐛 A Reviewer Fail Stays Visible: it is no longer cleared on the ship path that shows the answer.
🐛 A Discovered Tool Stays In Its Conversation: the record is scoped to the conversation the turn belongs to instead of one shared bucket.
🐛 Two Things With The Same Name Are Told Apart: the question names the candidates before the answer.
🐛 An Undecided Approval Stays On Screen: a bulk answer that was refused for one row no longer clears the whole dialog, and the row keeps the name you were asked about.
🐛 Definition Lookup Finds The Definition: the lookup no longer answers with the wider search result.
🐛 An I Ching Reading That Never Ran Is Refused: a draw that returned nothing is no longer published as a reading, and the owed draw stays available for one more turn.
🐛 Labels You Can Read: the Open menu icons render, the nameless global agent is called System Agent instead of its raw id, and folder library titles and MCP server names are no longer blank.
🐛 A Failed Market Fetch Names The Route And The Block: the notice says which address answered and what blocked it instead of a bare refusal.
🐛 The Window Map's Apply Button Hides With The Window Controls

🛡️ Security & Stability
🛡️ Circuit Rotation Works On A Tor Browser Install: rotation now completes the cookie handshake that control port offers, so the switch is no longer silent. The control port the app will use is shown, and a fetch is refused with that reason instead of failing without one.
🛡️ A Tool Checks Its Arguments Before It Asks For Approval: a tool missing one free text argument is deferred and asked again on the next turn instead of being called with a guess.
🛡️ The Explorer Folder Confirmation Is A Switch In The Agent Card: it used to need a config file edit, and asking first stays the default.
🛡️ Replay Is Limited: a discovered tool from an older turn is not replayed, edit and collection starts refuse replay, and every tool is annotated for whether a repeat is safe.

📅 29.11.26 - Version 1.1.20

🆕 New Features
🆕 Open Windows As A Source: Open windows is now a source beside folders and archives. It reads the visible windows into cards, classifies and groups them on the canvas, and writes the finished arrangement back to the real desktop. A card can bring its window to the front or close it, the layout controls work on the window board, and a saved windows session reopens from history. The board keeps its own cache entry, so a window drag cannot merge folder icons into it.
🆕 Desktop Boards On Linux: desktop icon management now goes through one platform seam instead of calling the Windows API directly. GNOME with Desktop Icons NG and XFCE with a supported layout file can read and write the desktop, and a host without a supported backend reports read-only with the reason instead of opening an empty board. Apply uses the same capability report, so it is disabled with that reason rather than failing after the click.
🆕 Download Managed Models: the Model Manager can now fetch a managed catalog model without activating it. The row menu offers Download, Retry download and Cancel download, the name cell shows percent, transferred size and speed while the fetch runs, and Delete is disabled when the row has no file. A reload during a fetch picks the row up again.
🆕 A Window Overview In The Tray: the tray menu can now open a Window Overview of the saved windows board. It reopens at its last position and size, stays above other windows, and keeps the whole board in view when resized. A double click on a card brings that real window to the front. Drag the background to move the overview, press Escape or use the close button to dismiss it, hide it to the tray and hover the tray icon to bring it back, or minimize it to the taskbar. The main app is still available from Show Main Window in the same menu.

🔄 Improvements & Changes
🔄 The Canvas Fits Window Cards: snap cells are sized from the largest window card, group frames are fitted around their members, and the desktop backdrop stays on the real work area instead of the larger snap grid. A frame that already contains its cards keeps its size.
🔄 The Workspace Graph Sizes By Footprint: a window node uses its real width and height, an image or video uses its pixel area, and a plain file falls back to its bytes. Group hubs grow with their member count, the root stays above them, and hovering a window shows its app, process, state, size and monitor.
🔄 A Chat Keeps The Folder It Resolved: the resolved work folder is saved separately from the chat store scope, so a later turn keeps reading the folder the turn found instead of falling back to the project store.
🔄 A Document Turn Is Not Forced To Search The Web: a library or document turn no longer authors a web research angle that only the web wave can close, so a cover letter request finishes without a requirement nothing in the turn could satisfy.
🔄 The Window Overview Follows The Canvas: when the canvas saves a change to the windows board, the overview repaints from the new board, including after a card drag, a group move, a group rename or a colour change. It does not poll in the background, and saving a desktop or workspace board leaves the overview untouched.
🔄 The Window Overview Can Hide Window Titles: right click opens a menu that switches the cards between window titles and app names only, and the choice is kept for the next time you open it.
🔄 Window Positions Can Be Recaptured: the Update control on the windows board now offers Recapture and Update. Recapture refreshes every window position while keeping the saved groups and categories, and adds any new window to Uncategorized. Update regroups the visible windows with the saved categories.
🔄 Apply And Recapture Use The Latest Board: a group or card moved just before either action is saved first, so the layout is taken from the arrangement you see instead of the last saved one.
🔄 A Group Moved In The Window Overview Follows On The Canvas: the canvas takes the saved position directly, so it does not reload or move the camera.

🐛 Bug Fixes
🐛 Classification No Longer Grows The Taxonomy: the consolidation prompt no longer tells a small model to return twelve findings unchanged, so it cannot append short aliases and open review with more categories than discovery found. The coverage guard and its retry stay in place.
🐛 The Configured Batch Size Reaches Both Phases: fixed taxonomy sorting now reads the folder key as well as the files key, and a small collection runs discovery and execution as two separate steps, so the configured size is used instead of a silent fifteen.
🐛 A Project Card Chat Reads The Project Code: a project card chat treats its folder as the chat store scope, not the agent work path. A codebase audit now reads the project folder instead of failing on the app's private project store.
🐛 An App Audit Reads The App: an audit of Aicono now routes to the codebase, while a document, policy, quarterly report or documentation audit stays with its document and does not arm a codebase turn.
🐛 A Named Document Is Read Before Semantic Search: a request that names a cover letter or CV now loads those documents directly before the semantic lookup, so the named file is read instead of being buried under unrelated chunks.
🐛 A Discovery Does Not Reuse Another Turn: the discovery breaker now keys on the active turn instead of the tool round, so a later question no longer adopts an answer from an earlier round.
🐛 The Window Overview Is Never Captured: Open windows and Apply now ignore the Window Overview itself, including a card saved by an earlier version, so applying a layout can no longer move the overview window.

🛡️ Security & Stability
🛡️ A Window Action Checks Its Handle: focusing or closing a card requires the captured window key and handle, and an elevated window cannot be closed from the canvas, so a stale card does not act on the wrong window.
🛡️ Apply Refuses Unsupported Hosts Cleanly: an unsupported desktop reports read-only before the click, and the apply route returns the backend's own reason instead of writing to a host that cannot place icons.
🛡️ The Window Overview Only Reads The Board: opening the overview reads the saved windows board without a rescan or a capture, so it cannot rewrite the layout that Apply or the canvas depends on.

📅 28.11.26 - Version 1.1.19

🔒 Security & Stability
🔒 A Download Waits For Its Own Edition: a request to fetch a build now waits for the run of the same edition instead of taking whichever run finished last, and the result is checked against the display name and version it claims before it is used.

📅 27.11.26 - Version 1.1.18

🆕 New Features
🆕 An Agent Permissions Card On The Advanced Tab: the Manage Agent Advanced tab now shows what an agent may do without asking, from its autonomy level and per tool overrides to its saved allow and deny rules and the effective verdict for each tool. Rules can be added, edited and removed there, and older rules without an owner can be removed but not changed.
🆕 Grouping Can Start The Managed Server It Needs: when a grouping run reports that the managed model server is stopped, the notice now offers a button to start it, so the run can be retried without leaving the canvas.

🔄 Improvements & Changes
🔄 An Empty Desktop Board Says So: opening the desktop workspace before a board has loaded no longer leaves a blank canvas with live controls. The tab now says that nothing is loaded yet, offers the desktop source in the Open menu, hides Organize until a board is there, and offers a retry when a load does not start.
🔄 A Desktop Run Reports The Items It Just Saved: a finished run now reads the saved desktop board and counts it, so the result reports the items it placed instead of zero.
🔄 Cards A Build Hides Are No Longer Requested: health cards that a build does not display, and the embedding pane it does not offer, no longer fetch their data in the background. Each request now follows what is on screen, so a card that is not there costs nothing.
🔄 A Late Build Identity Still Gates The Cards: if the build identity becomes known after the health dashboard opened, the reload follows it, so hidden cards stay unrequested instead of being fetched by the next refresh.
🔄 Grouping Runs Report Their Progress: long grouping runs now show batch counts up to ten, report how far they have got and reserve room for the answer, so a run that takes minutes looks alive instead of stuck and long reasoning no longer leaves the categories empty.
🔄 Grouping Failures Name The Stage That Failed: when a managed request cannot be sent, the notice now says what was sent and names the stage that failed, so the fallback guidance points at the step that actually stopped.
🔄 Vision Follows The Bound Model: the separate vision toggle is gone, and the model bound to vision is now resolved exactly before a request, so the answer uses the model you assigned.
🔄 Every Reasoning Off Spelling Works: the setting now accepts all the ways it can be written, so a turn no longer ignores it because of a spelling difference.
🔄 Desktop Group Frames Keep Their Distance: frames on the desktop board are now packed inside the work area with space between them, so a nearly full board no longer draws frames over each other.
🔄 Your Writing Style Rules Are Kept: a standing style preference is now found even when it is older than the newest ten stored preferences, and a rule you restate is saved even when the model answers in prose, so writing follows the rule you set.
🔄 Agent Chats Open The Right Store: one resolver now decides which folder owns an agent's chat store, and project chat sync checks ownership and store identity before it writes, so a board project no longer opens against an unrelated workspace folder.
🔄 Listing A Folder Reads Its Files: asking to list the files in a folder now calls the folder listing even when the request also reads like a document question.
🔄 Large Memory Sets Are Checked For Contradictions: the background check now covers a full selected memory set instead of timing out on the first hundred or so entries, so contradictions in the rest are no longer missed.

🐛 Bug Fixes
🐛 A Fixed Category List Keeps Event Text Whole: a fixed list of categories no longer splits event text on delimiter characters, so labels stay as they were written.
🐛 A Pasted Letter Keeps Its Own Scope: a short quoted email with a typed lead, greeting and signoff is now recognized, so the letter body is read as pasted text instead of reaching argument matching. The writer reports paste scope from the original message and retries a low scored refusal once with the turn's own evidence before withholding the draft.
🐛 A Failed Archive Import Says Why: an archive failure no longer offers review or stop actions that cannot work, so the notice explains what happened instead of leaving buttons that do nothing.

🛡️ Security & Stability
🛡️ Grouping Errors Do Not Expose Server Details: a saved grouping error now rewrites relative request addresses to host and port and strips secrets, so stored errors cannot carry an endpoint credential.
🛡️ The Managed Server Is Probed Once: grouping routes share one check that probes the resolved managed endpoint and rejects unknown layouts, so a stopped server is reported before a run starts instead of failing part way through.

📅 24.11.26 - Version 1.1.17

🆕 New Features
🆕 Agent Sync Constellation: link agents into one constellation with an anchor and its members, then keep their memories, documents and chat sessions in sync. The System Agent and every project agent are listed automatically, and a workspace agent is added once you point at its folder. Each link chooses whether it carries memory, documents, chats, or any combination, and which way it goes: push to the members, pull into the anchor, or both. Run it by hand with Run now or Dry run, or let it run on its own every 5 minutes, every 15 minutes, every hour, every 6 hours, or once a day. The schedule keeps running while Sorana is open, so closing the window does not stop it. The 3D view shows every constellation, opens a link's settings when you select it, and lets you relink a workspace that moved.

🔄 Improvements & Changes
🔄 Deep Answers Keep Their Full Reading Time: a long answer about your code could be cut off after 75 seconds and then retried, so a turn that needed more time took far longer than it should. The final answer step now gets its full 120 second window on the first attempt, so a slow answer is no longer cut off early.
🔄 Long Turns Get Their Full Time And One Retry: the final answer is now attempted at most twice instead of four times, so a stalled turn no longer spends nearly six minutes retrying the same call. A turn's own time allowance now reaches the safety limit that stops it, so a turn with time left is no longer cancelled early, and a reloaded chat picks up the turn it already saved instead of showing it as unanswered.
🔄 A Code Answer Keeps Every File It Read: on a long code investigation the summary could drop the files read last, so the answer reported something as missing that had already been found. The summary now holds more content, and the files read last are kept instead of being dropped when it fills up.
🔄 Memory Extraction Retries Instead Of Losing The Turn: after an answer, the app reads it for memories to store. When the model answered with plain prose instead of the structured reply it was asked for, that pass stopped and nothing was kept. It now retries the part you wrote yourself, so a formatting slip no longer costs the memory.
🔄 A Named Document Stays In The Answer: when you ask about a document by name, a second library lookup in the same turn can no longer replace it with an unrelated document. The named document stays in play alongside anything else that was found, so the answer stays anchored to the file you asked about.
🔄 The Vision And Scan Buttons Look Normal Again: the Upload with Vision and Scan Files/Folders buttons kept the tinted look of a selected control even when the pointer was elsewhere. Both now share the same resting and hover style as the other document tools, so neither looks permanently active.

🐛 Bug Fixes
🐛 A Reply No Longer Opens With A Sliced Thought: some answers began with a cut off piece of the model's thinking before the real reply. That fragment is now removed, including when the thinking text ends with a newline or formatting, and the punctuation it carried is cleaned up, while a genuine repeated sentence is still left untouched.
🐛 A Long Turn Is No Longer Refused For Spend It Did Not Use: every model call was counted twice, so a turn could be refused for spending twice what it really had, and the final answer was never written. Each call is now counted once, so the answer is written and the spend reflects what the turn actually used.

📅 23.11.26 - Version 1.1.16

🐛 Bug Fixes
🐛 Answer Verdict Ignores Generated Blocks: appended citation and coverage blocks are no longer counted as the answer, style instructions are no longer turned into coverage dimensions, path labels follow a plain language request, malformed verdict replies no longer become a score, and a refusal notice no longer replaces the turn quality while the withheld draft is re-scored and sealed.

📅 22.11.26 - Version 1.1.15

🆕 New Features
🆕 Import Apple Music, YouTube Music And Last.fm History: music archives from Apple Music, YouTube Music and Last.fm can now be imported alongside Spotify and ListenBrainz, with artist details and history stored in the shared music history store.
🆕 Remote Git Scans With A Stop Control: a Git workspace can now be scanned from a remote URL, with a stop control to cancel a running scan, and imported repositories cached for grouping.
🆕 Logs As Event Kind Boards: local and platform logs are read as event kind boards, with a dialog to choose the log source and its presets.
🆕 Token Efficient Tool Loading: tools are loaded on demand by domain, reducing prompt size, with a per agent manifest only toggle.
🆕 Saved Board Rescan And Removal: saved boards can be rescanned or removed, with a session history dialog.
🆕 Grouping Run Tracing: grouping runs are traced end to end, with a trace window and readable labels.
🆕 Tor network support: every outbound call follows a routing policy you control. Choose direct, Tor or block for each category, add host rules that override by pattern, and the health check verifies the circuit before it reports OK.

🔄 Improvements & Changes
🔄 Session Canvas Restored On Reopen: a saved session canvas reopens with its last view, and every board camera is persisted.
🔄 Git Boards Repaired: managed Git boards stay in the app data cache, and all grouping runs are traced.

🐛 Bug Fixes
🐛 Truncated Event Labels Stay Unique: truncated event labels no longer collide.
🐛 Platform Log Readers Repaired: Windows, journald and macOS log readers are fixed and all presets are exposed.

📅 21.11.26 - Version 1.1.14

🆕 New Features
🆕 Images In, Text Out: chat images and Library images are now analyzed at ingest and stored as text in the existing RAG store, with session scoped chat images and agent scoped Library images. The Library picker accepts several files at once, continues after a single file fails, and follows the live vision availability probe.
🆕 Layers Nest Without A Limit: layers now nest to any depth with one shared order across the Open menu and Manage layers, and the root is a separate read-only row. Folder registration parents under the layer holding the viewed folder, and root opening, frame centering, history, and agent hints follow the active layer. A scope chooser filters Composition, the root, or any single layer, and a combined composition graph namespaces same named groups per layer and links groups that share a physical folder.
🆕 Composition Frames You Can Edit And Resize: agent cards are rendered as project cards inside composition frames, whole groups and cards can be moved within a frame and each move is saved to that frame folder's own layout. Frames remember an optional width and height, and right, bottom and corner grips appear on hover to resize them.
🆕 Folder Names On Composition Links: the linked folder is named on canvas connectors and composition graph links, as a pill with a hover tooltip on the canvas and a tooltip plus a camera scaled chip at the midpoint in the graph.
🆕 A Dedicated Grouping Role: classification and file grouping now use their own role, falling back to the quick role when empty, with concurrency, adapter fallback, failure chains and notices routed through it. The role appears in Model Manager assignment, pin order, backup, and bulk assign and backup.

🔄 Improvements & Changes
🔄 Deeper Zoom, Smaller Cards: the manual canvas zoom floor drops to one percent to match the composition floor, and agent card floors taper below the reference so cards shrink with deep zoom out instead of staying at a fixed screen size.
🔄 Artist Chips Open The Sidebar: workspace graph artist chips now open the sidebar on the first click, take their group color when selected, and the sidebar reads the full local Spotify and ListenBrainz history instead of contradicting the archive counts.

🛡️ Security & Stability
🛡️ Logins Stay Signed In: token renewal now runs on a background thread at a thirty second interval, so a long session is no longer interrupted.

📅 20.11.26 - Version 1.1.13

🐛 Bug Fixes
🐛 A Finished Answer Survives A Long Turn: a turn that completed just as the watchdog deadline arrived could be cancelled and replaced by a short notice instead of its full answer. The finished answer is now kept when delivery was marked, and a stopped turn reports that it was cancelled after delivery rather than simply cancelled.
🐛 Limitation Notices Stand On Their Own: publication limitations are now published as their own messages in the transcript instead of being folded into the answer.
🐛 Reasoning Tails No Longer Leak Into The Answer: leading reasoning text is separated from the answer so it does not appear in the delivered reply.

🔄 Improvements & Changes
🔄 Replayed Rounds Keep Their Reasoning: continuing a conversation from history no longer fails when a round carried reasoning, because the stored reasoning is carried through.
🔄 Heuristic Entry File Tightened: a bare domain is no longer treated as a file to open.

📅 19.11.26 - Version 1.1.12

🆕 New Features
🆕 Open A Music Archive Like A Folder: a music export folder now opens through Open Workspace and behaves like any other folder. A Spotify export arrives as a grouped artist board, and a ListenBrainz history archive opens from its folder the same way. The grouped board belongs to that folder, so you can drag it, edit it and open it again next time. Importing reads the zips where they are and keeps every artist, not only the first sample.
🆕 Review The Categories Before Grouping: an archive import now pauses after discovery, so you can compare the consolidated categories with the original findings, rename a few, drop what does not belong, and only then run the grouping. The review survives a closed window or a restart.
🆕 Ask About Your Spotify History: your Spotify export now becomes a listening history of its own, answered from the archive itself with no account to connect. Ask for your top artists, tracks or albums in a period, artists you have not played for a long time, recent plays, listening and skip statistics, a search across your plays, or how much of the export is covered. Opening a Spotify archive imports the history alongside the grouping.
🆕 Choose Rebuild Or Update When A Folder Is Already In Use: opening an archive into a folder that already holds a music board now asks whether to rebuild it from scratch or update it, and an Update keeps the names you reviewed.

🔄 Improvements & Changes
🔄 A Group Move Survives The Close: a group moved on the board is saved even when the pointer is released outside the board or the window is closed straight after. Every artist that belongs to the group moves with it, so none is left behind, and a frame you resized keeps its size after reopening.
🔄 A Rebuild Starts Clean: a fresh rebuild now shows a blank board until its own grouping finishes instead of briefly drawing the old layout, and a newer rebuild replaces an older one that is still running. Update is offered only when no rebuild is live.
🔄 Group Frames Stop Overlapping: on a nearly full board the group frames were placed by curve order and drew over each other. A fresh rebuild now packs them so they do not overlap, while frames you resized and agent cards stay where you put them.
🔄 Genre Names Stay Together: five and six word genre labels such as Classic Rock & Folk Rock are kept instead of being folded into Uncategorized.
🔄 Archive Progress Stays In The Canvas: importing an archive no longer replaces the board before the grouping exists; the work reports itself in a small note inside the current canvas and the board appears when it is ready.
🔄 Editing An Archive Board Keeps Its Artists: the artists on an archive board come from the export rather than from files on disk, so a drag and a reload no longer save an empty board.
🔄 Rebuild And Update Re-Read The Archives: on an archive folder those two actions now import the archives again instead of scanning the folder, which only contains the zip files.
🔄 A Guessed Tool Stays A Guess: a match found by the fallback matcher now ranks below a learned intent and no longer becomes an explicit request, so a generic word in a sentence is much less likely to arm an optional tool. The listening phrases carry their domain now too.

🐛 Bug Fixes
🐛 A Generic Word No Longer Arms A Listening Tool: a job application sentence that ended "then total silence" started a ListenBrainz tool because of the single word total, and the turn then stopped with an apology for a tool that never ran. A guess now falls through to the ordinary answer, and the actionable message is shown instead of the apology.
🐛 An Archive Cannot Land On A File Board: opening an archive into a folder that already has a file board gave no explanation and left you stuck. It now says Sorana keeps one board per folder, and asks you to use an empty folder for the archive.
🐛 A Rebuild Shows Its Own Result: a rebuild could report the previous layout as ready and jump to the old board while the new grouping was still running. It now waits for its own run and ignores a result from an older one.
🐛 Archive Artists No Longer Stick To The Wrong Group: an artist with a missing group could stay outside its frame when a group moved. The whole group now moves together.
🐛 An Archive Import Keeps Every Artist: an import stored only the top discovery sample, so later categories could not cover the rest. Every unique artist is stored, while the model still reviews a bounded sample.


📅 18.11.26 - Version 1.1.11

🆕 New Features
🆕 Move Between Your Prompts: the chat now has a rail of dashes down its right edge, one for each prompt. Hover a dash to read the prompt, click it to jump there, or use Alt+Up and Alt+Down to step through the conversation.
🆕 Read A Document Inside The Library: double-click a document in the Document Manager to open its text. The context menu now separates Show Content from View Details, and a very long preview says when it was cut.
🆕 Find A Definition And Where It Is Used: code questions can look up where a symbol is defined and where it is used, and one search can cover more than one project root.

🔄 Improvements & Changes
🔄 A Rail That Stays Out Of The Way: compact centered spacing is the default, with the proportional view still available. Auto-hide collapses the rail to a thin strip until the pointer enters it or keyboard focus reaches it, so the scrollbar sits near the right edge. The eye at the top of the rail and the Agent Advanced tab both control it.
🔄 Chat And Notes Search Share One Field: both sidebars now offer the same clear button and a list of the last 20 committed searches, kept separately for each sidebar. A search is remembered when you press Enter, open a result, or pick it from the list.
🔄 The Memory Structure Is Compact And Counted: the tall diagram is now a two row strip with the formula, the four examples and the scope badges, plus an explain toggle, so the form opens with its fields in view. A Structure button opens counts by entity type, category and scope, taken from the same table, so the numbers cannot disagree.
🔄 A Memory Graph You Can Read: the memory balls around you now carry their own chips at every zoom, a selected memory shows its full details, every category you carry is visible, and agent written skills, profile knowledge and ordinary skills each have their own colour. The layout gives the nodes more room, and large clusters are drawn as tetrahedra so the hubs stand out from ordinary memories. The pane also stops repeating the window title.
🔄 Your Own Words Outrank Guesses: when the search adds related words to a code question, those words no longer push the file you named out of the top results.
🔄 A Repeated Code Search Answers Sooner: a repeated search is answered from its saved result before the slow step that adds related words, so the same question does not pay that step twice.

🐛 Bug Fixes
🐛 The Memory Graph Shows The Right Hubs: your own profile no longer appears tied to skills written by the agent, every category you carry is shown instead of only the most common one, a company with only a few memories is no longer drawn as a large hub, and an old saved arrangement no longer hides the new spacing.
🐛 Chat Search Finds Exactly What You Typed: "%" and "_" in a chat search are now treated as text, so a search for "50%" no longer returns every chat containing "50". A row whose only match is the title or summary now says so instead of opening a conversation with no matches.
🐛 Document Previews No Longer Repeat Themselves: the preview joined the saved pieces with their overlap, so the same paragraph appeared twice at every seam and sentences broke in the middle. It now reads the original file when it is still there, keeps its paragraphs, and stitches the saved pieces without duplicates when the file has moved. The reader shows normal prose instead of a small monospace block.
🐛 A Code Pattern Is Searched As Written: a regular expression or literal pattern is no longer rewritten into a different query. The search uses the pattern you supplied, and an invalid pattern reports an error instead of quietly returning an answer from a different search.
🐛 A Search After An Edit Sees The Edit: a successful write now discards the saved search result for that project, so edit then search no longer returns the answer from before the edit.
🐛 A Search Keeps Its Evidence When The Fast Engine Cannot Run: when the fast search engine is unavailable, the search now applies the same file rules and size limit, and a timeout that found matches returns them instead of an empty failure.

🛡️ Security & Stability
🛡️ One Chat Cannot Stop Another: switching models no longer stops an answer already running in another chat, and a timeout in one chat cannot cancel a different chat. A model switch now waits for running answers to finish.


📅 17.11.26 - Version 1.1.10

🆕 New Features
🆕 Report A Bug From Inside The App: a Report A bug button on the top bar opens a dialog with four ways to send it — an anonymous report, a prefilled GitHub issue, copy-to-clipboard and Discord — and attaches the recent log diagnostics so the report arrives with the evidence.
🆕 Open Every Chat From The Agent Manager: the Manage Agent Chats tab now lists every chat with its message and compaction counts. Double-click one to read its transcript in a viewer, select several to compact them behind a single confirmation, and delete a chat from its row menu.
🆕 The Plan Starts With The Evidence: a deep question about your code now reaches the explorer before any tools are planned, so the plan is built from what was actually found instead of a guess, and a turn that has not yet decided on a tool is narrowed down to a few likely candidates first.

🔄 Improvements & Changes
🔄 Codebase Search Reads What It Finds: a search that names the right files now opens the top hit instead of only listing it, keeps the searched file paths through trimming, ranks your own code above bundled libraries and site templates, and survives very large trees.
🔄 Search Questions Name Their Domain: a codebase question about mail, the web stack or backup tools now says which domain it belongs to, and the mail evidence is found on every run.
🔄 Named Documents Are Asked For By Name: asking for a document by name now reads that document directly instead of scoring everything against the request and missing it. The document library stays in the loop, an opened document survives the prompt trim, and letter versions load when a comparison asks for them.
🔄 Your Pasted Words No Longer Trigger Mail Tools: a letter pasted into the chat is read as pasted text rather than reaching for the mail tools, vocabulary gaps in German and Polish are closed, and a filler word no longer counts as a match.
🔄 Requests Reach The Right Tool: "list my unread emails" now goes to the list tool, "check online" reaches the web gate while "check the online shop" stays out of it, and a request is routed to a tool that can actually run it.
🔄 A Broken Tool No Longer Takes Down Its Whole Server: when one tool of a server refuses or fails, only that tool is refused — the rest of the server keeps working, and a refused tool is not offered to the model as if it had run.
🔄 The Answer Gets The Room First: the memory share of a turn is now taken after the answer's own reserve, so the answer is not crowded out; it is smaller on document-backed turns and the library is measured per document.
🔄 The Memory Graph Fits Its Pane: the graph now sizes itself to the pane it lives in, and narrow tables scroll instead of overflowing.
🔄 Reasoning Effort Belongs To The Model Manager: the reasoning effort level you choose in the Model Manager is now the level the provider receives, instead of being decided elsewhere along the way.
🔄 A Refused Call Costs Nothing: a call the policy refuses no longer consumes the turn's allowance, so one refusal no longer starves everything that follows, and a withheld answer stays withheld.
🔄 A Role's Model Endpoint Heals: when the managed backend behind a role changes, that role's model endpoint now recovers on its own instead of keeping the old address.

🐛 Bug Fixes
🐛 Calendar Writes Stick And Recur Yearly: a calendar entry written from a read-only planner call is no longer replaced away, calendar writes wait their turn instead of being cut off, and yearly recurrence now carries through.
🐛 File Icons Are Back: the file icons disappeared from the canvas; they are restored.
🐛 A Time Or Status Payload Is Not A Search Lead: a raw time or status payload in a document no longer becomes the top search result and drags the search away from the real content.
🐛 A Drafting Turn Keeps Its Library And Names Its Attachment: a turn that is still drafting now keeps its document library and says which attachment it used, instead of losing both.
🐛 Code Questions Get Answers, Not Refusals: a question about code was answered with a refusal even though the answer was available; it now returns the answer.
🐛 A Cancelled Notice Belongs To Its Own Turn: a "stopped" notice could surface under a retried turn that never stopped. The notice is now bound to the turn that produced it.
🐛 One Provider's Thinking Survives The Draw Round: a provider whose thinking content arrives after the draw round now keeps it, instead of returning an empty reply.
🐛 A Late Answer Is Collected Before Scoring: an answer landing just after the deadline is now collected and scored instead of being cancelled and re-requested.
🐛 The Oracle's Question Actually Arrives: a truncated round no longer has to re-ask its question, and output produced after the cut-off is kept for the answer.


📅 14.11.26 - Version 1.1.9

🆕 New Features
🆕 Arrange Your Desktop From The Desktop Tab: the Update and Rebuild buttons on the Desktop tab now start a real run, so the desktop can be sorted into categories from there, and a finished run draws its groups on the desktop board.
🆕 A Folder And The Desktop Keep Their Own Grouping: the two boards used to share one saved grouping, so a desktop scan deleted a folder's categories and the next desktop update was forced into a full rebuild. Each board now keeps its own, and opening one leaves the other as it was.
🆕 The Toolbar Says What The Board Holds: both toolbars show the item and group counts beside the path, for the board you are looking at, in the workspace toolbar just after the folder path and in the desktop toolbar after Organize Desktop.
🆕 A 3D Graph Of Your Workspace: a new graph window draws a grouped folder as a 3D scene, with one hub per category and files and folders shaded from their hub. It reads the saved grouping and never moves anything on the board. A text and category filter dims what does not match, size, runtime and age filters reshape the scene, and an inspector opens for the item you click.
🆕 A 3D Graph Of Agent Memory: memories are drawn as a 3D graph whose links show where each one came from, with filters that are remembered, memories you can pin, and the usual actions: read, edit, delete, and move a memory to another agent.
🆕 Sync Between Your Own Agents: documents, memories and chats can now be synced from one agent to another, not only into the System Library. Chats have their own window showing both sides, and syncing the same chats again adds only what the target is missing instead of duplicating a conversation.

🔄 Improvements & Changes
🔄 The Background Note Says It Once: a grouping run used to read "Analyzing folder in the background", then "Analyzing folder contents...", then "Analyzing 7 items". The headline stays because it says the work runs detached, and the middle line is gone.
🔄 Long Rebuilds Show Where They Are: the note now carries the batch ("Batch 2/3"), the item count and how long the run has been going ("2m 05s"), so a rebuild that takes minutes looks alive instead of stuck.
🔄 Counts Follow A Drop And A Return: the toolbar counts update after a drop and after a finished run, and they are re-read when you come back to the window, so a change made while the app was in the background shows up.
🔄 The Background Jobs Card Names The Run: it now has a last grouping row for the folder and one for the desktop, each naming the mode the run really took, Update or Rebuild, instead of the button that started it.
🔄 A Working Run Is No Longer Called Failed: one empty batch pinned the grouping pill to "Analysis failed" for the rest of a run that was still working. The verdict now comes from the run itself.
🔄 Cancelling A Grouping Really Stops It: a cancelled run used to keep going until it ran out of steps, then came back with no groups at all. It now ends as soon as you cancel.
🔄 Grouping Survives A Long Reply: a batch that hits the reply length limit is retried in smaller pieces, only for the items still missing, and what is left after three attempts lands in Uncategorized instead of disappearing. The allowance for a grouping round now leaves room for the answer after the model's own reasoning, so long reasoning no longer returns empty categories.
🔄 An Update With Nothing Saved Asks First: updating a folder that has no saved grouping used to become a full rebuild without asking. The proposed categories now go through the review step, where you can rename or drop them.
🔄 Workspace Graph Works On Linux: the Age filter now uses modification time when creation time is unavailable, so the control is no longer hidden on Linux.
🔄 Workspace Graph Node Shapes Vary By Topology: nodes in the 3D workspace graph now vary in shape by topology, alongside workspace intel and the selection inspector.
🔄 A Board Survives A Missing Layout File: a folder whose layout file can no longer be read (a disconnected drive or a permission change) now shows its board from the saved cache instead of staying blank, and each board's counts are shown in the corner of its canvas.
🔄 A Compact Workspace Graph Header: the window chrome already names the graph, so the body header shows only the folder path, and the filter band is capped at two rows and scrolls, so a long list of group chips cannot push the graph down.

🐛 Bug Fixes
🐛 Counts For A Workspace You Had Closed: after unloading a workspace, or after restarting the app, the toolbar still showed the last folder's counts beside "No folder loaded". The line now shows nothing unless a folder is open and the saved grouping belongs to that folder.
🐛 An Answer Was Lost To A Leftover Approval Request: a turn that had already produced its answer could return nothing, because an approval request from an earlier batch was still in the record. A delivered answer is now published, and the request stays answerable.
🐛 A Ghost Icon On A Fresh Workspace: a saved icon whose file had since been deleted stayed on the board, and icons waiting for their first grouping were drawn stacked at the top left. Cached items whose path no longer exists are dropped, and waiting icons stay hidden until the grouping arrives.
🐛 A Fresh Install No Longer Judges Itself: on a brand new install the judge auto-selection treated a placeholder API key as configured, so every turn was graded by a provider returning 401 and the producer ended up grading its own answer with "SCORE: 1", which was then published as a verdict and replaced the answer with "I couldn't generate a response." Eligibility now uses the real credential rule, an unassigned judge or reviewer follows the primary binding instead of the quick slot, and the shipped config binds every text role to the default model. A refused answer now states why it refused and keeps the draft, so "show it anyway" returns it unedited.
🐛 A Self-Grade No Longer Counts As A Verdict: when no judge or reviewer role is configured, the producer grading its own answer is now logged and reported as unmeasured, so the quality floor stays advisory instead of turning a "SCORE: 1" into a verdict against the text. A configured judge's score keeps its authority.
🐛 A Fresh Install No Longer Stalls On The Splash: on a cold backend the setup worker was never kicked because the kick was gated on the first status attempt, which always fails before the port accepts, so the app sat at "Loading configuration..." with a healthy but idle backend. An idle answer now kicks the worker whichever poll delivered it, a refused kick is logged, and every answer routes through a single status reader sharing the five-miss budget, with an idle watcher that writes a warning to the boot log when a worker never takes.

🛡️ Security & Stability
🛡️ The System Library Is Never A Sync Target: the sync buttons are hidden where the target would be the shared library, and a window opened by address refuses that scope too, so the shared library cannot take or hand out data by accident.


📅 13.11.26 - Version 1.1.8

🐛 Bug Fixes
🐛 The Model Manager Was Empty On Linux: the installed Linux app opened the Model Manager with no models at all while chat still worked, because a missing import broke the model list only on that platform; the list now loads everywhere.
🐛 The Linux App Could Not Start: the Linux install could give up before its backend came up, because a bundled component it ships with was an outdated copy; the copy is now verified and refreshed before packaging.
🐛 A Huge Folder Froze The Canvas: grouping a folder of about two thousand icons left the board placing nothing while the app kept answering, because the spacing reserved for the groups consumed nearly every cell and the layout then searched for a free one without end; the spacing now stays inside what is left, and a full board is reported instead of spinning.
🐛 Icons Left Without Their Group Frame: an icon could keep the name of a group that was no longer on the board, so no frame was drawn around it and it looked loose; icon membership is now reconciled with the groups actually present.
🐛 Category Names Taken From Reasoning Text: when a rebuild returned no names the app took them from the model's reasoning instead, so a numbered line of thought could become a category; that fallback is now off, a name that is too long, too wordy or that starts with a numbered line is replaced with a plain default, and the names you have already saved stay as they are.


📅 12.11.26 - Version 1.1.7

🆕 New Features
🆕 Cards Anywhere You Put Them: cards on the Manage Agents Advanced tab and on the Health dashboard keep their own height and can be dragged anywhere instead of snapping into fixed slots, and every position is remembered the next time you open the app. In the Advanced tab the cards can also be reordered by dragging, and that order is saved too.
🆕 Review The Categories Before A Folder Is Regrouped: rebuilding a folder's grouping now shows the proposed categories first, so you can rename or remove them and confirm before anything is rearranged.
🆕 The Model Manager Remembers How You Arranged It: sort column, direction, grouped or flat layout, column widths and collapsed groups are stored, so a restart no longer resets the dialog.
🆕 The Reported Active Model Is The One That Answers: when chat is bound to a different model than the local one the app manages, the health card and the model list now name the model that actually replies.
🆕 Canvas File Actions: Copy To A Folder And ZIP The Selection: selecting files on the canvas now offers Copy to..., which copies them into a folder you pick and numbers the copies so nothing is overwritten, and Compress to ZIP, which zips the selection right beside it.
🆕 Mindmap Zoom, Pan And Fit: the wheel zooms the map under the pointer, dragging pans it, and the header carries zoom out, the current percent, zoom in and Fit; the map opens fitted instead of oversized.
🆕 Tiles Grow Under The Pointer: the tile under the mouse scales up a little so it is easier to hit.
🆕 Group Titles That Fit: a narrow group no longer prints its title one letter per line; it shows in full, as one truncated line, or not at all, with the full name on hover.

🔄 Improvements & Changes
🔄 A Link In The Question Always Brings The Web Tools: a message containing a web address now always receives the fetching tools, so the answer can open the page instead of reporting that it cannot reach it.
🔄 Long Turns Trim The Page That Filled The Window: when a turn runs past its token allowance, the largest fetched page is the one trimmed and trimming it really frees space, so small results are no longer cut while the page that used the room stays.
🔄 Grouping Always Returns Categories: sorting and consolidation each have their own allowance, so a reply that only reasons can no longer consume the whole budget and leave empty categories or stop the app from starting.
🔄 Sync Inside A Project Sees The System Library: the sync dialog no longer empties both panes for a project agent, so Pull has the system library to select from.
🔄 The Tool Allowance Is Counted Once Per Round: a turn that calls several tools no longer reports its tools as used up right after a successful fetch.
🔄 Tidier Internals: the model list routes and the Model Manager view state store each live in their own module again, so a change in one no longer touches the other.
🔄 Grouping Shares Chat's Parallel Limit: grouping requests now take their parallel calls from the same allowance as chat, so they can no longer overrun the limit or crowd out the reviewer they share.

🐛 Bug Fixes
🐛 The Help Panel Failed Only In The Installed App: the help window could not load in the installed app because it read a file that the package does not include; it now reads the same live objects everywhere, so Help works everywhere.
🐛 Deleted Chats Stay Deleted: a session you deleted could come back on the next launch, restored from the older store; the delete is now recorded so both imports skip it.
🐛 Sorting Only Reordered Rows Inside A Group: sorting in the grouped model list now applies across all models, favorites keep their own section, and role models stay pinned in every sort order.
🐛 A Greeting Was Scored Against Itself And Dropped: a short greeting was graded against the greeting itself and thrown away, so the reply you saw could be replaced by a fallback notice; greetings now skip that grading.
🐛 A Briefing Lost Its Calendar Section: when the calendar lookup returned nothing the section vanished with no reason given; it now states the section and why it is empty.
🐛 Failures Left Nothing In The Log: an API request that failed could close the window with no record anywhere; failures are now recorded with their address, status and duration.
🐛 Canvas File Rows Failed Outside The Last Folder: Open File and the other rows failed outside the last scanned folder, double click did nothing, and delete took only one file; they now act on the path you click, delete takes the whole selection, and confirmations use the app's own dialogs.
🐛 Mindmap Fell Back To Raw Text: when the layout produced broken geometry the whole window showed raw source; it now retries with a different layout and only shows the source if that fails too.
🐛 Advanced Cards Stuck At One Column: the board measured its own column cap so it could never grow past one column, and drag only showed a grab cursor; columns now grow with the window and pointer drag works.
🐛 A Text Limit Broke Searches: a limit passed as text failed the search and returned nothing; it is now coerced to a valid number.
🐛 Fetched Pages Reported As Missing: a page that had been fetched could still be reported as not fetched, and a source could be called unreachable after a successful fetch; both now close correctly.

🛡️ Security & Stability
🛡️ One Write Permission Per Turn: the turn that asks to write a file gets exactly one round with the write tools instead of re-arming them on every round of the same turn.
🛡️ Helper Windows No Longer Flash: background helpers start without opening a console window.
🛡️ A Dead Start Cannot Retry Forever: when the backend does not come up the retry stops once its budget is spent and the failure is written to the log instead of looping behind the splash.

📅 11.11.26 - Version 1.1.6

🆕 New Features
🆕 Conversations Reopen Where They Stopped: chat state is saved as the conversation goes, so a reopened app returns to the last exchange and an interrupted turn can be resumed.
🆕 Memory Work On The Health Dashboard: the memory extraction that runs after an answer now shows as a job that moves from waiting to running to done, with what it produced.
🆕 Login Renewed Before It Lapses: an expiring login token is now renewed shortly before it runs out, so a long session no longer ends because of a stale token.

🔄 Improvements & Changes
🔄 A Conversation Store With A Ceiling: saved chat history is capped at half a gigabyte and whole older conversations are cleared out before anything recent; the history on disk went from 2.8 GB to 381 MB.
🔄 One Retry Rule Everywhere: every retry loop now asks the same rule before trying again, so a retry can no longer run after its budget was already spent.
🔄 Delivered Answers Scored As Sent: the text actually delivered is now the text that gets measured, and the record says whether the quality floor had a score when it decided.
🔄 Connector Failures Remembered By Cause: a failed connector records why it failed, retries once when the cause allows it, and no longer marks every other connector of its kind as unavailable.
🔄 Older Chats Keep Their Links: sessions carried over from an earlier install are mirrored into the chat record, so their conversations stay attached after the upgrade.
🔄 Tidier Internals: the tool contract text, the connector failure state and the claim support logic each live in their own module again, so a change in one no longer touches the others.

🐛 Bug Fixes
🐛 Health Card Missed Memory Writes: the dashboard showed one memory export from 08.11.26 while every turn since had written memories; each write is now recorded and appears in the card.
🐛 Conversation Cleanup Could Be Switched Off: a stray marker file in the data folder silenced the old conversation cleanup without any sign in the app, which is how one store grew unchecked; the switch is gone and the cap cannot be turned off that way.
🐛 Tool Names Resolved Inconsistently: an alias for a tool could come back spelled the way it was called rather than the way it is registered, so one tool looked like two.

🛡️ Security & Stability
🛡️ Two Saves No Longer Collide: two sessions saving at the same moment now wait their turn instead of failing a turn.
🛡️ The Cap Is Checked Again Between Restarts: the store is measured while the app runs and trimmed again at the next start, so it cannot drift past its limit.

📅 09.11.26 - Version 1.1.5

🆕 New Features
🆕 Movie and TV Lookups: A new help topic and catalog entry let you look up movies and TV shows.

🔄 Improvements & Changes
🔄 More Reliable Research Answers: Evidence handling during research was tightened, so answers are less likely to carry claims that were cut off or not fully grounded.
🔄 Answer Quality Settled Before Delivery: Answer quality is settled before the reply is shown, and the final reply is kept at the end of a turn instead of being dropped.
🔄 Clearer Run Details: When a run did not record a model name, the trace now shows which model was used.

🐛 Bug Fixes
🐛 Fallback Notices Scoped To The Conversation: A fallback notice no longer appears in the wrong conversation.
🐛 Research Evidence Gaps Closed: Several cases where research evidence could be missed or miscounted were fixed, so research answers reflect what was actually found.

📅 08.11.26 - Version 1.1.4

🆕 New Features
🆕 Publication Ledger & Daily Report: Chat answers now carry a publication ledger with append keys and a daily report, so what was published and when is tracked.
🆕 Persistent Sessions Across API Calls: Sessions persist across API calls, keeping your conversation state intact.
🆕 Multi-File Attach: Attach multiple files at once via the paperclip.
🆕 Parallel Tool Execution: Tools can now run in parallel with per-agent configuration.
🆕 Structured Citation Claims: Citation handling now uses structured claims for better token budget compliance.
🆕 GDELT Code Vocabularies Shipped: The full set of GDELT code vocabularies now ships with the app.
🆕 Approval Route & Dialog: Approvals now have a dedicated route and a dialog to answer them.

🔄 Improvements & Changes
🔄 Single Publication Transition: A delivered answer now goes through one publication transition.
🔄 Judge Role & Chain Ledger: A judge role with a probe-aware chain ledger and per-agent judging.
🔄 Tone Strength Grading: Claims are graded by tone strength against buckets.
🔄 Failed Search Memory: A search that found nothing is remembered and surfaced to the next turn.
🔄 Failed Search Block In System Prompt: The failed-search block is included in every turn's system prompt.
🔄 Agent Finishes Allowed Actions: The agent can finish what it was allowed to do and learns between turns.
🔄 Vocabulary Declarations: Tools can declare the vocabulary their checks read; undeclared values are refused.
🔄 GDELT Query Shaping: GDELT questions get the query shape the tables prove; made-up theme codes are named instead of reported as zero.
🔄 Reviewer Prompt Trimming: The reviewer prompt was trimmed to fit a verdict beside it.

🐛 Bug Fixes
🐛 Tool Rows Bound To Their Turn: Tool rows are now bound to their own turn and the parity gate can fail.
🐛 Figures Checked Against Totals: Stated figures are checked against the total the call returned.
🐛 This Week Read As Seven Days: "This week" is now read as the seven days the horizon can serve.
🐛 Catalogue Reads Not Charged: Only the calls a catalogue read does not charge are reserved.
🐛 Refused Turns Report Refusal: A refused turn now reports the refusal instead of answering from status data.
🐛 Reviewer Budget Fixes: The reviewer now has a budget a verdict fits in, a local read cap, and a sequence ceiling.
🐛 LLM None Instead Of Off: Cheaper inference reports none instead of off.
🐛 Vocabulary Lint Fixes: Reconciled the RAG vocabulary guard with split modules and imported os for the path check.

🛡️ Security & Stability
🛡️ Approval Identity Chain: The approval identity chain is recorded.
🛡️ Lifecycle Mutations Attributed: Changes to a chat's lifecycle are attributed to the part of the app that made them.
🛡️ Recorded Approval Before Side Effects: A recorded approval is required before any side effect runs.
🛡️ Session Persistence: Sessions persist across API calls.


📅 06.11.26 - Version 1.1.3

🆕 New Features
🆕 Live Reasoning Stream: Reasoning is now streamed live as it is produced, and answer disclosures are easier to read.

🔄 Improvements & Changes
🔄 One Verdict Per Turn: Each turn now produces a single verdict and a single budget answer, with dynamic tool caps.
🔄 Citation Rule Enforcement: Answers that break citation rules are now caught and corrected before delivery.
🔄 Legacy Interface Retired: The legacy v1 interface has been fully retired and its migration tooling archived.

🐛 Bug Fixes
🐛 Live Data Lookups Fixed: Fixed a chain of issues in live data lookups, from a server that never responded to a result that incorrectly reported zero.
🐛 Timed Out Actions No Longer Duplicated: A timed-out action is no longer sent twice.
🐛 Tool-Returned Figures Treated As Verified: Numbers returned by a tool are now treated as verified.
🐛 Catalogue Reads No Longer Pass As Verified: Catalogue reads and unmapped figures no longer pass as verified.
🐛 Undisclosed Sources Removed: A tool that never ran is no longer disclosed as a source.
🐛 Time Phrases No Longer Trigger Music Tool: A bare time phrase no longer selects the music tool.
🐛 Discovery Rounds No Longer Consume Data Rounds: Discovery rounds no longer eat into the turn's data rounds.
🐛 Tool Answers Stay Published: A tool answer stays published even when no claim can name its source.
🐛 Unsupported Claims Now Disclosed: Unsupported claims are now disclosed rather than silently withheld.
🐛 Cleaner Answer Sources: Answers no longer carry sources and markers that add nothing.
🐛 Grounded Numeric Claims: Numeric claims are now grounded, and the tail of a capped tool result is preserved.
🐛 Tool Calls Charged Once: Each tool call is now charged once.
🐛 Folder Requests Without Articles Work: Folder requests without an article now work.
🐛 Missing Capabilities Labelled Clearly: Missing capability information is now clearly labelled instead of implying full access.

🛡️ Security & Stability
🛡️ JWT Tokens Refresh In The Background: Authentication tokens now renew themselves in the background with a 30 second timeout, so a long running session stays signed in instead of being cut off when a token is about to expire.
🛡️ Lifecycle Mutations Attributed Correctly: A change to a chat's lifecycle is now attributed to the part of the app that made it, so the record of who did what stays accurate.
🛡️ Recorded Approval Before Side Effects: A recorded approval is now required before any side effect runs.

📅 04.11.26 - Version 1.1.2

🆕 New Features
🆕 I-Ging Oracle Built In: The I-Ging server is now bundled in the backend and listed in the marketplace, so you can ask for a reading out of the box, with no download or setup.
🆕 Oracle Questions On An Empty Chat: A new chat now offers two oracle questions on the grid alongside the memory and library questions.
🆕 Oracle Tiles Ask For The Situation: Clicking an oracle tile prompts you for the situation it should read, instead of sending a one line question with nothing to read it against.
🆕 Reference Links For Every Reading: Every I-Ging result and the delivered answer carry a link to the reference page for the hexagram and the exact draw, so the page is always reachable and clickable.
🆕 Two Step Oracle Turns: A tool that answers "awaiting situation" now owes the next turn one call, so the assistant asks you for the situation and then consults the oracle, instead of answering from the library.

🔄 Improvements & Changes
🔄 Manifest Tools Reachable: Tools published by a manifest only server are now collected into the catalogue and the intent router, and a server can be resolved by its own key or display name, so such a server is no longer invisible to discovery.
🔄 MCP Tab Refreshes On Focus: The Manage Agent window now refetches servers and the marketplace when it regains focus or after an install, so a newly added entry appears without reopening the window.
🔄 Prompt Budget From The Model Window: Prompt budget numbers now live in one place, the context window is resolved from the backend's declared model window with per class ceilings, and an oversized prompt halves the window for the next pass instead of repeating.
🔄 Payload Rendering And Delivery Gate: The total payload renderer now allocates an instruction budget with breadth first allocation, and the delivery gate requires the answer to name the drawn hexagram before it ships.
🔄 Tool Charging Per Execution: Every charging site now goes through one seam, and a batch that dispatches a search or read gets a doubled cap of sixteen instead of eight, so a research turn is not cut short.
🔄 Followup Edits And Live Workspace: A pasted job description no longer turns a question into a mandatory write order, the filesystem tools stay available for that round, and the live canvas folder now outranks the stored path.

🐛 Bug Fixes
🐛 Oracle Tile Named The Oracle: The first oracle tile's label now matches its prompt and names the oracle, instead of reading as a reflective question that hid the server it reaches.
🐛 Manifest Fallback Selected The Right Family: A paraphrase naming neither the server nor a hand written keyword now reaches the right manifest family instead of landing on rag and memory.
🐛 Tool Charging Counted Executions: A turn that dispatched four executions is no longer charged nine, because each execution is now charged once.

🛡️ Security & Stability
🛡️ Deferred Tool Obligation Survives The Turn: A deferred tool call that owes the next turn one call now survives across the turn boundary, so a two step oracle turn completes instead of dropping the owed call.

📅 03.11.26 - Version 1.1.1

🔄 Improvements & Changes
🔄 Model Manager now refreshes its model list automatically on a cold start in compiled builds, instead of staying empty until a manual rescan.
🔄 The Agent System sidebar now reads from the global chat store, so it no longer empties on the first workspace visit.

🐛 Bug Fixes
🐛 Deleting an agent no longer removes every agent card from the board.
🐛 Agent containers no longer follow a document being dragged, and the drop target resolves correctly.
🐛 Document sync and the add agent flow no longer move chat session attachments unless explicitly requested.

🛡️ Security & Stability
🛡️ Chat session attachments are preserved during document sync instead of being converted into ordinary library documents.

📅 02.11.26 - Version 1.1.0

🆕 New Features
🆕 Complete Rewrite Of The Desktop Interface: The entire desktop interface has been rebuilt in Rust and Tauri, replacing the legacy interface. The new shell brings a state-of-the-art, scalable, efficient, fast and performant look and style, with crisp, pixel-perfect rendering, native window management, a system tray and menus, backed by exceptional speed and low resource usage.
🆕 Now Available On macOS, Linux And Windows: Sorana runs on all three major desktop platforms.
🆕 Decoupled Backend: The backend now runs as a standalone service, with the interface talking to it over an API and a live connection, so the two can be updated and scaled independently.
🆕 External Tool Servers Can Be Managed In Settings: Added, edited and removed from the settings screen; invalid configurations are rejected up front instead of failing later.

🔄 Improvements & Changes
🔄 More Reliable Answers: A refused tool call no longer loops or is lost, and long turns no longer run out of budget unexpectedly. Answer, reasoning, retry and search budgets are now tracked separately so one cannot silently consume another.
🔄 Faster Boards And Sessions: Boards load faster and no longer do duplicate work; the sidebar shows how many files are attached to a session.
🔄 More Reliable Release Builds: Faster, smaller release builds.

🐛 Bug Fixes
🐛 A refused tool call no longer loops or disappears after a restart.
🐛 Deleting a chat from a workspace now takes effect immediately.
🐛 Boards no longer do duplicate work while loading.
🐛 The displayed app version is now correct.

🛡️ Security & Stability
🛡️ External tool server configurations are validated before use, so invalid setups are rejected up front.
🛡️ Refused tool calls are settled durably, preventing repeated retries.
🛡️ Budgets for answer, reasoning, retry and search are isolated so one cannot silently consume another.

📅 28.10.26 - Version 1.0.113

🆕 New Features
🆕 A Research Turn Now Ends In A Dedicated Final Answer: After exploring, the assistant composes its reply in a separate step that has no tool access, so the answer you receive is a real reply instead of another round of tool calls.

🔄 Improvements & Changes
🔄 A Turn Now Publishes Only What It Verified: Audit style specifics are withheld unless at least one file was actually read and the search actually scanned something, so an answer no longer presents plausible but unverified details as fact.

🐛 Bug Fixes
🐛 A Codebase Audit No Longer Refuses On A Missing Server Entry: Asking an agent without an explicit codebase server entry to audit its codebase now works instead of being refused with a message pointing at a setting that does not exist.
🐛 A Narrated Save With Leaked Tool JSON Is No Longer Shipped: An answer that narrated a file save while pasting raw tool call JSON, without ever reading or writing a file, is now rejected instead of being delivered.
🐛 A Degraded Review No Longer Ships A Weak Answer: When the reviewer passes but the quality score is far below the shipped answer, the assistant now refuses instead of delivering a weak reply.
🐛 A Correction After A False Save Promise Now Completes: When the assistant wrongly promised to save a memory it never stored, a follow up correction now runs to completion instead of failing review three times and falling back to a generic refusal.
🐛 A Quality Verdict Returned As An Object Is Now Read Correctly: A verdict returned as an object is now coerced to its string before validation, so the quality check no longer drifts.

📅 27.10.26 - Version 1.0.112

🆕 New Features
🆕 Autonomy Depth Presets For Each Agent: Each agent now has an Autonomy depth setting (Focused, Balanced, Deep) controlling how many tool calls, tool rounds, and how much time a turn may spend. Leave it blank to inherit the runtime default, or type your own values.
🆕 Per Memory Kind Follow Switches For Workspace Agents: A workspace agent can now follow or ignore the global background, procedures, and preferences memories independently, so switching all three off fully isolates that agent from the shared store while its own memories still load.

🔄 Improvements & Changes
🔄 Memory Preferences Now Have Their Own Card: The follow global preferences toggle moved out of Agent behavior into a dedicated Memory preferences card that is always shown, disabled on the system agent, so there is no longer a duplicate or hidden switch.
🔄 Stored Style Rules Survive Long Conversations: Style rules you saved (such as "no em-dashes") are now kept even when a long conversation trims older context, so the assistant keeps following them instead of forgetting.
🔄 Recovery No Longer Re-Asks What You Already Gave: A recovery answer no longer asks again for the role, cover letter, changelog, or agent details you already provided in your message.

🐛 Bug Fixes
🐛 A Failed Turn Now Refuses Instead Of Shipping A Stub: When a turn fails its review several times in a row, the assistant now gives an explicit refusal instead of delivering a tiny leftover draft as though it were the answer.
🐛 An Unreviewed Restored Draft Is No Longer Delivered: A draft brought back from a stash without passing review is no longer shipped as a degraded answer; the honest fallback is used instead.
🐛 Copy No Longer Carries Citation Footers: Text copied from an answer no longer includes trailing citation footers.

📅 26.10.26 - Version 1.0.111

🆕 New Features
🆕 External Tools Are Called With Their Own Signature: A tool published by an external server is now called with the parameter names and types that server documents, and an arity the server refuses is learned from the refusal, so the call goes out correctly shaped instead of being rejected and retried.
🆕 A Tool Call Is Traced From Request To Result: A tool call can now be followed from request to result, because the turn's trace is carried on every step instead of being dropped along the way.
🆕 A Turn Has One Deadline: A single deadline now propagates through a turn, and a service that is already too late fails fast instead of being waited on, so a slow upstream can no longer stall the whole turn.

🔄 Improvements & Changes
🔄 A Refused Gateway Call Settles And Is Not Re-Dispatched: A gateway call that is refused now settles and is never re-dispatched, so a refused call no longer loops.
🔄 A Recovered Code Argument No Longer Carries A Stray Word: A code argument recovered from prose no longer carries an unrelated English word, so the recovered call runs as intended.

🐛 Bug Fixes
🐛 A Successful Tool Result Now Reaches The Evidence Cache: A tool that returns a structured result now has that result recorded as evidence, so later steps can rely on what it found.
🐛 A Refused Tool No Longer Loops: Fixed a refused dynamic tool being re-advertised and re-dispatched.
🐛 A Live Provider Is No Longer Skipped: Fixed a stale quota cooldown skipping a provider that was actually available.
🐛 A Pasted Document No Longer Arms Web Research: Fixed pasting a document triggering a web research run.
🐛 A Failed Code Step No Longer Stalls: Fixed a failed code step not being repaired with the server's diagnostic.

📅 25.10.26 - Version 1.0.110

🆕 New Features
🆕 The Planner Knows Every Tool Of An External Server: A server you added from the marketplace is no longer limited to the first tool the planner noticed, every tool it publishes is now offered, so a server with several tools can be used to its full extent.
🆕 An Empty Response Becomes A Typed Refusal: When a model returns nothing useful, the assistant now answers with a typed refusal instead of an empty or confusing reply, so you can see that nothing was produced rather than guessing.
🆕 A Side-Effect Claim Is Bound To Its Turn Before Publishing: A claim that something was written or changed is now tied to the turn that actually did it, so a claim can no longer outrun the work behind it.
🆕 A Delivered Verdict Is Bound To The Artifact It Graded: A verdict is now attached to the specific answer or artifact it judged, so the grade and the thing it grades stay together.

🔄 Improvements & Changes
🔄 A Finished Goal No Longer Hijacks The Next Turn: A goal that has already finished no longer carries over into the following question, and the planner now has a sense of the current time, so plans that depend on now are made against the right moment.
🔄 Counted Charts And Export Asks Reach Their ListenBrainz Tools: A request for a counted chart or an export is now routed to the ListenBrainz tool that produces it, instead of being sent to a generic path.
🔄 The Router Decision And External Tool Arguments Are Restored: The router's decision is restored after a detour, and the arguments for an external tool are planned from its own schema, so the call goes out correctly shaped.
🔄 Proactive Context Providers Are Gated On Turn Relevance: Background context that is not relevant to the current question is no longer pulled in, keeping the turn focused and avoiding stray information.
🔄 A Successful Object Tool Result Reaches The Evidence Cache: A tool that returns a structured result now has that result recorded as evidence, so later steps can rely on what it found.

🐛 Bug Fixes
🐛 A Document Turn Is Answered From Its Documents: A question about a document is now answered from the document's own content instead of from pasted text, so the answer reflects what the document says.
🐛 A Mixed Code And Document Turn Keeps Both Lanes: A turn that mixes code and a document no longer drops one of the two, both are handled in the same turn.
🐛 Web Research No Longer Publishes A Weak Or Non-Answer: A web research turn that gathered too little grounding, or found nothing, no longer publishes a weak or empty answer, the publication gate now holds it back.
🐛 A Pasted Document No Longer Arms Web Research: Pasting a document no longer triggers a web research run, so a paste is treated as content to work with rather than a topic to search.
🐛 A File Write Claim Needs A Receipt, Not A Narration: A claim that a file was written now requires the actual receipt of the write, so a narrated but unwritten change can no longer pass as done.
🐛 Conversation History Is Reloaded After A Restart Or Thread Switch: Reopening the app or switching threads now reloads the conversation history, so you are not left looking at a stale or empty view.
🐛 A Tool Result's Own Success Flag Is Read, Not Inferred: Whether a tool call succeeded is now taken from the tool's own report instead of being guessed, so a misclassified result can no longer flip the outcome.
🐛 An Owed Explorer Turn Stays Alive Through Retry And Escalation: A research step that still owes work no longer dies during retry or escalation, it runs to completion instead of stopping early.
🐛 A Voided Verdict Says So In The Footer And The Trace: When a verdict is voided, that is now stated in the footer and the trace, so a cancelled judgement is visible instead of looking like a valid one.

📅 22.10.26 - Version 1.0.109

🆕 New Features
🆕 The Turn's Outcome Is Recorded: The agent trace now carries how a turn ended and how each tool fared within it, so a run that failed or a tool that misfired is visible instead of looking like a turn that did nothing.
🆕 Roles Follow The Settings You Just Changed: A model role assigned in the Model Manager now reaches the next turn of a chat that is already open, and the settings behind the roles are refreshed on their own, so a turn no longer runs on the model you replaced.

🔄 Improvements & Changes
🔄 The Model Manager Opens Faster: The model list now paints before the embedding panel is filled in, a burst of background refreshes is merged into a single rebuild, a rebuild no longer rediscovers the embeddings it already knows, and a refresh arriving during a rebuild waits for it instead of starting another one.
🔄 The Model Manager Keeps Your View: A refresh no longer resets the sort order or silently re-expands a collapsed group, expanding a family keeps the row you clicked on screen, and models with equal names now come back in the same catalogue order every time.
🔄 Every Group Header Works: Each visible group header in the model list now expands and collapses its group, not only the first one of a provider.
🔄 The Collapse State Belongs To The Provider: Which groups are expanded is remembered per provider instead of per row, and the backup role row now stays pinned with the other role rows.
🔄 A Server You Switched Off Is No Longer Advertised: After you turn a server off, it is no longer described in the assistant's instructions and no longer listed to the planner, so the assistant stops claiming a capability it does not have.
🔄 The Calendar Is Only Loaded When It Matters: Your calendar is fetched only when the question is about your calendar, the fetch is capped so a slow service cannot hold up the turn, and a calendar that times out keeps the last known briefing instead of serving an empty one.
🔄 A Remote Refusal Is Not Waited For A Third Time: A service that has already refused a call twice is not waited on again, and the refusal now names the service, the number of attempts and the request id the service returned.
🔄 The Retired Provider Is Gone: A provider that no longer exists is no longer offered in the Model Manager and no longer shipped in the configuration, while a key you had already saved for it is left where it is.
🔄 A Web Research Turn Can Read The Pages It Found: A research turn now has enough allowance to open the pages its search turned up, so the claims it makes can be checked against the page itself and not only against the search result.

🐛 Bug Fixes
🐛 An Answer Is No Longer Replaced By A Shorter One: A long answer that had been reviewed and accepted could still be overwritten at the last moment by a short earlier draft, and the turn reached you as one line instead of the answer that was ready.
🐛 A Follow-Up Question Can Search Again: A question that followed a web research turn could lose the search tools entirely, leaving the assistant with no way to look anything up and answering that it had found nothing. The follow-up keeps the search tools and can continue the research.
🐛 A Model Manager Role Change Reaches The Open Chat: Assigning a model role while a chat is open now takes effect on the next turn, instead of the turn quietly running on the model you had replaced.
🐛 A Converted Request Goes Out Converted: A request whose value had already been checked and converted could still be sent in its original form, and a service refusing a request was treated as an unreachable connection, so the assistant's own corrected retry was refused as well.
🐛 A Palette Colour Is A Colour: A colour taken from the palette is no longer shown as a success state, so a colour never claims that something worked when it did not.

📅 21.10.26 - Version 1.0.108

🆕 New Features
🆕 Live Crypto Market Data: A keyless CoinGecko server is now in the MCP marketplace, so you can ask for the price of Bitcoin or Bitcoin Cash in any currency, compare market caps, list the top coins by trading volume, or pull a 30 day price history. No account, no API key and nothing to install.
🆕 Every ToolForest Toolkit Listed: The MCP marketplace's ToolForest server now shows a worked example for each toolkit it fronts, from Gmail and Google Sheets to GDELT, prediction markets, Oura and Anki, so you can see what to ask before you authorise anything.
🔄 News Questions That Come Back With Headlines: The GDELT examples now ask for the most-reported event and the outlets that covered it, instead of a daily count that carried no headline, no outlet and no place.
🆕 CoinGecko Pro Sign-in: The paid CoinGecko endpoint is available too and authenticates through the browser, so the higher tier of market data can be reached without pasting a key by hand.
🆕 Two More Search Engines: Exa and Firecrawl join the search engine setup, and a page that cannot be read (a blocked request or a script-only shell) is now retried through the fallback reader instead of coming back empty.
🆕 External Servers That Publish Their Own Steps: A marketplace server whose tools form a multi step sequence is now walked in the order it declares, one step per round, instead of the first call ending the turn.

🔄 Improvements & Changes
🔄 Tool Arguments Written As Prose: When a tool call arrives with its arguments written as prose, they are now shaped to the schema the server published, so the call goes through instead of being refused.
🔄 A Tool Reporting Completion Counts: A server that answers a call with a completion status is now treated as successful evidence rather than a failure.
🔄 Refused Tool Calls Say Why: A tool call that cannot be dispatched is now refused with the reason and the correction, instead of being dropped without a reason.
🔄 Reasoning Effort Is Resolved Once: The effort level and the specification behind it now come from the same place, so a cached value can no longer disagree with the model it was chosen for.
🔄 Date Ranges Are Checked Before They Are Sent: A request whose date window the service cannot serve is now caught before it is sent and answered from the range the service can serve, instead of coming back as a refusal.

🐛 Bug Fixes
🐛 A Number Argument Is No Longer Overwritten With A Date: A request argument whose schema says it takes a number is now left as the model set it, instead of being replaced by a timestamp.
🐛 The Overflow Menu No Longer Hangs: The menu now closes from the position of the pointer rather than from the event target.
🐛 Expired Mail Accounts Say So: When a mail account can no longer be reached, the assistant asks you to sign in again and keeps the quoted sender scoped to that account.

📅 19.10.26 - Version 1.0.107

🆕 New Features
🆕 Per-Lane Tool Call Limits: Tool calls now have per-lane limits and a resolver, so a research turn spends less time on redundant calls and stops when a lane is exhausted.
🆕 Trace IDs End To End: Trace IDs are now resolved and tracked across the chat pipeline, so a conversation's trace can be followed from request to response.
🆕 Coverage Verdict Instrument: Answer coverage is now measured by a structural verdict instrument, so the reported coverage agrees with the source it was checked against.

🔄 Improvements & Changes
🔄 Filesystem And External MCP Through The Gateway: Filesystem and external MCP calls now dispatch through the tool gateway, unifying how tools are invoked.
🔄 One Completion Concept: The answer completion decision now has a single owner in the completion contract, so an answer is no longer replaced after it was accepted.
🔄 Tool-Call Readers Unified: Tool-call readers now use the canonical accessors, so redundant reads are reduced.
🔄 Evidence Handling Hardened: The evidence failure question has a single owner and the tool-result boundary is enforced with gateway types.
🔄 Retry Budget: A retry budget now tracks attempts with a single ceiling and an env-gated enforce mode controls when retries stop.
🔄 Status Authority Gate: A status authority gate now tracks which sites are legitimate, with 40 sites baselined with reasons.

🛡️ Security & Stability
🛡️ Isolation Scan Read-Only: The isolation scan is now importable and read-only by default, so it cannot mutate the tree while scanning.
🛡️ Circular Import Timeout: The circular-import check timeout was raised above its measured runtime, so it no longer aborts early.
🛡️ Status Authority Reverted: An over-broad exclude widening was reverted and the 40 legitimate sites were baselined, so the gate stays honest.

🐛 Bug Fixes
🐛 Trace-View Crash Fixed: The agent trace view no longer crashes when opened.
🐛 Built-In Server Key No Longer Restated: Core no longer restates a built-in server key, avoiding duplicate registration.
🐛 Evidence Envelope Gaps Closed: Shape-table gaps in the evidence envelope (status failed/ok 0) are closed.
🐛 Empty-Check Unified: Recovery rules now delegate the empty check to the completion contract, so recovery decisions are consistent.
🐛 Delivery Disposition Type Corrected: The final delivery disposition type was corrected and annotated consistently.
🐛 Retry Budget Restored: The retry budget was restored to its fuller implementation.

📅 18.10.26 - Version 1.0.106

🆕 New Features
🆕 Local Inference Backend (Gufo): A new OpenAI compatible backend for local inference joins the supported providers, so models served by a local Gufo instance can be used like any other backend.
🆕 Reasoning Models (qwen27b): Reasoning support lands for qwen27b, including effort levels and source links, so a reasoning model can be configured and used for deeper answers.
🆕 Delivery Integrity Gate: The delivery step is now bound to the response it measured, and the delivery gate has been promoted from an advisory check to a violation, so an answer can no longer be replaced by tool output or a shorter draft after it was accepted.

🔄 Improvements & Changes
🔄 Coverage Verdicts That Match: Six coverage verdicts that shipped wrong have been corrected, including a case where a table row outranked an exact mention. The coverage figure now agrees with the block beside it.
🔄 Fewer Repeated Tool Calls: Tool calls now share one canonical record and the migration of the legacy readers is measured, so a research turn spends less time on redundant calls.
🔄 Model Manager Reasoning Labels: Reasoning labels in the Model Manager now reflect the configured capability instead of a stale default.

🛡️ Security & Stability
🛡️ No Dot Directory Leak: The code explorer no longer leaks dot directories into project listings.
🛡️ No Whole Mailbox Export: A mail archive whose filter cannot be resolved lists what it found and asks before running, instead of exporting the whole mailbox.
🛡️ Recovery Bypass Narrowed: The recovery bypass that could grant itself on nothing now requires the response to actually look like the failure mode it exists for.

🐛 Bug Fixes
🐛 Supported Answers Refused: An answer backed by the whole document set could be refused as unsupported because the check read the wrong item; every candidate is now asked the same question.
🐛 Answers Cut Short: An answer delivered again after a recovery is no longer cut off part way through.
🐛 One Character Table Values: A table value of a single character is now accepted in bullet rescue instead of being dropped.
🐛 Spinner Freeze: The chat status spinner no longer forces a full redraw on every frame.
🐛 Stray Character In The Status Line: A status message beginning with an emoji no longer strands a single character at the end of the line.

📅 15.10.26 - Version 1.0.105

🔄 Improvements & Changes
🔄Stall Reports That Add Up: When the interface does stall, the report now counts the missed updates against the interval it names and points at the application's own code rather than the toolkit's, so a freeze can be traced to a cause instead of guessed at.
🔄Fewer Repeated Searches: A search that only repeats one already made in the same turn is skipped and reported as redundant, so a research turn spends less of its time waiting.
🔄Coverage Figures That Agree: The coverage figure in the status line now counts the same things as the coverage block beside it, and the quality score has left the status line for the log and the trace, where it belongs.
🔄Honest Engine Health: A search engine that answered with nothing is no longer reported as broken, one engine out of several running out of its monthly quota no longer counts as a degraded pool, and an engine that refuses now names its own reason instead of the data being reported as missing.
🔄Listing Files And Documents: The options for listing your files and documents are now declared and checked like every other tool's, so they behave the way they are described.

🛡️ Security & Stability
🛡️No Silent Export Of A Whole Mailbox: A mail archive whose filter could not be resolved no longer turns into an export of the whole mailbox. It lists what it found, carries one honest count, and asks before anything runs, and the limit of your licence tier is now the only ceiling on how much one archive may take.
🛡️Retries That Carry Their Request: Asking to try an archive again now carries the earlier request instead of being read as a fresh sentence, and only genuinely destructive mail actions are held back from a retry. An archive that would touch the whole mailbox still asks first, however the request arrived.

🐛 Bug Fixes
🐛The Wrong Answer Shipped: A turn that produced several drafts could deliver a short one it had already discarded in place of the accepted answer, and raw search snippets could ship where a finished answer belonged. Delivery now follows the answer the turn accepted, and a recovery step can no longer replace it with tool output.
🐛A Quality Verdict For The Wrong Draft: An answer could be held back by a quality verdict computed for a shorter, earlier draft. The verdict now belongs to the answer it measured, and the review's own wording no longer reaches the answer body.
🐛Answers Cut Short: An answer delivered again after a recovery is no longer cut off part way through, and a turn that reaches its internal step limit now says so plainly instead of coming back empty.
🐛Supported Answers Refused: An answer backed by the whole document set could be refused as unsupported because the check read the wrong item, and a short but complete answer could lose to text the same turn had already discarded. Every candidate is now asked the same question.
🐛Company Questions With A Place: Asking about a company from a particular city no longer discards the official registry for naming a different registered office, so the question gets an answer instead of nothing.
🐛A Search That Fetched Nothing: A search that ran but returned no content no longer counts as having the data, so an answer no longer claims it had what it needed.
🐛Sources Cut In Half: An address containing a comma is no longer cut in half, which had broken the check behind a source and stranded a note in the middle of the address.
🐛Empty Answers Counted As Covered: A sentence whose whole content is that there is no data no longer counts as an answer, in the table or in the answer itself.
🐛Spinner Freeze: The chat status spinner forced a full redraw on every frame, which could hold the interface for seconds at a stretch during a long turn. It no longer forces that redraw.
🐛Stray Character In The Status Line: A status message beginning with an emoji no longer strands a single character at the end of the line.

📅 13.10.26 - Version 1.0.104

🐛 Bug Fixes
🐛Wrong Tool For A Mention: A message about drafting or scheduling a post no longer sends a listening charts call just because it mentions ListenBrainz, and ordinary sentences that merely share a word with the music categories no longer pull in a tool at all.
🐛A Service That Is Switched Off: A question that lands on a server you have turned off now names that server and tells you to enable it under MCP settings, instead of failing quietly or reporting a model failure for a turn in which no model ever ran.
🐛Shortcuts Overruling You: A shortcut remembered from an earlier question no longer beats what you are asking now just because the two share an everyday word such as week, and being looked up often can no longer turn a guess into knowledge. Only a dispatch that really ran, with matching vocabulary, counts as confirmation.
🐛Empty Results Treated As Answers: A tool result that declares itself empty is no longer accepted as a successful structured answer, so the turn backs off and retries instead of delivering it as the answer.
🐛A Service Blamed For Never Being Contacted: A long mixed message no longer comes back saying the connected service could not be reached when it was never contacted. The planning step that prepares a turn now has the room to do its work, and a turn that is already committed to a tool resolves that tool directly instead of dispatching nothing.
🐛Freezes During Research: The interface no longer stalls for seconds at a stretch during a research turn, because the work that used to run for every single event on the main thread now runs at a bounded rate and in the background.

🔄 Improvements & Changes
🔄Stall Attribution: When the interface does stall, the app log now names the frame that was holding the main thread, how long it held it, and which updates were missed, so a freeze can be traced to a cause instead of guessed at.

📅 12.10.26 - Version 1.0.103

🆕 New Features
🆕 macOS Support: Sorana now runs on macOS as well as Windows and Linux, so the same workspace and the same agent are available on a Mac.
🆕 Video Generation Probing: The capability wizard can now test video generation models alongside the other kinds, and its sections collapse as you move on so the page stays short. The effort probe can be skipped, which makes the wizard noticeably quicker.
🆕 Spare Vision Slot and Bulk Backup: The Model Manager gains a spare slot for a vision model and a bulk backup action that assigns backup roles to many models at once. Choosing a vision backup now respects the shared capability check, and the Backup and Spare menus no longer carry entries left over from a rename.
🆕 Uninterrupted Sessions: A sign-in that is about to expire now renews itself in the background shortly beforehand, so a long automated workflow is no longer cut off in the middle.
🆕 Model Setup Deadline: Setting up a model now has a time limit, so a download stage that stalls can no longer leave the wizard hanging with no end in sight.

🔄 Improvements & Changes
🔄ListenBrainz Answers From Your Own History: Personal listening questions such as your top artists over the last month, the tracks you played least, or the current charts are now answered from the local copy of your history that you already imported, instead of sending the assistant off to search the web. Relative periods such as the last 30 days are read correctly, album and release questions now reach the right place, and the least played table no longer comes back empty.
🔄ListenBrainz Setup: The token field is offered directly instead of the sign-in card, and the help text now spells out which questions use the live service and which use your imported history.
🔄Markdown Tables: A table whose rows are separated by blank lines now renders correctly, and the separator row is drawn at the exact width of the columns it sits under.
🔄Web Research Reliability: A round of outside reviews of the research turn has been closed out, covering how findings are collected, how sources are credited to a claim, and how a finished answer is judged complete.
🔄Tool Calls In Unusual Wrappers: A tool call that the provider wrapped in a generic envelope is now recovered and executed instead of being dropped on the floor.

🛡️ Security & Stability
🛡️Rendering No Longer Crashes: Drawing certain combinations of text and fonts no longer faults, which could take the whole app down while a board or a document was on screen.
🛡️Diagnostics Survive A Drawing Error: The trace and the status updates keep running after a rendering error instead of going quiet, so what went wrong is still visible afterwards.
🛡️One Limit, One Place: The ceiling on how much a family of tools may be used is now applied from a single place, so it can no longer be worked out differently depending on which part of a turn asks.

🐛 Bug Fixes
🐛Similar Names: A single ordinary word in your message no longer pulls in a document just because the document's name happens to resemble it.
🐛Delivered Answers: An answer you had already received is no longer overwritten by a later pass that ran out of budget, and a turn that has nothing to say no longer publishes an empty placeholder as though it were the answer.
🐛Research Claims: How strongly a claim is stated now follows the evidence actually collected for it rather than how much it overlaps with other claims, and a topic is no longer counted as covered merely because a neighbouring topic was.
🐛Citations: Citations that share a sentence are kept apart in the body of an answer, and numbering marks that the model adds by itself are removed before the list is renumbered.
🐛Chat Diagnostics: The trace and the closing summary no longer record steps that did not happen, and the research report now tells genuinely different outcomes apart instead of presenting them alike.
🐛Model Manager: Fixed the reasoning label ignoring what a model can actually do, fixed the progress bar in the capability wizard running past its maximum, and fixed the help panel generating its text incorrectly.

📅 02.10.26 - Version 1.0.102

🆕 New Features
🆕 Direct ListenBrainz Integration: The app now connects directly to your listening history, pulling a complete local copy. You can query top/bottom artists, unplayed tracks, current charts, and import status.
🆕 ListenBrainz Help Panel: Added eight worked examples clarifying which questions use the live service vs. imported history, preventing empty results from appearing broken.
🆕 Chat-Scoped Document Attachments: Documents attached to a single chat stay within that chat and do not become part of the agent's permanent library, preventing cross-chat leakage.
🆕 Document Enumeration: The assistant can now list available documents and files (e.g., "What documents do I have?") rather than only performing fragmented searches.
🆕 Consolidated Status Bar: The chat status bar is now a single overflow button (containing Agent, Library, and Workspace). The agent entry displays the actual agent's name.

🔄 Improvements & Changes
🔄Background Job Reporting: Long-running jobs (listening history imports, mail archives) now report progress and completion directly in the chat that started them, rather than only on the dashboard or in silence.
🔄Resilient Imports: A briefly unavailable service no longer freezes an import; progress is reported continuously, not just on success.
🔄Archive Safety: Imported archives are now copied into your agent folder, ensuring a half-written copy is never left behind looking complete.
🔄Multi-Card Selection: Shift-click adds to selection, drag-box selects, and dragging the selection moves all chosen cards together while maintaining their grid shape.
🔄Card Management: Rename and recolor options are now restricted to a single card; dropping multiple cards together no longer incorrectly merges them.
🔄Server Toggling: Turning a server on or off now takes effect immediately without requiring a chat restart. Installed but inactive servers now correctly display as "installed but off".
🔄Tool Clarity: The tool list clearly marks every server as built-in or external, with simplified wording. Read-only tools (e.g., public listen counts) no longer require repetitive permission dialogs, and approved tools do not re-prompt in the same session.
🔄UI Refinements: The overflow menu opens upward without a title bar (behaving like a true menu). The window title now accurately describes the app as a "knowledge workspace with an agent harness". The grid density slider now applies changes correctly on release. Switching tabs no longer unnecessarily rewrites saved board settings.

🛡️ Security & Stability
🛡️API Key & Tool Rejection: The app now immediately indicates when a service refuses an API key or remote tool, rather than showing a misleading "Signed in" badge and waiting for a chat turn to fail.
🛡️Failed Call Handling: Failed remote calls are now correctly recorded as failures (not usable results), allowing retries and preventing error text from being quoted back to you as evidence.
🛡️Interface Diagnostics: The app now actively detects and reports when a board loses its mouse handling, rather than appearing empty while ignoring all clicks.

🐛 Bug Fixes
🐛Projects Board: Fixed the board becoming completely unresponsive to mouse interactions (dragging, dropping, right-clicking) while appearing visually normal. Fixed selection loss due to silent gesture-handling failures. Fixed right-clicks logging false menu failures or landing on the wrong project after deletion.
🐛Marketplace Servers: Fixed installations failing silently, getting stuck, or never starting due to missing packages, incorrect Windows launcher rules, background thread UI access violations, or active status without actual launch.
🐛Remote Servers & Tools: Fixed remote servers being impossible to add (path/credential mismatches). Fixed remote tool calls failing due to missing headers or incorrect argument names. Fixed stopped servers retaining cached tools and continuing to answer queries.
🐛Agent Folder: Fixed the Agent Folder row missing from standalone chats, defaulting to the app's project folder instead of the home folder, and choices being forgotten on restart. Fixed inconsistent icon shapes and confirmation prompts.
🐛Query Logic: Fixed local library queries (e.g., "top twenty artists over two years", "latest ten songs") incorrectly triggering web research or news lookups. Fixed "artists I played least" returning the most played artists. Fixed listening tools unnecessarily demanding usernames/tokens for sitewide charts.
🐛Tool Execution: Fixed successful tool results being incorrectly shown to the assistant as failures. Fixed tool results being arbitrarily truncated (e.g., returning 6 of 100 tracks). Fixed the tool list dropping rows on large requests or offering tools from switched-off servers.
🐛History Counts: Fixed artist credits on others' tracks counting as your plays. Rankings now specify their count basis, and ties at the cutoff are explicitly disclosed.
🐛Settings & Reasoning: Fixed settings edits being silently erased by the running copy. Fixed an answer's reasoning being erased by the final round of a turn. Fixed the workspace grouping phase inventing nonsensical categories from model reasoning budgets.
🐛Miscellaneous UI: Fixed chat status bar border alignment, overflow button flickering, stopped servers appearing connected, and screen capture failing with generic errors. Fixed renaming/deleting project cards failing to save or passing unrecognized parameters.

📅 01.10.26 - Version 1.0.101
🆕 A research turn can no longer answer you with the previous turn's research. When a reply came back empty after research had already run earlier in the conversation, the recovery path reached for the last thing that had researched and sent it to you, complete with its source list, as though it were the answer to what you had just asked. The result read confidently and was about something else entirely.
🔄 The limit on a single turn is a turn limit again. Background work that runs on its own thread was being counted against one shared total that was never emptied, so after a while every turn started being refused for work it had not done. In one session this turned away 29 requests in 16 minutes.
🔄 A link you pasted in is now left alone. Every address in an answer that the assistant had not fetched was labelled as not fetched, including the one you supplied yourself, so your drafts came back with your own link marked as something you were meant to check.
🔄 The Workspace and Projects boards no longer draw at one size and then jump to another when you switch to them. The board was drawn against the height of the tallest tab rather than the one you had open, so it came up small and corrected itself a moment later. This was happening on roughly a third of the frames.
🔄 Agent and project cards now use the width you give them. The model name stopped in the same place whatever the card's width, so a wide card was mostly empty space. Each line is now measured with the font it is actually drawn in.
🔄 A card can be made much smaller than before. The old minimum size existed because of the text limit above, so lifting that limit meant the floor could come down as well. The new floor is the point at which the Chat button and the last line stop being drawn, rather than a round number chosen by feel.
🔄 The completeness score under a research answer now means something. A drafting request that happened to mention several topics in passing was read as a list of research questions, so your own instructions counted as covered: a good turn was reported at 92 percent and the best answer of that session at 42.
🐛 Fixed the assistant reading your instructions as research questions, which is what produced the score above.
🐛 Fixed a project card refusing to move the first time you dragged it, then moving correctly on every attempt after that.
🐛 Fixed right clicking a project card showing no menu. The click landed in the middle of the card, which is exactly where the card was checking for a drag handle.
🐛 Fixed resizing a project card bouncing back to a size you had just dragged away from, and behaving as though it had a minimum width.
🐛 Fixed an answer reaching you without a quality review, with nothing recording that the review had been skipped.
🔄 Ordinary turns are no longer logged as though work was left undone, including the ones that went best.
🛡️ Errors raised while the interface is responding to you now reach the app log. Anything that failed inside a scheduled or delayed callback used to vanish, so a menu that did nothing and a menu that had already failed left identical traces.

📅 01.10.26 - Version 1.0.100
🆕 A Projects board is here. It is a second workspace of its own, and every project you place on it gets its own assistant, its own folder that the app keeps and looks after, and its own notes. Right click the board to start a project, and right click a project card to open it.
🔄 The Workspace and Projects boards no longer interfere with each other. Switching between them used to double the cards, garble the groups and leave the wrong board's items drawn over the current one. Both boards now keep their own view, their own grid density, their own zoom and pan, and their own remembered positions, and each one comes back the way you left it.
🔄 Projects behave like Workspace. A project card follows your pointer when you drag it instead of snapping to a nearby grid point, cards are drawn at a consistent size instead of changing size as you zoom, and the grid surface matches the density you set.
🔄 Dragging is pixel exact. Free form groups landed a few pixels off from where you released them, and one of the ordering calls could blank the whole workspace frame mid drag.
🔄 Each board now remembers its own grid density. Set the Projects board to fine and the Workspace board to coarse, and both keep their setting instead of the last board you opened deciding for all of them.
🔄 Groups on the Workspace board each get their own colour, drawn as a light tint behind the group so you can tell groups apart at a glance, and the tint is now visible against the real canvas surface instead of being tuned against a background the icons are never drawn on.
🔄 File type icons no longer sit on a white box. The area around the letter is see through so the group colour shows behind it, while the enclosed parts of the letter stay solid, and icons that had drifted onto nearly the same colour, such as folder and document, are now distinguishable from each other.
🔄 Group resize handles appear when your pointer is over a group and vanish when it leaves, so a busy workspace is no longer covered in grabbers. Hovering a group's name reveals them too, and a long group name now wraps inside its own border instead of running past it.
🔄 The agent and project wording follows the board you are on. Menus, dialogs, the documents window, the chat title, the status button and the activity view all say Project on the Projects board and Agent on the Workspace board, so "Manage Project" no longer opens a window titled "Manage Agent".
🔄 Notes for a project are opened from the Projects board itself, and stay with that project rather than being shared. They no longer disappear from the menu when a project's agent has an automation setting switched on, which is not something you can see or change from the menu.
🔄 The right click actions on the Desktop and Browser boards now act on the board you are on. Editing a layout configuration opened the Workspace one, deleting it refused, moving a Browser tab into a group looked it up under the wrong key, and the active tab name was permanently stuck on Browser.
🔄 A project created without a goal now starts from the default persona instead of being left blank, and the window says the prompt is the default rather than crediting you with one you never wrote.
🔄 A chat opened from a project shows the project's name in the window title and the status button. Previously the button failed on every call and stayed on the placeholder.
🔄 A chat you reopen after restarting the app now shows the date and your local time. It showed a bare clock reading, and a UTC clock rather than yours, until the next reply arrived.
🔄 Confirm dialogs are properly centred now. The button pair sat hard against the left edge, and the body text sat hard against the left even though each line inside it was centred, so the dialog looked lopsided.
🐛 Fixed switching between the Workspace and Projects boards destroying the board's contents, with cards duplicated and groups garbled.
🐛 Fixed the grid drawing over groups, borders and icons instead of sitting behind them.
🐛 Fixed a board's zoom and pan being thrown away when you left it for another tab and came back, so the same board came back at a different size and a much smaller height.
🐛 Fixed project cards overlapping each other whenever you were zoomed out, because the card was drawn at a fixed size while the space reserved for it shrank with the zoom.
🐛 Fixed the Workspace agent card collapsing to a tiny marker when you zoomed out.
🐛 Fixed an agent card's title being drawn outside the card it belongs to.
🐛 Fixed a long group name being drawn roughly three times wider than the group it labels.
🐛 Fixed dropping an agent card into a group removing the source group from the board.
🐛 Fixed moving items out of an agent group appearing to work and then reverting on the next interaction, which could also evict the moved items from their new group.
🐛 Fixed the Projects card advertising a file drop on a board where there are no files to drop.
🐛 Fixed the surrounding frame disappearing when switching boards.

📅 29.09.26 - Version 1.0.99

🆕 Web research now answers with what it actually found. A research turn that had already gathered findings and sources was dropping them one step before delivery, so you got a message saying a complete overview could not be put together while the material sat unused. The assistant now reports the research it completed, and keeps verbatim page extracts clearly separate from its own conclusions.
🆕 Search results a turn already paid for are now used. When a search returned titled results with snippets but the answer still came back empty, those snippets now reach you instead of being discarded.
🔄 When a page has moved, the source list now says so. A source reached through a redirect is shown with the address you asked for and the address the content actually came from, instead of quietly listing only the original.
🔄 A page reached through a redirect now counts as genuinely fetched, so the claims drawn from it keep their source. Previously the retrieved content was set aside and the claim about that page was left with no source at all.
🔄 Running out of budget part way through an answer is now reported as a refusal to spend more, rather than as an empty response, so the diagnostics no longer point at the model when the budget was the real cause.
🔄 Work the assistant cannot pay for is no longer prepared in the first place. A retry is now checked against what is left of the budget before the request is built, so you no longer wait on a long prompt that gets turned down on arrival.
🐛 Fixed a research turn announcing that it could not produce an overview even though it had already collected findings and sources.
🐛 Fixed search results being discarded when a turn finished without an answer, leaving the assistant with nothing to work from.
🐛 Fixed a source that had redirected being presented as consulted when the content actually came from a different page.
🐛 Fixed claims about a page that was genuinely fetched losing their source and being shown as unsourced.
🐛 Fixed a claim whose only source was a disclaimer being rendered as though the disclaimer were a real citation.

🆕 A turn that goes over its token cap now still gets you an answer. Once the cap is passed, the reply is built from a shortened version of the conversation instead of the full one, so you receive a response rather than a stop.
🔄 The limit on internal work is now its own setting, separate from the limit that slows down tool use, so changing one no longer quietly changes the other. Both still default to their previous values.
🔄 Token spend on internal work is now recorded, so a turn's own record adds up to the number it was refused on.
🔄 Prompt size limits are now real limits. The marker showing that a message was shortened is counted inside the cap instead of being added on top of it.
🐛 Fixed the winning answer being charged as a losing attempt, which inflated a turn's token total and could refuse a turn that was still comfortably within budget.
🐛 Fixed the daily usage total picking up unrelated spending from the same day, so the figure you see reflects your own session.

🔄 Repeated internal handoffs can no longer restart the tool loop. The first one still runs, and a second is now cancelled visibly instead of repeating.
🔄 The assistant's working plan now uses your wording rather than tool names, so a step it kept aside no longer appears in your request as an instruction to run an internal function.

🐛 Fixed an agent created on a brand new workspace reporting itself as created but never appearing on the canvas, with neither reloading nor rebuilding recovering it. A workspace opened while empty and saved after files appeared could record a layout that pointed at files it held no items for, which then became impossible to load. Affected workspaces now recover by themselves the next time you open them.
🐛 Fixed an agent group containing no items never being given a position on the canvas.

📅 28.09.26 - Version 1.0.98

🆕 The grid density slider now changes the size of your workspace as well as how many points it has. One step doubles the space, so a denser grid gives you finer control instead of squeezing everything into the same box.
🆕 Each workspace now remembers its own grid size. Set one workspace to fine, switch to another, and come back: it is still fine. Previously every workspace opened at whatever density happened to be set, and the last workspace you opened changed that default for all of them.
🔄 The grid now lines up with where your items actually sit. The dots used to be drawn at a different spacing from the items at every density except the default, so the grid was not marking the slots an item could occupy.
🔄 Changing density no longer throws your workspace across the screen. Positions shifted by well over a thousand pixels for a single step, which read as the whole workspace collapsing.
🔄 You can now zoom out far enough to see the entire workspace at any density. The limit was fixed at one fifth, which was more than enough when workspaces were small and then quietly stopped being reachable as they grew.
🔄 Workspaces with many items are noticeably quicker to open, redraw, pan and drag, and everyday interactions no longer slow down as the grid gets denser.
🐛 Fixed the grid collapsing into an undifferentiated dense field at higher densities.
🐛 Fixed the Health dashboard and the Advanced tab showing their cards in two columns at any window width while the extra columns sat empty. Moving a card to another column now also survives closing and reopening the window, and the default window sizes can reach more columns.
🐛 Fixed reordering a card in those windows sometimes appearing to work while nothing was actually saved.
🆕 The launcher's debug-output menu gained individual toggles for the remaining areas, and your selection there is now remembered correctly.
🐛 Fixed pressing Enter at the launcher's debug menu silently switching on eight unrelated log areas and saving that, and fixed a stray space doing the same.

📅 27.09.26 - Version 1.0.97
🆕 Adding an agent to a workspace is now guided — the empty-workspace shortcut opens a dialog that creates the agent and can load it with the System Agent's knowledge. You confirm before anything is created, and the load only ever pulls knowledge in; it never writes back to the shared store other agents read from.
🆕 Long answers stream far more smoothly, and the chat feels noticeably more responsive while the assistant is working.
🆕 Workspaces with many icons open, pan, and zoom much faster — large boards redraw substantially quicker and grid dragging stays fluid at high densities.
🔄 Reset View genuinely resets again. Very large layouts previously hit a zoom floor intended for manual zooming, so the view showed only part of the content while appearing to succeed.
🔄 The workspace re-fits its view after you switch tabs, so the saved zoom and pan agree with Reset View for the same content.
🔄 Health dashboard card order now survives closing and reopening the window — a reorder is no longer silently discarded and the cards return in the order you set.
🔄 Model fallback notices now name the role that actually failed, so a fallback message points at the right model instead of reversing your configured roles.
🔄 A running local model server is no longer mistaken for an absent one. Availability checks no longer collide with each other, a server that is still starting is no longer written off for a cooling-off period, and the app no longer loses its local backend after a cold start.
🔄 Local model servers are found faster, so startup and model selection are quicker.
🔄 The document sync hover tooltip now appears when a name genuinely does not fit its column, at any width you drag the column to, and for non-Latin filenames too.
🔄 Chat and notes sidebar search boxes now behave properly: the placeholder clears as soon as you type, and results update on every edit instead of sticking on the first query.
🔄 Connected-service failures are now classified from the real response rather than guessed from message text, so a rejected request is no longer reported to you as a sign-in problem.
🔄 The chat no longer shows internal diagnostics or request details when a connected service fails, and it names the service that actually failed instead of sending you elsewhere.
🔄 The assistant is no longer working from a stale current date, so relative requests like "next Monday" resolve against the real date.
🔄 Background interface updates no longer leave polling loops running after a window is closed, so idle views stop consuming resources in the background.
🔄 The workspace recalculates its layout only when something actually changed, instead of on every frame.
🔄 Large workspaces no longer silently lose icon positions as they grow, so a busy canvas keeps placing things where you put them.
🔄 Release builds no longer bundle leftover development data, so installers are cleaner and packaging no longer fails after a build.
🛡️ Failure paths that used to pass unnoticed are now instrumented, so previously invisible errors surface properly instead of degrading quietly.
🐛 Fixed a white flash at the wrong screen position on startup — the main window now opens directly at its saved position on every platform.
🐛 Fixed chat staying truncated after switching to Calendar and back; the tab area no longer collapses partway down the window and stays that way for the rest of the session.
🐛 Fixed the snap-to-grid drop preview disappearing on frames where the pointer sat exactly on a grid point, and fixed a crash when dragging an empty group.
🐛 Fixed the notes sidebar rendering completely empty in dark mode — notes now appear in the list and searching them works.
🐛 Fixed the app failing to start after an automated code-cleanup pass removed imports that were still in use.
🐛 Fixed a search box that accepted your text but silently filtered nothing, caused by its state being bound to the wrong window.
🐛 Fixed the confirmation prompt after adding an agent never appearing, and simplified that dialog to a single clear action with no ambiguous extra button.

📅 25.09.26 - Version 1.0.96
🆕 Background tool work now reports durable progress in the Health Dashboard and chat status, so long-running actions no longer look stalled.
🆕 Prompt management is now centralized in a two-pane Prompts workspace with editable AI polish suggestions, clearer labels, and helpful guidance.
🆕 Prompt creation gains draft generation and a more guided setup flow, making it easier to turn a rough idea into a reusable prompt.
🆕 Authenticated sessions renew access automatically before expiry, reducing interruptions during long chats and background work.
🆕 The About window now includes a responsive update check that uses the existing application update flow, alongside the community and support actions.
🔄 The main window is less crowded: Discord and Bug Tracker actions now live in About, where they can be used without competing with the primary workspace controls.
🔄 Calendar views now expand correctly after switching tabs, and the calendar remains useful offline by showing cached events when a connection or login is unavailable.
🔄 Calendar setup cards use full-color icons, clearer spacing, and more reliable rendering across the app's visual themes.
🔄 Theme preferences are applied more consistently across the interface, including model rows, chat and memory icons, window sizing, and high-DPI displays.
🔄 Model Manager rows now have clearer headings, better contrast in light mode, improved status indicators, and more consistent spacing and alignment.
🔄 Memory capture is more dependable across malformed, empty, research, and multi-fact turns; important context is retained while unsupported or duplicate material is filtered out.
🔄 Memory recall and consolidation are more stable, with stronger intent ranking, better profile handling, clearer admission decisions, and safer cleanup of incomplete records.
🔄 Web research handles blocked pages, slow providers, redirects, and unavailable search services more gracefully, while preserving useful evidence when a lane fails.
🔄 Research answers keep stronger provenance and citation consistency, including evidence-backed captures and clearer recovery when a response is incomplete.
🔄 Chat recovery is more reliable: stale answers, repeated tool attempts, missing final content, and reviewer timing issues no longer end turns prematurely or duplicate work.
🔄 Tool execution now distinguishes provider and network failures from ordinary tool errors, and retryable file operations can recover without forcing a restart.
🛡️ Long-running chat, research, and tool paths have additional safeguards against silent wedges, runaway retries, and misleading success or failure messages.
🔄 Interface polish includes consistent button shapes, clearer icon alignment, improved divider and scrollbar behavior, and more reliable focus handling.
🐛 Fixed several memory, routing, citation, reviewer, and research edge cases that could lose context, select the wrong route, or report an answer as complete too early.
🐛 Fixed background-job, health-card, session-status, and progress reporting issues so the interface communicates what is happening more honestly.
🐛 Fixed MCP status and spacing issues, vision-picker assignment problems, and save flows that previously required unnecessary restarts.
🐛 Fixed theme and layout regressions affecting calendar visibility, row contrast, high-DPI placement, and color-emoji rendering.

📅 21.09.26 - Version 1.0.95
🆕 Agent token budgets now have a dedicated wizard — set daily caps per agent from the health dashboard and manage them through a guided mini-wizard.
🆕 Chat sidebar can auto-close after sending — the advanced settings toggle keeps the workspace tidy without manual cleanup.
🆕 Close buttons on MCP server rows and memory entries let you dismiss items directly instead of opening extra dialogs.
🔄 Memory capture is more resilient — extraction now handles malformed output, empty yields, and research-turn edge cases without losing facts or storing noise.
🔄 Memory consolidation is more robust — profiles with missing metadata no longer freeze entity merging, and quarantine heuristics keep the store healthy.
🔄 Session limits are clearer — chat sidebar and agent tabs now respect tier-aware caps consistently instead of capping arbitrarily low.
🔄 Status-line wording is cleaner — the agent trace now reads like plain language ("On it", "Library dive", "Memory banks") instead of internal jargon.
🔄 Setting toggles and pill buttons now follow your shape preference everywhere — switches morph between round and square across all settings panels, MCP grids, and dialog buttons.
🔄 Window chrome is more polished — vertical dividers are thinner and invisible until grabbed, scrollbars match the theme, and the main window now preserves its geometry correctly on close.
🔄 Windows titlebar tint is reliable — the caption color now applies correctly on the main window instead of only on dialogs.
🐛 Fixed memory gate over-rejection — dialog-shaped questions no longer block research queries, and concurrent memory probes no longer cross-contaminate under test parallelism.
🐛 Fixed stop-button freeze — themed chat stop buttons no longer lock up after a few ticks and lose hover highlighting.
🐛 Fixed advanced-tab and About-window glitches — card order persists after reopening, and vendor buttons now follow the pill/rect shape toggle correctly.
🐛 Fixed chat status-line duplication — "Thinking: Thinking..." no longer repeats on every progress tick.
🐛 Fixed URL-detection gaps — bare domains with uncommon TLDs now promote to web search instead of falling through to generic routing.
🐛 Fixed focus-rectangle artifacts — the dotted Windows focus ring is now suppressed on all themed buttons, not just the focused state.
🐛 Fixed chat sidebar and memory tab scrollbars — unused horizontal scrollbars are removed and replaced with themed versions.

📅 18.09.26 - Version 1.0.94
🆕 Tool execution progress now visible in chat — a cleaner progress indicator tracks active tools so you can see when the assistant is working.
🆕 Health dashboard and advanced settings now share a responsive card grid — layout adapts cleanly across window sizes with consistent card sizing and centered content.
🆕 Close and save buttons simplified across the main window and dialogs — cleaner chrome with fewer redundant controls.
🔄 Memory extraction is more reliable — robustness improvements handle edge cases in subject recognition, completeness checks, and empty-yield recovery so stored facts are captured more consistently.
🔄 Chat stability improved — a sweep of module boundary issues and undefined references in the chat and memory paths reduces unexpected behavior during long sessions.
🔄 Research citations are accurate — content fetched during the same turn is no longer misattributed, so source lists reflect what was actually retrieved.
🔄 Session handling hardened — provider session-revocation paths now fail fast consistently, preventing wasted retries on expired credentials.
🔄 Layout polish — preview and full-width builders center reliably, and the advanced tab no longer janks on resize.
🐛 Fixed responsive grid jank on the health dashboard and advanced tab — layout stays centered and cards resize cleanly without overlap or drift.
🐛 Fixed memory extraction edge cases — multi-word subjects, enumeration patterns, and zero-yield turns no longer cause incomplete or duplicated memory entries.
🐛 Fixed research provenance drift — same-turn fetched content is no longer silently replaced by stale envelope excerpts, keeping citations honest.
🐛 Fixed follow-up failure chain — phantom provider errors and hard-stop endings no longer kill satisfiable turns.

📅 14.09.26 - Version 1.0.93
🆕 Memory system now understands life domains — research, intent, and temporal context boost recall so stored facts surface when they are actually relevant.
🆕 Input history recall lets you cycle through previous messages instantly, and zero-yield memory recovery prevents lost facts when extraction returns nothing new.
🆕 Automatic token refresh keeps authenticated sessions alive — access tokens renew in the background before expiry so work is never interrupted mid-task.
🆕 Theme system relabelled with real-life concept names and richer multi-accent palettes — dark chrome now bakes accent richness in at generate time for a more polished look.
🔄 Panel chrome unified across the app — theme-accent tint now covers every chrome role, split sashes are flattened, and window widths snap cleanly to fitted columns on resize.
🔄 Trace view polished — bottom status lines wrap into multiple rows, dead space removed, and agent trace layout enforces consistent spacing between content and scrollbar.
🔄 Chat fallback wording is honest and chat-scoped — empty answers and clarification delivery now show clear status messages instead of generic placeholders.
🔄 Reviewer retry is budget-aware — when the turn budget cannot fit a quality review, the engine skips it instead of forcing a late retry that cannot finish.
🔄 Retry-waste trace counters make slow turns debuggable — wasted iterations are visible in the trace so you can see where the engine gave up on a dead path.
🔄 Web research is more reliable — layered deadlines and chain observability prevent silent wedges, and the learned-patterns store survives busy files without data loss.
🔄 Prompt-prefix caching wired for fan-out and retry rounds — repeated LLM calls reuse cached prefixes so retries are faster and cheaper.
🔄 Citation and evidence handling hardened — truncated RAG evidence no longer triggers false-FAIL verdicts, and citation references use a single source of truth for consistency.
🐛 Fixed web_search silent wedge — layered deadlines and chain observability prevent the search lane from hanging silently when a provider is slow or rate-limited.
🐛 Fixed learned-patterns store corruption on busy files — the quarantine mechanism now survives WinError 32 sharing violations without losing learned routing data.
🐛 Fixed OAuth secret leakage in logs — MCP config log dumps now redact sensitive paths and credentials before anything reaches disk.
🐛 Fixed web-research loop on blocked pages — pages stuck in redirect loops or bot protection are remembered and skipped on retry.
🐛 Fixed zero-gain dynamic-chain iterations — the planner no longer counts the same iteration twice, preventing phantom progress in multi-step research.
🐛 Fixed clarification-turn delivery — when the LLM returns an empty response during a clarification question, the pending question is delivered instead of ending the turn.
🐛 Fixed reviewer false-FAIL on truncated evidence — the quality reviewer now handles partial RAG evidence gracefully instead of rejecting valid answers.
🐛 Fixed malformed pseudo-XML stripping — synthesis retries tolerate strip-to-empty edge cases without corrupting the prompt envelope.
🐛 Fixed planner argument carriage — planned tool arguments now reach the executed call instead of being dropped on the native tool path.
🐛 Fixed memory extraction collisions — BUG_601 SSOT pass verifies enablement reader, floor aliases, ineligible kinds, and memory-db-path as a single source of truth.
🐛 Fixed model-fallback routing — the memory readback judge is now correctly mapped to the quick role, and orphan task keys produce a warning instead of failing silently.
📝 Extensive audit documentation added — session closeout notes cover the Einhell under-extraction arc, BUG_436 open-task audit, web-research reliability sweeps, theming overhaul, and prompt-cost caching arc.
📝 Zero-tolerance baseline completed — all tool execution sites converted to strict fail-open behavior with audit documentation and changelog coverage.
🧪 Regression coverage expanded — SSOT behaviour tests, pattern-audit gates, web-research reliability pins, and memory extraction quality tests guard against future regressions.


📅 11.09.26 - Version 1.0.92
🆕 Slash command to list available MCP tools with usage hints — discover what the assistant can call without leaving chat.
🔄 Research answer quality improved — fetched URL sources outrank pasted text evidence, table rows promote to citable claims, and explorer findings feed into evidence evaluation.
🔄 Research trace enriched — domain-scan completion appears in the stats footer, research-status line shows the active lane, recovered citations are preserved, and DNS lookup results are bounded.
🔄 Live-suite hardening — thread-scoped memory prevents cross-thread contamination, retry ceilings stop runaway tool loops, prose search patterns are safer, and 429 retries respect provider limits.
🔄 Reviewer cost control — per-turn reviewer cost flag skips cheap review passes when the model is unlikely to add value, keeping deep-research turns faster.
🔄 Background job tracking — long-running research runs show as detached background jobs with per-event governance retention so the trace reflects what actually ran.
🔄 Memory distillation — failure-lesson writes are approval-gated so only confirmed lessons are stored, and identity facts stay consistent across sessions.
🆕 Local output cap for agents — daily token budgets now have explicit UI control with honest refusal messages instead of silent truncation.
🆕 Graceful search degradation — when a search provider is rate-limited or down, the assistant degrades to alternative lanes instead of surfacing raw timeout errors.
🐛 Fixed provided-URL verdict chain — deep links are probed before falling back to search, so linked content is fetched reliably.
🐛 Fixed cross-thread memory bleed — thread-scoped memory and RAG queries no longer leak state between concurrent research threads.
🐛 Fixed sidebar chat orphans — removed chats no longer leave stale entries in the sidebar, and memory extraction silence is restored on busy turns.
🐛 Fixed synthesis telemetry leak — internal timing spans no longer surface in user-facing traces.
🐛 Fixed approval-resume crashes — resuming from an approval block no longer raises a key error, and the welcome hint renders correctly on first run.
🐛 Fixed auto-proactive briefing — the briefing no longer fires automatically on chat open when it would interrupt the user.
🐛 Fixed bulk Gmail archive acknowledgement — background archive operations report progress instead of appearing to stall.
🐛 Fixed claim-warning hedge framing — warning text no longer includes agent-style hedging language that confused the message.
🧪 Live-suite regression coverage expanded — classifier tags, answer-contract invariants, approval-queue gaps, menu refresh, and slash-command coverage are all guarded by automated live tests.
📝 Website copy refreshed — landing and support pages now reflect the workspace-first, memory-centric product positioning.
📅 07.09.26 - Version 1.0.91
🆕 13 selectable themes with a dedicated picker — switch between curated palettes or light/dark mode instantly from the Appearance card.
🆕 Whole-app theme sweep — agent cards, calendar, chat, Model Manager, and open windows all repaint consistently on theme change.
🆕 Central color palette replaces 1,145 hardcoded hex values — light-mode surfaces polished for softer readability.
🆕 Full IT/NL/PL language parity across 27 chat sections, prompts, and tool instructions.
🆕 Natural-wording coverage expanded to 7 languages (EN/DE/FR/ES/IT/NL/PL) for web research queries.
🆕 Agent cards upgraded — whole-card context menu, resizable via the SE grip, per-agent color picker, and help text with connection port.
🆕 Model Manager remembers your layout — sort order, column widths, and collapsed groups persist across reopens.
🆕 Chat and notes sidebars are drag-resizable with a shared gutter; widths persist across restarts; notes sidebar gains full-text search.
🆕 Agent "Max reply length" (n_predict) now enforced as the local output cap.
🆕 Background JWT token refresh prevents session interruption — access tokens renew automatically before expiry.
🆕 Agent process trace now uses a responsive flow layout for clearer step visualization.
🆕 Spend gate refusals surface in the footer as "Spend: n calls withheld" for transparent budget tracking.
🔄 Documentation links cleaned up — public documentation URLs no longer carry affiliate referral parameters.
🐛 Fixed theme-toggle crashes and color artifacts on calendar, chat, and open windows after switching between light and dark mode.
🐛 Fixed markdown inline parser stalling on unclosed special characters.
🐛 Fixed memory tag corruption and missing forward tags in chat sessions.
🐛 Fixed Model Manager row colors and contrast in dark and light modes.
🐛 Fixed tooltip colors, toolbar spacing, and context-menu wording across workspace and browser modes.
🐛 Fixed reviewer PASS-with-limitation losing claim citations, routing decisions, and synthesis grounding thresholds.
🐛 Fixed anaphora false positives and tool-name echo queries in multi-language tool routing.
🛡️ UI hardening — saturated blues removed from menus, selections, and buttons for a calmer visual experience.
🚀 Second-wave UI hot-path audit improves responsiveness across views and utilities.

📅 04.09.26 - Version 1.0.90
🆕 Agent Advanced tab redesigned — per-role model overrides, preset selection, and an embedded agent-scoped Model Manager pane replace the legacy role-bypass controls with a unified two-column layout.
🆕 Agent cards upgraded — whole-card context menu, resizable via the SE grip, per-agent color picker, help text with connection port, and a hybrid rich-container layout that always shows the full card but can collapse to a container on demand.
🆕 Model Manager view remembers your layout — sort order, column widths, and collapsed groups persist across window reopens.
🆕 Embedded mode now uses the full window for global model operations.
🆕 Supervised subagent runtime for multi-explorer batch processing — batches run under bounded supervision with contract-checked invocation for safer concurrent research.
🔄 Token refresh logic prevents session interruption — access tokens refresh automatically in the background before expiry so authenticated work is never cut off mid-task.
🔄 Agentic-audit Phase 3+4 features — registry-driven connector dispatch with per-family breakers, spend/breaker alerts, reviewer timing, run manifests, and warmup controls.
🔄 Multi-angle coverage proof now visible at the answer boundary, with cross-turn LRU feeding the duplicate guards to prevent repeated research.
🔄 Reviewer verdict now supports judge-independence decisions and degraded-review marking at the verdict choke point.
🔄 Grounding precision telemetry for evidence floor enforcement — tracks how well cited claims are anchored to source material.
🔄 Agent card body now fills with the picked color and the border auto-adapts.
🔄 Agent card default sentinel resolves to the primary model ID.
🔄 Synthesis parser no longer blanks prose around suppressed tool markup.
🔄 Internal-jargon tool errors sanitized on non-hard paths, with a consistent sanitizer for hard-failure tool errors at the user seam.
🔄 Tool-limit exhaustion now degrades gracefully instead of hard-failing to end the turn.
🔄 Hard-failure guard sites audited — graceful siblings now clear dispatch state to prevent silent recursion.
🔄 Domain-scan research — deterministic root and robots.txt probe closes the classification gap for company/product research; stronger-model runs refine the phrasing-gated gap.
🔄 Memory tool results are now citable as evidence in answer synthesis.
🔄 Document selection reads the durable stats surface when tool results are cleared mid-turn.
🔄 Model preview background constrained to a centered card width.
🐛 Agent card text no longer buried under the body — stray layer ordering and absolute stacking fixed.
🐛 Agent card clipped into the viewport with diagnostics for text visibility.
🐛 Group-press error on boundless groups fixed (logger typo + uninitialized index).
🐛 Orphaned-variable sweep — 9 latent errors in chat controllers resolved.
🐛 Live analysis results error resolved (harness was undefined after the Q3 refactor).
🐛 Advanced tab layout — preset section above sampling, model section full-width below.
🐛 Linux-safe card color picker with palette fallback.
📅 01.09.26 - Version 1.0.89
🆕 Deep web research now runs two parallel lanes — a broad web-search lane and a dedicated site-crawl lane that systematically maps the sites it finds (site structure file → sitemap → key subpages). Company and product research therefore gathers structured on-site data instead of relying on whatever links the assistant happens to fetch.
🆕 Site-crawl research now always engages on deep research requests — researching a company or product (size, products, revenues, salary) reliably triggers the full crawl protocol, even when the assistant starts searching on its own. Previously the crawl could be silently skipped when the assistant improvised its own searches.
🔄 The research engine is now modular — specialized research lanes can be added as pluggable parallel workers, so new research strategies slot in without touching the core pipeline.
🔄 Parallel research lanes run on separate tracks — each lane researches independently and its findings are combined into a single answer, so running several research angles at once never loses or duplicates results.
🆕 Recent/price questions (latest news, prices, quotes, stock) now automatically engage the dedicated news-research lane — freshness-focused research alongside the regular web search, without the heavier site-crawl pass.
🔄 Source lists only include pages that actually loaded — if a website blocks the assistant (bot protection, payment-walled) or returns no readable content, it is no longer cited as a source, so the listed references genuinely back the answer.
🆕 Final answers appear immediately — the quality review now runs behind the scenes instead of delaying an already-complete answer, removing the long pause after the response is ready.
🔄 Research depth now matched to intent — quick lookups stay quick with a tight cap on rounds and pages, while deep research still does thorough multi-source work but can no longer grind for minutes into blocked pages.
🔄 The app no longer re-queries a search provider that is down or rate-limited — and when every provider is unavailable it stops reformulating the same query against an empty pool.
🐛 Failing research no longer loops forever — it finishes gracefully with what it found instead of re-dispatching the same crawl.
🔄 The activity view groups web research into one step (N rounds · M actions) instead of flooding the trace with every page fetched, and the summary now reflects pages actually read.
🐛 Blocked bot-protection pages are no longer counted as successful reads — empty challenge pages are marked blocked without wasting retries, so answers are not penalized for sites that refuse access.
🔄 Turn-scoped caching — repeated identical checks within one research turn no longer re-run, making multi-step research slightly faster.
🐛 Company research no longer spawns an extra news crawl when not asked — the news lane only runs for freshness questions.
🐛 Duplicate research work eliminated — a page already assigned to one lane is not re-fetched by the other, and progress counts are not double-reported.
🔄 Document search is now called Library — the name is consistent across the Manager, chat tools, and help text.
🔄 Memories and Library documents now stay with the correct agent — shared documents are visible again, workspace documents keep their owner, and memory search is scoped to the active agent.
🐛 Reading back saved memories no longer shows data from the wrong profile.
🐛 Daily greeting no longer asks for clarification — the morning briefing appears again as before.
🐛 Numbered answers no longer truncated mid-list — long structured lists render intact and follow-up answers keep their formatting.
🐛 Web research on a company now correctly triggers the full site-mapping pass instead of staying shallow.
🐛 Edge-case crashes in the request pipeline fixed — the assistant stays responsive instead of erroring when internal state is incomplete.
🔄 File editing now fills in missing content from your instruction when the draft directive is clear — a create-file request no longer fails for an empty body.
🔄 Account connection handling hardened — token refresh no longer blocks on shutdown, the account list no longer shows green Active for an expired session, and sign-in quietly refreshes instead of forcing the browser.
🔄 Window dividers keep a usable minimum size — dragging the model-manager and chat splits can no longer collapse a pane to an unusable sliver.
🔄 Memory consolidation for long histories now processes in batches — large sets of stored facts no longer fail to save.
📅 28.08.26 - Version 1.0.88
🆕 The assistant now knows its own identity — brand name and personality are injected into every conversation, so the assistant introduces itself correctly instead of giving generic answers.
🆕 RAG and memory tools only appear when relevant — the model no longer sees file-search or memory-search options when there are no indexed documents or stored memories, keeping responses focused.
🆕 Precise entity resolution from stored documents — the agent now detects relevant entities from your stored memories and documents during conversation, improving factual accuracy and reducing hallucination.
🆕 Smarter request routing — simple requests like greetings or quick questions now skip the full planning pipeline and go straight to an answer, making everyday interactions faster.
🆕 Extended research budget — the default research time limit is raised further with doubled analysis capacity, giving deep research and code-analysis tasks even more room on local and slow providers.
🆕 File editing now supports string replacement — when editing files, you can specify an exact string to find and replace, giving more precise control alongside the existing full-file and line-range modes.
🆕 OpenRouter free-tier integration — landing page now features `openrouter/free` as the easiest way to use Sorana with a cloud backend at zero cost, with hero pill, banner, FAQ how-to, and model preview row.
🔄 Session context budget and web-fetch caps raised — memory handling is more efficient, web pages render more completely before summarization.
🔄 Memory retention hardened — expired memories are properly cleaned up with a hard-delete tier, orphaned profiles are swept automatically, and personally sensitive data retention is reduced.
🔄 Memory readback fixed — reading back saved memories no longer surfaces the wrong profile data or user information.
🔄 Deterministic tool matching — the router now resolves tool calls more reliably instead of letting the LLM's ambiguity judge override correct matches.
🔄 Lifecycle trace accuracy — each step in the conversation trace is now correctly labeled with its own message instead of inheriting labels from previous turns.
🔄 /help command accuracy — web, codebase, and Gmail help rows now reflect the actual production tool set, and all 43 advertised commands have regression tests.
🔄 User messages used as reviewer evidence — the assistant now considers the user's own message when evaluating answer quality, and memory agents handle all edge cases gracefully.
🔄 Abbreviation-aware sentence splitting — text extraction and compaction now correctly handle abbreviated words (e.g. "e.g.", "i.e.") when splitting sentences.
🔄 Inline citation formatting — superscript citation markers no longer break words in the middle when placing dot-separated reference numbers.
🐛 Progress percentage display crash fixed — the progress indicator no longer crashes when encountering format strings it can't parse.
🐛 Editing empty files no longer degrades — previously, editing a file with no content would silently convert the operation into a full write instead of failing clearly.
🐛 Vision button lights up correctly — the vision indicator now activates using evidence from sibling backend probes, so it no longer stays gray when the model is actually vision-capable.
🐛 Cross-thread answer contamination fixed — a research question no longer displays an answer from a different conversation.
🐛 Synthesis reviewer overfail fixed — the quality reviewer no longer falsely rejects valid answers; the Health Dashboard fallback chain display is also corrected.
🐛 Web-research requests no longer degrade to file-reading loops — the planner correctly identifies web-search intent and routes it properly.
🐛 Reasoning-channel answer recovery — answers returned through the reasoning channel (instead of the main content channel) are now properly recovered instead of being silently lost.
🐛 Answer-marker detection improved — short affirmative responses ("yes", "ok") are no longer misclassified as non-answers.
🐛 Stop-word query capture fixed — short or common-word queries no longer get lost during the routing phase.
📅 24.08.26 - Version 1.0.87
🆕 New optional model role: Reviewer — right-click any model in the Model Manager and choose "Assign to Reviewer" to give answer quality checks their own independent second opinion on a different model, while everything else keeps running exactly as before.
🆕 The Model Manager shows every role a model holds — a model serving as both Primary and Reviewer now reads "Primary + Reviewer" in the status column instead of hiding the extra role; newly assigned roles appear immediately.
🔄 Role-pinned sorting covers the new role and every combination — Primary stays pinned 1st, Quick 2nd, Embed 3rd, Vision 4th, Reviewer 5th, even when one model holds several roles at once; a combined assignment always sorts by its highest role.
🔄 Your agent learns from declined actions — when you say No to a proposed action, the assistant remembers the pattern and gradually adapts future suggestions to your preferences instead of repeating them.
🧪 Regression coverage added for reviewer-role assignment and routing, multi-role status display, rejection recording, and preference learning from declined approvals.
🐛 Agents keep their place after a workspace reload — re-scanning a workspace without saving its layout no longer drops agents onto the top-left corner or stacks them over other groups; each agent returns to its last saved spot or settles cleanly beside the groups already on the canvas.
🧪 Capability test results are now visible at a glance — a model confirmed by a capability probe shows a "✓ probe-confirmed" mark in its Thinking effort menu instead of looking identical to an untested guess, and freshly probed capabilities appear in the Model Manager right away without a manual refresh.
🔄 A tidier Model Manager right-click menu — the rarely used per-backend rate-limit controls moved into a new "Advanced" submenu so everyday actions stay front and center; everything works exactly as before.
🚀 Snappier multi-tool turns — batches of purely local file/memory/codebase operations now execute in wider parallel waves, while network-dependent tools keep their careful pace automatically.
🔒 Log privacy hardening with zero setup — detailed provider request/response dumps are now strictly opt-in for debugging, and even when enabled, credential patterns inside payloads are masked before anything reaches disk.
🛟 Model failover you control — assign a Backup model per role and one global Spare in the Model Manager; when a provider fails mid-chat, Sorana hops to healthy alternatives automatically (never the same dead provider twice), benches free tiers that hit daily quota until their reset, shows every chain plus active pauses on the Health Dashboard, and badges assigned backups/spares right on the model row — pinned to the top of your list.
🐛 Cross-thread answer contamination fixed — a research question no longer displays an answer from a different conversation.
🐛 Web-research requests no longer degrade to read_file loops — the planner correctly identifies web-search intent and routes it properly instead of deriving spurious filenames from planning prose.
🐛 BUG_439 follow-ups resolved — §H argument synthesis, loop-END status, and embedding probe flap fixed.
🐛 Synthesis reviewer overfail fixed — calibrated PASS/FAIL contract prevents false rejections of valid answers; Health Dashboard fallback chain display corrected.
🔒 Security hardening applied — memory tenant isolation, MCP HTTP request hardening, DPAPI secrets protection, checkpoint sanitizer, and persistence source audit completed.
🛡️ Web content fetching hardened against redirect-based spoofing — DNS pinning ensures fetched pages come from the domain you asked for, closing a gap where a redirect could swap in an unexpected host.
🔄 Memory data lifecycle managed automatically — observations, preferences, and profile data each keep appropriate retention durations, and personally sensitive memories expire earlier than the rest.
🔄 Completion-gate LLM consultation — when the agent reaches a judgment call (partial answer, qualified answer, or explain-why-it-can't), it now asks the LLM whether a better answer is within reach before giving up, so borderline cases get a second chance instead of a hard stop.
🔄 Structured router decisions on managed backends — when the local model supports structured output, the routing decision is requested under a hard decode constraint instead of relying on regex heuristics, making intent classification more reliable.
🔄 Time-aware turn gates — the engine now tracks wall-clock time and synthesizes answers before the timeout deadline instead of starting a new research round too late to finish.
🔄 Extended research budget — the default turn budget is raised to 15 minutes with doubled analysis extension, giving deep research and code-analysis turns enough room to complete on local and slow providers.
🔄 Cleaner source footers — web sources with zero relevance to the query are filtered out of the source list, so the answer only shows sources that actually contributed.
🔄 Turn-pinned primary model — mid-turn model switches can no longer mix outputs from different models within one research answer; the primary model is locked for the duration of a turn.
🐛 Graph timeout now delivers the best answer — when a research turn exceeds its time budget, the best answer found so far is returned instead of being silently discarded.
🐛 Quality-gate internals stripped from answers — reviewer reasoning and internal chain-of-thought markers no longer leak into the user-facing answer text.
🐛 Tool-parse recovery — malformed or incomplete tool calls are now gracefully recovered with actionable hints instead of ending the turn with an empty response.
🐛 Ambiguity judge reasoning fixed — the ambiguity detector no longer starves on short reasoning bursts, so ambiguous queries are properly classified instead of defaulting to the wrong intent.
🧪 /help command catalog verified — all 43 advertised commands now have live regression tests ensuring they work as documented.
📅 20.08.26 - Version 1.0.86
🆕 The chat status bar is simpler — document/RAG status text is removed; the vision indicator is now a clean inline footnote, and per-request usage is shown under each answer instead.
🆕 Vision capture is consistent across platforms — the chat status-bar button now uses a platform-appropriate icon (camera emoji on Windows, ◉ on Linux), shows a single animated progress line while capturing or processing, and is rendered as a proper button instead of a label.
🆕 Stop long-running requests with one click — a new Stop button halts a request and keeps the chat responsive so a new message can be sent right away.
🆕 Lemonade token statistics live on the Health Dashboard — a new "Lemonade Token Stats" card appears when Lemonade is the active backend, and the "Circuit Breakers" and "Sub-Agent Scheduler" cards are merged into a single "AI Engine" card.
🆕 Automatic token refresh keeps sessions alive — access tokens refresh automatically in the background before expiry, so authenticated work is no longer cut off mid-task.
🆕 Document tasks are recognized correctly — filenames like ".pdf" or ".docx" are treated as documents instead of code signals, and requests that point at RAG or memories are no longer hijacked into codebase research.
🔄 Memory extraction is more precise — when a message contains several facts, each one is now preserved instead of only part of the message, and duplicate memories are avoided; memory timestamps are handled reliably so saved memories stay accurate and in order.
🔄 Memory storage is scoped correctly — every memory write now targets the active agent's scope instead of a shared global store, so agents no longer see or overwrite each other's memories.
🔄 Memory-store commands stay on the right track — direct store commands no longer trigger keyword cascades, web_search, or research-verb extraction; they are routed straight to memory storage.
🔄 Model Manager remembers collapsed groups — which provider groups you collapsed stays that way across window reopens, and sorting a column no longer resets them; models assigned to a role (Primary, Quick, Embed, Vision) stay pinned to the top of the list in that order.
🔄 The context menu's Thinking effort options now only show what the active model actually supports, and positive capability-probe results are reflected immediately in the Model Manager row and its context menu.
🔄 Embedding dispatch is batched — intent semantic precompute and cloud embedding calls are now sent as a single array POST instead of hundreds of sequential requests, so the first chat and first memory search are fast again.
🔄 Research answers are delivered complete — a complete answer produced while working with tools is no longer discarded in favor of a shorter continuation; parallel-synthesis variants now seed from the stashed best-answer candidate.
🔄 Web research keeps going when a page refuses to load — pages stuck in redirect loops or blocked by anti-bot protection are remembered so they are not fetched again, and the next source is tried instead.
🔄 Autonomy control plane is canonical — legacy retry and budget counters are consolidated behind a single action ledger, and control-plane contracts are now the single source of truth for routing and execution.
🧪 Regression coverage added for vision capture lifecycle, document-task routing, memory scope isolation, memory extraction quality, embedding batch dispatch, capability-probe display, Model Manager collapse persistence, role-pinned sorting, and web-research resilience.
🔄 Session statistics and memory MCP calls follow the active agent — per-session counters and memory routing now respect the current agent's scope instead of mixing global and workspace data.
🔄 Gmail and Calendar actions route deterministically — send, get, and trash operations now read the correct target so the right message or event is always acted on.
🔄 Parallel approval-blocked rounds are recorded correctly — the action ledger now stamps every approval-blocked execution so the trace shows what was actually gated.
🐛 On-device embedding no longer hangs when the service is offline — a fast-fail probe detects the dead backend immediately, and the connection is kept alive for automatic recovery.
🆕 Memory validation is accelerated — agent-creator memory checks now use on-device hardware acceleration when available, and the full validation sweep is documented.
🐛 Cloud embedding overrides no longer loop — a watchdog prevents unbounded retry loops when cloud providers handle single-text embedding requests.

📅 18.08.26 - Version 1.0.85
🆕 FreeRouter models update automatically — the Model Manager now shows every model FreeRouter currently offers, fetched live from its model list; the default model is kiro-auto.
🆕 The agent plans, acts, and self-corrects — for multi-step goals the agent now follows a built-in plan/act/review/correct/retry loop, so complex tasks finish without getting stuck.
🆕 Stuck plans break out automatically — when the planner hits a dead end it re-decomposes the goal and tries a new approach instead of looping or timing out.
🆕 Approval policies are persistent and scoped — approvals can cover multiple dependent actions, survive restarts, and are configurable per action type in settings.
🆕 Sessions survive token expiry — access tokens refresh automatically in the background, so authenticated work is no longer cut off mid-task.
🔄 Final answers are complete — answers cut off by a provider token limit are retried or replaced, so you no longer get partial text.
🔄 Document and web research use the right scope — RAG search stays restricted to the active agent's documents, and web fetches that the server rejects no longer break the answer.
🔄 Multi-tool turns complete cleanly — duplicate-tool guards no longer discard fresh results mid-turn.
🔄 Provider settings are preserved on save — saving configuration can no longer quietly remove a provider block.
🔄 Unconfigured API keys fail cleanly — placeholder keys in config no longer produce confusing "you did not provide an API key" errors from providers.
🧪 Regression coverage added for approval scope, routing integrity, final-answer truncation, RAG document scoping, API-key validation, web-research resilience, memory extraction quality, and first-launch performance.
🐛 Web research no longer ends with an "empty response" error after a successful search — the follow-up page fetches the research planned now actually run.
🔄 Web research keeps going when a page refuses to load — pages stuck in redirect loops or blocked by anti-bot protection are remembered so they are not fetched again, and the next source is tried instead.
🔄 Substantive answers from mid-turn work are delivered — a complete answer produced while working with tools is no longer discarded in favor of a shorter continuation.
🐛 Memory extraction no longer parrots existing knowledge back as new memories — repeated facts are filtered out instead of being saved again, and near-duplicate memories with different wording are now recognized as duplicates.
🐛 German phrase extraction is fixed — phrases like "für X im Y" now capture the full entity instead of dropping part of it.
🔄 The first memory search is fast again — the on-device embedding index is built in one batched pass instead of embedding every memory one by one, and memory deduplication falls back to text matching within a reasonable time if the embedding service is slow.
🔄 The first chat no longer stalls for minutes — the semantic index behind quick intent detection is precomputed in one batched pass instead of embedding hundreds of examples one by one.
🆕 Capability probe results now show up immediately — after "Test capabilities" confirms a model can reason or see images, the Model Manager row and its context menu reflect it right away, instead of looking like the probe never ran.
🆕 A Stop button in the chat window — a request that runs too long can be halted with one click, and the chat stays responsive so a new message can be sent right away.
🆕 The vision indicator is now a proper status-bar button — it matches the other chat buttons, uses a platform-appropriate camera icon, and shows a single clean progress line while capturing or processing an image.
🔄 Live token statistics moved from the chat status bar to the Health Dashboard — a new "Lemonade Token Stats" card appears when Lemonade is the active backend, and the "Circuit Breakers" and "Sub-Agent Scheduler" cards are merged into a single "AI Engine" card.
🔄 The chat status bar is decluttered — the document/RAG status text is removed; per-request usage is shown in the inline stats under each answer instead.
🔄 Model Manager remembers collapsed groups — which provider groups you collapsed stays that way across window reopens, and sorting a column no longer resets them; models assigned to a role (Primary, Quick, Embed, Vision) stay pinned to the top of the list in that order.
🔄 The context menu's Thinking effort options now only show what the active model actually supports.
🔄 App startup no longer stalls when the on-device AI service is offline — the app quickly checks whether the embedding model is ready instead of waiting out a long timeout, and keeps checking in the background so it recovers once the service is back.
🐛 Asking for a document by name no longer starts deep code research — filenames like ".pdf" or ".docx" are recognized as documents instead of code signals, requests that point at the RAG or memories are honored, and code research on a folder without any code stops immediately instead of burning minutes.

📅 15.08.26 - Version 1.0.84
🆕 New free cloud provider — FreeRouter is now available in the Model Manager: a completely free OpenAI-compatible API (no credit card, no quotas) that includes the latest Qwen 3.8 Max model. Great for testing and getting started at zero cost.
🆕 Risky actions ask first — sending email, writing to your calendar, or running external tools now pauses for your explicit approval before executing, and pending approvals survive app restarts.
🆕 Duplicate-safe tool calls — a retried or replayed action can never run twice; every execution carries a durable identity that survives restarts, so interrupted runs recover cleanly instead of double-sending.
🆕 Failed runs clean up after themselves — external actions with an unclear outcome (a timeout where the service may have applied the change) are checked automatically in the background, and approved rollbacks (like deleting a file a failed run created) are executed and logged.
🆕 Background safety workers — reconciliation and compensation checks now run on their own schedules inside the app, no manual trigger needed.
🆕 Browser tools actually work — the browser session tools (get tabs, save/load sessions, update groups, delete sessions) run against the live browser instead of reporting "not implemented".
🆕 Automatic token refresh — access tokens are refreshed 30 seconds before expiry in the background, so authenticated sessions are no longer cut off by an expiring token.
🔄 One control plane for every path — legacy and main chat tool execution now share the same validation, approval, duplicate-protection, journaling and tracing, so no route can bypass the safety rules.
🔄 Recovery is storm-proof — after a failure only one recovery probe is allowed per agent at a time, so a flaky provider can no longer trigger a flood of parallel retries.
🔄 Review is stricter — a confused reviewer response ("I see no upstream output") now triggers a review retry instead of auto-approving the draft; repeated confusion fails the workflow cleanly instead of passing unapproved output as success.
🔄 Saved API keys now actually work — keys entered in the setup wizard or Model Manager are used for requests; environment variables still take priority and placeholder text ("YOUR_KEY_HERE") is never sent as a real credential.
🔄 Provider settings are never silently lost — saving configuration can no longer quietly drop a provider block (FreeRouter, Anthropic); the app fails loudly instead of erasing it.
🔄 Reconciliation results land on the original run — background outcomes (reconciled / compensated / needs manual review) are written back to the archived trace, and old traces are evicted automatically to keep history bounded.
🔄 Chat sessions stay isolated — one chat's state can no longer leak into another chat's turn.
🔄 Document manager consistency — Manage Documents shows the full workspace store again, including system-synced documents after an agent is recreated.
🔄 Long code-research turns keep results compact — codebase search results are compressed consistently, including symbol search.
🔄 Gmail and Calendar expiry checks are unified — an expired token is no longer treated as valid on some paths while others refresh correctly.
🔄 Cold on-premise models are tolerated — embedding models (Lemonade) that take time to load no longer time out in the app.
🔄 Greeting briefings are back — the greeting again triggers the daily briefing.
🔄 RAG searches degrade gracefully when the index is stale or memory extraction fails.
🧪 Regression coverage added for approval gating, duplicate-safe execution, circuit-breaker single-flight, workflow review retries, config-save integrity and the FreeRouter provider.

📅 13.08.26 - Version 1.0.83
🆕 Live thinking streaming — the "Thinking Process:" block now fills in while the model reasons, with a live token counter and elapsed-time indicator, instead of appearing only after the answer completes.
🆕 Streamed thinking is saved with the message, so reopening a conversation from history shows the thinking block exactly as it happened.
🆕 Thinking is now captured correctly for more model providers — DeepSeek, OpenAI, Anthropic, Gemini, Grok and MiniMax reasoning fields are recognized in both streaming and non-streaming responses, including structured reasoning blocks.
🔄 The "show thinking" toggle in the Model Manager is now honored reliably — thinking appears whenever the active model's setting is on, and the check uses the same model the request was actually sent with.
🐛 Mixed document + web requests ("apply to this job and research the company") no longer lose the document evidence or expose internal reasoning in the answer.
🐛 An explicit "research X on the web" request can no longer be hijacked by an older learned preference — it always performs the actual search with the correct query (dotted names like pst.ag are preserved).
🐛 Mixed research no longer ends with an empty answer or a repeated page URL — web results are evaluated before synthesis and remaining evidence steps complete.
🐛 Unrelated proactive context is no longer injected — Calendar events, Gmail messages and recent files were prefetched into every request; context is now limited to what the request actually uses.
🔄 Research answers now show where claims come from — the source footer distinguishes web, file, Gmail and Calendar sources from documents, and company/financial figures carry "verified / reported / estimated / unknown" labels instead of being stated as fact.
🔄 Linux/WSL build setup now remembers your compile choices between sessions.
🧪 Regression coverage added for thinking streaming, the show-thinking toggle, and mixed document/web routing.

📅 12.08.26 — Version 1.0.82
🆕 Model Manager: a fourth model role — Vision — is here. The old blunt "vision model" toggle (which switched vision on without ever testing the model) is replaced by a dedicated **Vision** role you assign per model, exactly like the Primary, Quick and Embed roles. Assignment is capability-gated: it unlocks only after the Test-capabilities check confirms the model can actually see images.
🆕 The Vision buttons (screenshot in chat, upload in the document manager) use the assigned Vision model, and fall back to your primary model only when that model is itself vision-capable.
🆕 Model capability probing now also tests embeddings — the Test-capabilities check includes an embedding probe, so you can verify a model's embedding support before assigning it.
🔄 Assigning the Embed role is now capability-gated too — only models confirmed (by probe or by name) to support embeddings can be assigned, so you can't bind a chat-only model to vector search by accident.
🔄 The Model Manager status column now shows all roles a model holds — for example "Primary + Vision" or all four roles together — each with its own color highlight, so multi-role models are easy to spot at a glance.
🔄 Dual-pane model window — embedding models (Lemonade on-prem) are now activated from a right-click menu ("Assign to Embed") instead of double-click, which previously fought with the collapse/expand gesture, flickered the list and could hide the active model.
🐛 Assigning an on-prem embedding model from the model window no longer fails silently — the Embed role is now actually saved, so the selected embedding model stays active after restart.
🆕 Chat window polish — the agent button now shows the active agent's name (with a tooltip when it is truncated) and sits at the far left of the status bar; the workspace button shows the full folder path on hover; and the Upload button moved into the memories window to free up space.
🐛 Folder scan and database cleanup in the document manager now behave correctly for the built-in agent (respecting the workspace folder; hiding the non-applicable Compact Database action).
🐛 Vision messages in the chat log now render with the same styled, colored prefix as the other prompt types instead of plain smaller text.
🆕 New cloud model provider — Tabitoken is now available as an OpenAI-compatible backend, so you can connect additional cloud models straight from the Model Manager.
🆕 Agent and chat pipeline documentation — the end-to-end architecture, component overview, and design rationale are now documented.
🐛 Switching to an existing chat could leave the assistant with no memory of the conversation even though every message was visible; the full chat history is now always restored into the model context.
🐛 Conversations with missing timestamps could be read back in the wrong order, making the assistant treat older messages as the newest; chat history is now always ordered correctly.
🐛 The Vision control could stay gray and the screenshot-region selector would not open even for vision-capable models; the indicator now lights up correctly, region selection opens reliably, and vision requests are sent to the right model and backend.
🔄 Memory extraction is more precise — when a message contains several facts, each one is now preserved instead of only part of the message, and duplicate memories are avoided; memory timestamps are handled reliably so saved memories stay accurate and in order.
🔄 Language support is more robust — fallback behavior is centralized and language coverage is formally defined, so the interface degrades gracefully when a language is not fully supported.
🔄 Developer tooling — heuristic ownership is now governed by an automated audit and a documented guide, keeping behavior decisions consistent across the codebase.
🧪 Regression coverage added for vision capability detection and the screen-selection lifecycle.

📅 11.08.26 - Version 1.0.81
🆕 Faster, stabler chat windows — reopening the same agent's chat now reuses its live session instead of rebuilding it from scratch on every open: windows open quickly, the conversation context is preserved, and the session is cleanly released when the last chat window closes; a session is never shared between two open windows at the same time.
🆕 Health Dashboard upgrades — the card grid is now responsive to window size, data loads in the background so the window no longer stalls, and the grid rebuilds itself automatically if a load fails; a new system database care area shows the database size with a guided cleanup wizard.
🆕 Linux and WSL display fixes — icons and emoji now render as clean monochrome glyphs instead of empty boxes, UI fonts resolve correctly across all windows, the workspace tab toolbar is restored, and chat control and model capability labels are readable again.
🆕 Multi-monitor and window positioning — window geometry is hardened on Windows and Linux multi-monitor setups, the WSLg window now reliably becomes visible at startup, the splash screen centers correctly (including under WSL), off-screen window positions are corrected, and splash icons fall back to SVG when the regular assets are unavailable.
🆕 Renaming a chat or group is now instant — the dialog opens with the input field already focused and the current name pre-selected, so you can type the new name right away.
🔄 Memory improvements — copy-pasted life summaries (jobs, companies, skills) are saved to memory again, and the app now always shows in the agent trace when memories are being stored, with a careful review pass for ambiguous content.

🔄 Shared configuration across chat windows — chats opened from different entry points now share the same configuration and model manager, so model choices and settings stay consistent across the app.
🔄 Agent setup reliability — errors during agent creation are now reported instead of silently swallowed, and custom Code Explorer budgets are preserved when the agent creator is reopened.
🔄 Built-in agent cleanup — database compaction actions that do not apply to the built-in agent are now hidden in the Health Dashboard.
🐛 Opening a chat window could crash in some configurations; chat windows now open reliably in all cases.
🐛 Reopening a chat could crash on a second open; the reopen path is now stable.
🐛 Prompt assignments saved from the Health Dashboard were silently lost; they are saved correctly now.
🐛 The system tray show/hide of the preview window could target a stale window; it now targets the live one.
🐛 Six rare crashes caused by missing imports across utility modules were fixed.
🐛 Drafting a CV and cover letter from your documents no longer misfires when the pasted job description contains technical wording — the right documents are now always loaded and used.
🐛 A dialog could open as a tiny sliver after an interrupted session; window sizes are now always restored and saved at a usable minimum.

📅 10.08.26 - Version 1.0.80
🆕 Path validation and normalization — symbolic links, trailing slashes, case differences, and short names are resolved consistently; browser-mode detection is fixed in agent utilities and the agent tools dialog; tool arguments are validated before dispatch with clear error status; web tools gained URL-safety hardening.
🆕 Linux and WSL experience — XDG configuration support, WSL model discovery with Windows API keys, idempotent provisioning, Linux download paths and buttons, tesseract and system file manager integration, platform-correct update links, MCP credentials in the correct Linux directory, Vulkan GPU offload helper, and hardened AMD GPU detection.
🆕 OAuth and token resilience — proactive token refresh before expiry, unified expiry buffer across all surfaces, runtime reader delegates to shared helper, treeview expiry aligned with configure dialog, and external-server status re-probe when the MCP config dialog closes, cached email/calendar data no longer appears valid after a live service failure, and token exchange runs over a dedicated secure client.
🆕 Proactive briefing polish — day and section labels are now colored via markdown for clearer visual separation, and the briefing footer shows which context sources were used.
🆕 Plain-language UI — wizard install messages, status bar, health cards, sync/memory dialogs, and auth strings use non-technical labels; context menu exposes "Thinking effort"; Research trace shows "documents reviewed"; Agent Instructions and Message Instructions replace System Prompt and User Prompt.
🆕 Chat and explorer hardening — codebase search uses two-pass source-first ranking, explorer scratchpads and final analysis render in UI, live status mirrors agent trace, quick-model responses are discarded and re-run with primary, redundant-work suppression prevents repeated calls, and malformed tool-call markup in responses is blocked.
🔄 Chat pipeline contracts — research evidence chains, response-quality retry controls, execution trace snapshots, research context deduplication, timing safeguards, and reviewer output bounds are hardened; continuation planner, execution planner, and research synthesizers now wire through the populated state channels.
🔄 Codebase research — Code Explorer runs under a single control plane with consistent routing, safe fallbacks, filename-first search, depth-limited exploration rounds, import-aware file reading, and research scratchpad tracking across web and document explorers.
🆕 Startup and setup polish — the first-run setup screen is more reliable and informative: initialization no longer stalls silently, the choice to skip automatic setup is remembered, each setup stage has its own Skip button with clear progress transitions, and the Model Auto-Setup card now toggles in both directions.
🔄 Agent setup and help polish — the agent creator's Advanced tab now groups the Auto/Passthrough/Verbose toggles with the Code Explorer budget behind a preset dropdown ("Auto prompt chaining"), Code Explorer depth and tool-call budgets are configurable per agent, and /help Codebase Search gained realistic example rows and a workspace-path tip.
🔄 Memory extraction reliability — substantial research turns now run memory extraction as before, and extraction is skipped cleanly when the answer is already covered or the conversation is too large.
🐛 BUG\_270 — Health Dashboard showed no cards on a fresh install; the grid is now built on first launch.
🐛 BUG\_271 — repeated failures on a dead URL caused a recursion error; backtracking now only triggers on genuinely empty responses.
🐛 BUG\_272 — the planner's tool replacement was dropped on the native tool path; it now reaches the executed call.
🐛 BUG\_273 — web fetches returning 404 now provide clear "page not found" guidance and a parent-URL fallback.
🐛 BUG\_274 — duplicate-call protection now blocks only the exact failed call instead of all read-only tools.
🐛 BUG\_275 — web page tools with a missing URL fail cleanly before dispatch.
🐛 BUG\_276 — a corrected URL is no longer replaced by an unrelated PDF lead.
🐛 BUG\_282 — codebase-analysis no-answer loop fixed with planner code-family guard and DOC\_CONTINUITY redirect.
🐛 BUG\_288 — search-read complement guard and CODE\_HINT pairing restored.
🐛 BUG\_289 — internal operations now honor role bindings.
🐛 BUG\_290 — CODE\_HINT regression and Guard 2 gap on hallucinated access refusals fixed.
🐛 BUG\_296 — cancelled codebase plan routing restored to tool\_agent dispatch.
🐛 BUG\_297 — import-following read extension revived in iterative planner with shared normalizer and budget fallback.
🐛 BUG\_298 — codebase\_search falls back to path\_scope when src/ is absent.
🐛 BUG\_299 — code tools remain on answer-gate retry when search evidence exists; failed reads excluded from re-extension.
🐛 BUG\_301 — successful-only loop tracking and scratchpad scope agreement across explorer paths.
🐛 BUG\_302 — Code Explorer runs under a single control plane with deterministic code-only dispatch.
🐛 BUG\_303 — control-plane routing hardening.
🐛 BUG\_306 — post-explorer final synthesis forced and synthesis prompt hardened.
🐛 BUG\_307 — explorer scratchpad and final analysis render in the UI; topic-drift self-contamination fixed.
🐛 BUG\_308 — leaked tool-continuation directives blocked from reaching the UI.
🐛 BUG\_309 — explorer token budgets raised so reasoning cannot starve content.
🐛 BUG\_310 — model request/response logs are now structured and complete, so provider-side debugging no longer fails on unreadable dumps.
🐛 BUG\_311 — explorer payload bounded, reasoning persisted, scratchpad enforced.
🐛 BUG\_312 — depth-scaled explorer round cap and filename-first discovery.
🐛 BUG\_313 — codebase-analysis no-answer loop fixed with covered-target suppression and internal-op budget sweep.
🐛 BUG\_314 — explorer content starvation fixed.
🐛 BUG\_315 — OAuth auth-state regressions fixed.
🐛 BUG\_316 — workspace path wiped by agent-config save fixed.
🐛 BUG\_317 — reviewer gate silent pass and calendar invalid\_scope on refresh fixed.
🐛 BUG\_319 — explorer auto-log scratchpad persists per round.
🐛 BUG\_320 — bounded codebase\_search fallback and session documentation added.
🐛 BUG\_321 — canonical llm\_client key and live memory-staleness query fixed.
🐛 BUG\_322 — code-search pipeline query mangle and 3 search-pipeline defects fixed.
🐛 BUG\_323 — the parent round no longer drops valid scratchpad tool calls during exploration; the tool allowlist stays in sync with the actual tool set.
🐛 BUG\_324 — explorer read content crossing subgraph boundary fixed.
🐛 BUG\_325 — hyphenation-guard follow-up and regex bug-class audit.
🐛 BUG\_327 — parent post-explorer round forced off high-effort thinking fixed.
🐛 BUG\_330 — Code Explorer strategy priority corrected.
🐛 BUG\_331 — synthesis-quality retry rounds forced off hot thinking fixed.
🐛 BUG\_332 — explorer terminal stop now accumulates reads instead of discarding them.
🐛 BUG\_333 — post-explorer planning-marker gate rejected answer-shaped thinking fixed.
🐛 BUG\_334 — post-explorer evidence chain fixed.
🐛 BUG\_335 — the turn-timing breakdown can no longer report a single phase as longer than the whole turn, and raw model log dumps are now bounded.
🐛 BUG\_336 — overlapping file reads in deep exploration no longer lose new lines, pointless re-reads of the same window are prevented, and compaction summaries keep real evidence instead of empty placeholders.
🐛 BUG\_337 — planning state now persists correctly between research turns.
🐛 BUG\_338 — research planning and exploration steps now share state correctly.
🐛 BUG\_339 — execution traces now show complete decision history.
🐛 BUG\_340 — research scratchpad deduplication and compaction summaries fixed.
🐛 BUG\_341 — clarification attempts, tool logging, classification, and file resolution hardened.
🐛 BUG\_342 — the answer reviewer no longer receives garbled evidence blocks, no longer rejects well-grounded answers, and its output cap is respected.
🐛 BUG\_343 — pipeline contracts hardened and audit fixture added.
🐛 BUG\_344 — strict workspace evidence and planner budget policies.
🐛 BUG\_345 — bot-protection pages (captchas and interstitial text) are no longer presented as research evidence, post-research answers are no longer cut off, and memory-extraction status is now observable.
🐛 BUG\_346 — the document-sync dialog now opens attached to the correct window, fixing centering, focus, and ownership.
🐛 BUG\_347 — truncated tool-call markup is no longer shown as a visible answer; malformed tool protocol is cleaned up before display.
🐛 BUG\_349 — generic org-noun entity capture and lost extraction JSON retry fixed.
🐛 BUG\_350 — OAuth token expiry unified across all surfaces with a shared helper and 5-minute buffer.
📅 05.08.26 - Version 1.0.79
🆕 Home folder works as a workspace again on every platform — pointing the workspace tab at your home directory (or any project folder) is now valid; app data directories are guarded so they can never be selected as a workspace and silently merged into the built-in agent.
🆕 Path handling hardened — workspace and database paths are resolved through one normalized helper, so symbolic links, trailing slashes, case differences and short names can no longer bypass the reserved-folder guard; browser-mode detection fixed in agent utils and the agent tools dialog.
🆕 Workspace-guard chain validated — full unit-suite baseline: 8,444 passed / 64 skipped / 10 pre-existing unrelated failures; 25+ new tests added by the chain.
🆕 Memory operations contract — memory saves with empty content are repaired from the conversation, successful saves no longer trigger redundant follow-up searches or duplicate background extraction, result correlation tolerates wording differences, malformed pending tool calls are handled safely, and explicit verification requests ("confirm it", "did you save it") still work; lifecycle tracing for completion and recovery decisions.
🆕 Tool execution contract — tool arguments validated before dispatch with clear error status; shared argument specs, canonical aliases and safe value coercion; unified success/failure/retry helpers for planning and recovery; web tools gained URL-safety hardening (blocks private/internal address targets, validates redirects, tracks canonical URLs).
🆕 Web follow-up correctness — the assistant no longer discards a good answer after an empty tool round, no longer loops into recursion errors on a dead link, correctly forwards the planned tool replacement, stops re-attempting the exact failed call, and no longer substitutes an unrelated PDF or page for the URL you actually provided; binary files are rejected as page evidence.
🐛 BUG\_270 — Health Dashboard showed no cards on a fresh install; the grid is now built on first launch.
🐛 BUG\_271 — repeated failures on a dead URL caused a recursion error; backtracking now only triggers on genuinely empty responses, so good answers are kept and dead-link loops end cleanly.
🐛 BUG\_272 — the planner's tool replacement was dropped on the native tool path; it now reaches the executed call.
🐛 BUG\_273 — web fetches returning 404 now provide clear "page not found" guidance and a parent-URL fallback instead of an empty result.
🐛 BUG\_274 — duplicate-call protection now blocks only the exact failed call instead of all read-only tools.
🐛 BUG\_275 — web page tools with a missing URL fail cleanly before dispatch; a successful fetch is required before search results count as fetched content.
🐛 BUG\_276 — a corrected URL is no longer replaced by an unrelated PDF lead; URL ranking is scoped to the current request and explicit hosts are respected.
🐛 Local model server fixes — legacy configuration no longer overrides the active endpoint (the "'prompt' not found" error is fixed), the context window self-heals when a request is too large, and reasoning budgets are no longer sent to local models that do not support reasoning.
🐛 Model Manager crash — model type detection now handles both internal and external model objects, so opening the window no longer crashes.
🆕 Linux/WSL usability — six gaps fixed: tesseract download and detection paths, the "Open GitHub Releases" link, opening files and folders in the system file manager, the validation interpreter default, and platform-correct update download links; MCP credentials are now stored in the correct Linux data directory; 18 new regression tests.
🆕 WSL model discovery — API keys configured on Windows are now available inside WSL, so cloud provider model discovery no longer fails with authentication errors.
🆕 WSL build reliability — a package conflict that broke provisioning is resolved, and provisioning is now idempotent (completed steps are skipped).
🆕 WSL quick-run launcher — a new launcher menu runs the Linux build directly in Python for fast testing or compiles a release build, mirroring the Windows launcher experience.
🆕 Faster release builds — release builds now use balanced compression, cutting build time from minutes to seconds with significantly smaller binaries.
🆕 GPU acceleration on Linux/WSL — a bundled helper script installs and verifies the Linux Vulkan driver stack so local models can use the GPU; AMD GPU detection hardened.
🆕 Local server health and startup behavior — the server status now reflects the real endpoint state; the managed server only auto-starts when a bound role actually needs it.
🆕 Window position memory on Linux — the main window and dialogs now remember their position (including off-screen settle positions) and open centered on first run.
🔄 Context menu and navigation cleanup — dead commands, unused navigation shims and phantom fallbacks removed; 324 tests green.
🔄 Path and branding audit — model download status is now brand-aware across app variants; telemetry and config fallbacks use the canonical path manager; dead code removed.
🔄 UI dead-code cleanup — unused window-state updater and wrapper methods removed (zero callers verified).
🧪 Test coverage — web URL-safety suite, web follow-up regression suites, workspace guard tests, Linux UI-gap suite, server health/boot-gate suites, window geometry persistence tests.
📝 Website — Linux download button, aligned download links for Windows and Linux, README updated for Linux support, inaccurate extract/install copy removed.
📝 Website — new version pill (v1.0.79) in hero, nav and footer, synced live from the version file; skip-to-main-content link now targets the main content on the landing and support pages.
📅 August 3, 2026 — Version 1.0.78
🆕 Workspace empty-state "create an agent" hint — when a freshly loaded workspace has zero agents, the status message becomes a persistent, clickable, pulsing hint: one click creates the agent (placed at the bottom-left of the visible viewport, pan/zoom-aware) and shows a follow-up toast explaining right-click → Chat; the hint auto-hides once an agent exists. Bugfixes along the way: the hint never showed in one tab mode, a stale-canvas crash guard, dark-theme-safe hint colors, and a follow-up toast that's harder to miss (delayed, long-lasting).
🆕 Agent Process Trace — the merged Agent Briefing node now shows friendly noun+count detail (e.g. "5 calendar events, 3 emails, 2 files") and no longer drops the calendar preload from the merged node; the same friendly reword applies to standalone (unmerged) briefing nodes; removed the dead legacy briefing-merge path.
🆕 Research pipeline isolation — memory / code explorer / web explorer / RAG explorer now run in isolated sub-pipelines with clean entry/exit handoffs and provider-metadata merge (no last-write-wins between them); 17/17 pipeline-audit items complete.
🆕 Routing internals cleanup — routing decisions and mutations are separated, dormant branches activated, with a remaining-edge audit and regression guard.
🆕 Autonomy control-plane — a production completion gate and a continuation-budget gate are wired in, contradiction checks are isolated per tier, repeated low-yield turns surface in the recovery policy, and identical planner leads are deduplicated so they consume no budget.
🆕 Completion tracking — research obligations now advance to "satisfied" / final answer on real research turns; required sources are derived from the user's intent; completion routing is wired through the existing flow.
🆕 Planner split — the large internal planning module was split into focused, behavior-preserving modules, bringing every file under the maintainability size bar.
🆕 Autonomous codebase execution contract — coding tasks now run under a deterministic execution contract with validation enforcement.
🆕 Token reporting — provider-neutral token usage with full-prompt fallback estimates, compact status labels, /help explanation, unified chat footnote styling, user-facing trace grouping (status / decision / tool display names), consistent neutral trace metadata.
🆕 End-to-end latency phase breakdown — Total / LLM / Tools / Continuation / Memory / Background reported per turn.
🆕 Budget defaults verified — 6 budget scenarios measured through the deterministic harness; every tier's observed max equals its default cap (headroom +0), 4 invariants guarded.
🆕 Per-explorer model selection — each research explorer can now use its own model; a unified synthesis retry budget; goal-stack reset unification, plan-revision reason enum, tool-call registration centralization, explorer timeout guards and findings accumulation.
🆕 4 new budget-contract test scenarios (tier starvation / reserved slot / failed-tool alternate family) — harness baseline 23 → 27 scenarios.
🆕 Greeting boundary — greeting handling fixed at the conversation boundary; proactive briefing retry-loop fix.
🔄 Pipeline audit Phase 2/3 — plan statuses, state-boundary enforcement, 5 isolated adapters + 52 adapter unit tests, 17 integration tests for end-to-end state isolation.
🔄 Routing migration closeout — remaining-edge audit completed; baseline-sync cleanup and a harness trace-recording quirk fix.
🔄 Autonomy state writer migration — canonical reducers for semantic writes.
🐛 BUG\_266 — automatic memory tags stopped working; extraction aborted before tag generation — fixed.
🐛 BUG\_267 — /help footer lines rendered oversized; legend words were misdetected — tightened to letter-only labels.
🐛 BUG\_268 — gmail tools were dead in both the preloading briefing and explicit chat, and the filesystem tools allowed the wrong root folder. Four interlocking root causes fixed.
🐛 BUG\_269 — MCP server configuration went missing on some chat paths; compatibility writes are no longer dropped.
🐛 Stale sessions self-heal — stale saved sessions with empty MCP server state now self-heal on the next run; a fresh-session guard prevents spurious rows.
🐛 A stale saved session can no longer re-enable a disabled MCP server (e.g. gmail); only enabled servers are persisted.
🐛 Fetching a page's content only returned the hero section — now extracts the full page.
🐛 P0 emergency override — when all synthesis retries are exhausted, the stashed parallel synthesis result (or thinking) bypasses the empty-response path instead of showing "Empty LLM response"; false positives reduced for short affirmatives (yes/ok).
🐛 Chat sidebar delete no longer auto-creates a new chat; batch remove for multi-select.
🐛 Numbered selection "1" no longer falsely routes to codebase mode; comment-code collision error fixed; new pre-commit lint hook.
🐛 Routing bookkeeping probe made picklable; round-5 explorer-dispatch migration + node-side autonomy recorders.
🐛 OAuth token expiry is now detected proactively for automatic refresh; stale service attributes removed.
🐛 The always-fail synthesis reviewer now terminates cleanly at the end; review keys declared as real state channels.
🐛 Codebase search flakiness root-caused with a reproduction loop; proactive-briefing retry loop fixed.
🧪 17 state-isolation integration tests + 52 adapter unit tests; edge-purity regression guard + reviewed 7-scenario baseline sync; critique-verification guard tests (non-matching-source false-positive, category-scoping, end-to-end satisfied → final answer); compiled-graph probe proving the objective contract reaches the completion gate on real turns.
🧪 Checkpoint migration test suite (30 tests) — input-wins correction, direct heal, agent-config fallback, fresh-thread no-spurious-checkpoint guards, and the masking-guard tests; mutation-checked (guard removal → 3 failures).
🧪 4 budget-contract harness scenarios + baseline 23→27; 8 RAG-bypass unit tests; E2E real-LLM integration test for the "research query → yes" failure chain; planner-level lead-dedup budget tests.
📅 July 29, 2026 — Version 1.0.77
🆕 RAG audit — consolidated chunk configuration, extracted shared retry/budget constants, promoted the RAG execution tool to shared helpers, consolidated name matching into a single class, added a "deep" depth level for exhaustive search queries.
🆕 Tool-Calling audit — explorer sub-pipelines now query the registry for tool sets, async timeout (120s) on MCP execution, sync timeout via thread pool, defensive metadata stripping before schema validation, shared web tool helper, debug logs at all dispatch/credential refresh sites.
🆕 Planning audit — consolidated planner budget constants, per-family planner strategies extracted into separate modules, mid-turn plan revision trigger, proactive lead scanning extracted into a shared module, debug logs for tier selection, planner node skipped when the plan is already ready.
🆕 Memory audit — importance scoring wired into memory context injection, guard against agent-output false memories, consolidated into a single extraction prompt template, extraction made mandatory, blocking contradiction detection removed (now fully non-blocking).
🆕 Synthesis Quality Gates audit — removed a redundant classification call and a duplicate synthesis reviewer, consolidated 3 retry budgets into one shared counter (max 3). Bug caught during code review: unbounded escalation loop (counter never incremented — fixed). 14/14 tests pass.
🆕 MCP tool checkboxes wrapping grid — MCP server tool checkboxes changed from single-row overflow to a max-4-per-row wrapping grid layout.
🆕 Document details dialog migrated to the managed window system — persistent geometry, parent centering, and proper close semantics.
🆕 Document management tab now opens dialogs with the correct parent window.
🆕 Full lint compliance — all windowing lint rules pass with zero violations; comprehensive audit confirmed zero remaining migration candidates.
🔄 Master audit status table — all 5 branch audits tracked in cross-linked session docs with per-branch progress.
🔄 Synthesis quality test rewrite — 3 previously skipped synthesis review tests rewritten to test the in-graph reviewer directly (now 14/14 active).
🔄 Documentation updates — dialog migration doc updated, windowing compliance audit table and docs index updated.
📅 July 28, 2026 — Version 1.0.76
🆕 Calendar dialog freeze fixed — root cause #2 resolved: missing locale-data files required by the date picker; related import exclusion removed.
🆕 Calendar dialog hardening — debug logs across all click-to-dialog lifecycle phases; exception cleanup hardened with graceful fallbacks.
🆕 Two isolated reproductions created: dialog lifecycle probe (8/8 tests) and date picker + locale isolation probe (5/5 tests).
🆕 New pre-commit lint rule — flags dialogs that grab input before they are visible, preventing a regression of the freeze bug. 49 unit tests, 0 violations on the real codebase.
🆕 Calendar event click freeze — input was grabbed on an invisible window, blocking all interaction. Fixed by grabbing input only after the window is shown; audit found and fixed 2 more same-pattern bugs. 14/14 grab-stack tests pass.
🆕 Google API discovery files not bundled — calendar/gmail API calls failed at runtime. Fixed by bundling just the two needed discovery files (saved ~98 MB); a defensive runtime flag automatically switches to the HTTP backend.
🆕 Proactive research suggestions were non-functional since creation — leads were marked as explored before the check. Fixed; URL lead exception now live.
🆕 Web search results were lost between tool rounds when a fetch was blocked; results are now preserved across rounds with a safety cap.
🔄 Compilation hardening — 4 build fixes (Google namespace, test dependency, locale data, date picker import).
📅 July 26, 2026 — Version 1.0.75
🆕 Calendar Tab — full Google Calendar view with 3-day/week/month modes, event CRUD, date pickers, persistent local event cache, and card-based fallback placeholders.
🆕 Documents tab in Manage Agent — embeds the full document manager UI (tree, upload, scan, delete, import/export, sync) filtered to the current agent.
🆕 Proactive briefing — smart context injection with calendar/gmail/recent files, greeting detection in 7 languages, auto-trigger on chat window open, markdown table format.
🆕 Streaming automatic quality gates — responses are quality-checked as they stream, eliminating an extra round-trip.
🆕 Cross-family tool chaining — chains to complementary tool families when the primary is exhausted.
🆕 Quality-aware backtracking — pivots when answer usefulness is low, via an evidence-cache gradient.
🆕 Mid-turn backtracking on empty tool results — retries with a different tool family.
🆕 Semantic lead extraction — scans tool results for conceptual gaps to continue research autonomously.
🆕 Cross-turn goal persistence — remaining multi-goal sub-tasks survive per-turn resets.
🆕 Full i18n (internationalization) — 7 languages (EN, DE, FR, ES, IT, NL, PL) with intent recognition patterns, tool router keywords, self-instruct detector, prompt bundles, and intent catalogs. 166/166 tests passing.
🆕 Codebase-aware research — parallel synthesis + code symbol index.
🆕 New LLM backend providers — with API-key fallback chains.
🆕 Synthesis reviewer — orchestrator-level observational pass for response quality.
🆕 Multi-goal quality gate — router-level gate for multi-goal synthesis routing.
🆕 Tool-results prompt blocks — 4-language tool-result prompt blocks for the chat prompt.
🆕 Proactive gmail/calendar context injection for chat sessions.
🆕 Trace panel improvements — success/fail status indicators, decision labels, tool display names/categories, internal step grouping, total tokens in status bar.
🆕 Chat orchestration — cross-turn state management and tool routing for multi-agent pipelines.
🆕 Continuation planner — empty-response tool routing logic and unsatisfied-goal tracking.
🆕 Codebase Research Workflow — evidence floors and heuristic planning patterns documentation.
🆕 Codebase synthesis gate — prevents prompt artifacts in responses.
🆕 Automatic codebase search and read-file guidance in execution planning to prevent hallucination.
🆕 RAG Explorer — dedicated document exploration with depth-aware planning (conceptual/semantic/structural/comparative), automatic execution planning, dedicated prompts, and a comprehensive test suite.
🆕 Web Explorer — dedicated web research sub-agent with isolated context (no conversation history), confidence-based gating, up to 100 tool calls / 20 rounds, and 64 tests.
🆕 Code Explorer — dedicated codebase analysis sub-agent with retry logic, scratchpad tools, a dedicated analytical system prompt, and a comprehensive test suite.
🆕 Codebase analysis depth — auto-continue mechanism (3 rounds), context window pruning between exploration rounds (41 edge-case tests), enhanced code exploration directives, context prune summaries.
🆕 Bundling improvements — Google libraries and language data now bundled (fixes a startup crash), compression bug fix with defensive HTTP fallback, date picker include, logger positioning fix.
🆕 Calendar tab: redesigned event dialog — full date pickers, aligned date/time field sizes, geometry persistence, styled card-based placeholder when not configured, immediate first-load events (no 60s wait), unified dialog with event-click-freeze fix, responsive description field, dynamic event text truncation in month view.
🆕 Contradiction source URL extraction — extract source URLs from contradiction descriptions for transparent evidence tracking.
🆕 MCP credential sync — real-time OAuth2 auth state sync to prevent credential drift between sessions.
🆕 Settings: thinking telemetry — removed from default config (opt-in only).
🆕 Scratchpad improvements — clear wired through; scratchpad instructions added to the Web Explorer system prompt.
🔄 Decomposed oversized prompt-building and routing functions; router split into specialized modules; chat node decomposed; phase-gate centralization complete; structural→behavioral test migration (25 files); import hoisting in hot paths; tool pipeline consistency fixes; i18n pattern factory collapse.
🔄 Centralized semantic gate module for synthesis decisions.
🔄 Reviewer node — intelligent response quality validation.
🐛 BUG\_251 — continuation planner expansion guards + test isolation fix.
🐛 BUG\_250 — greeting hallucination-continuation from conversation history + briefing grouping not merging.
🐛 BUG\_247 — chat session sidebar delete leaves entries / doesn't remove from sidebar.
🐛 BUG\_246 — infinite recursion loop for simple greetings.
🐛 Document tab — no longer crashes on scan; source path handling fixed.
🐛 Calendar tab — MCP Manager button opens the new server list; missing Close button added; respects per-agent MCP config.
🐛 MCP window freeze on open — fixed; calendar placeholder/config fixes.
🐛 Flashing empty windows at startup — windows are withdrawn immediately after creation.
🐛 Gmail OAuth2 token persistence — 3 compounding bugs fixed (data loss, triple-nested JSON, race condition).
🐛 Calendar event click freeze — managed window now shows before grabbing input.
🐛 Calendar event detail fields empty — fixed field parameters.
🐛 Calendar month view — accepts extra arguments to ignore hallucinated LLM arguments.
🐛 Briefing — context injection order fixed (after MCP filtering); response no longer lost; instructions actually injected; greeting detection uses language patterns instead of hardcoded English.
🐛 7 failing chat tests — i18n verb gate + state key whitelist + structural fixes.
🐛 Language detection signals missing for DE/FR/ES/IT/NL/PL — restored per-language detection.
🐛 Non-RAG tool results not rendered in prompt — missing rendering code restored.
🐛 Self-instruct detector rejects short structured responses — fixed.
🐛 BUG\_256 — calendar fixes — wrong URL paths, cache indexing, dependency exclusion root cause, credential drift sync.
🐛 BUG\_245 — filesystem MCP allowed root stuck on home-dir fallback.
🐛 BUG\_244 — tool workspace path now resolves to project root when empty.
🐛 BUG\_243 — codebase search scoped to the code folder + structure discovery steps + 17 unit tests.
🐛 BUG\_242 — codebase-search branch regression guard for non-codebase flows.
🐛 BUG\_239/240/241 — gmail/calendar tool routing regression + false-positive extraction.
🐛 BUG\_235 — plan continuation edge mutation regression.
🐛 BUG\_234 — max tool calls default alignment (5→8) + codebase content section.
🐛 BUG\_233 — deep codebase research collapse (plan continuation + sync + dedup).
🐛 BUG\_232 — dynamic tool call bump + codebase pattern + multi-goal connector detection + syntax fix.
🐛 BUG\_231 — parallel RAG zero-out.
🐛 BUG\_230 — synthesis-review-retry v2 + response truncation mid-word from the thinking budget.
🐛 BUG\_228 — quality gate skips tool re-emission when the response is empty.
🐛 BUG\_225 — planner-side user-filename bias over search rank + DRY helper.
🐛 BUG\_226 — multi-file imperative in code-exploration hint.
🐛 BUG\_224 — filename-first routing for code analyse/codesearch.
🐛 BUG\_223 — codebase search tool ignored by the LLM and dropped by the validator (3 root causes).
🐛 BUG\_222 — disable-tools three-site guard.
🐛 BUG\_206 — synthesis failure cascade follow-up fixes.
🐛 BUG\_205c — tool-results rendering regression fixed.
🐛 BUG\_205b — parallel tool execution double-wraps tool results.
🐛 BUG\_136 — gmail over-extraction regression + false-positive extraction.
🐛 BUG\_090 — Google deps unavailable in the packaged app — added Google libraries, lazy calendar imports, lazy dependency checks.
🐛 search\_files missing pattern TypeError + argument alias fix.
🐛 Synthesis reviewer FAIL verdict not enforced — now enforced with a graph re-invoke.
🐛 Context re-fetching on every turn — fixed.
🐛 Briefing date accuracy + agent misreading the date — fixed.
🐛 Synthesis reviewer short-circuit — PASS for greeting + proactive briefing responses to prevent false rejection.
🐛 Window grab-stack fixes — manually re-establish parent grab when closing modal dialogs, defensive grab handling in managed windows and wizard chains.
🐛 Test marathon — 20+ test failures resolved to 0.
📅 July 19, 2026 — Version 1.0.74
🆕 /help command overhaul — GFM markdown tables with 3-column examples, Codebase Search health card, Setup Guides block, and System-message markdown routing.
🆕 Calendar MCP server integration — Google Calendar support with OAuth2 credentials, event fetching, and background thread async fix for Windows event loop compatibility.
🆕 Dynamic tool loading by default — tools now discovered at runtime via the MCP tools/list endpoint, reducing initial payload size.
🆕 Codebase-aware research tools — continuation planner codebase strategy with regex tightening and orphan routing.
🆕 Answer-quality feedback loop — LLM scoring + pattern decay for planner intelligence.
🆕 Ambiguity detector — LLM-as-judge with targeted clarification questions.
🆕 Multi-turn research autonomy — typed sub-pipelines with goal/clarification/evidence/trace state splits, dynamic tool loading, and Calendar integration.
🆕 JWT token refresh logic — background thread refreshes 30 seconds before expiry to prevent interrupted sessions.
🆕 Schema versioning for checkpoint migration safety.
🆕 File-integrity guard in pre-commit config — detects silent file deletion in source folders.
🆕 Async loop deadlock guard — raises on event-loop thread calls to prevent deadlocks.
🆕 BUG\_221 Variant-A fix — drop the capability probe task-key hijack.
🐛 BUG\_220 — missing user id argument to memory stats/export.
🐛 BUG\_219 — persist dispatch dedup state + drop wrapper tags.
🐛 BUG\_218 — normalize LLM alias keys + 5 layer-2 literal-echo guard tests.
🐛 BUG\_217 — streaming-disabled default assertion test.
🐛 BUG\_216 — consolidate chat session tools to a single source.
🐛 BUG\_215 — surface the actual tool error on hard failure.
🐛 BUG\_214 — stale response cross-turn leak.
🐛 BUG\_213 — gmail tools + gmail built-in.
🐛 BUG\_212 — planner override.
🐛 BUG\_209 — infinite delete\_messages loop cascade (10 interlocking bugs fixed).
🐛 BUG\_208 — Calendar backport.
🐛 BUG\_207 — test collection errors from mock pollution.
🐛 BUG\_206 — synthesis failure cascade — 4 interacting fixes.
🐛 Single-column GFM tables — table separator fix.
🐛 Module-level logger binding added across 9 source files.
🐛 Missing imports fixed (config manager, cloud backend detection).
🐛 8 collection errors blocking the test suite resolved.
🐛 Test triage session 1 — substates + mock fixes (98→93 failures).
🔄 P0-P3 chat architecture refactoring complete — LLM invocation extraction, tool subgraph extraction, parallel tool delegation, message workflow + chat list manager extraction.
🔄 Tkinter maintainability audit — 12 dialogs migrated to managed window classes with geometry registry for consistent path resolution.
🔄 Performance — 28 inline regexes hoisted + 8 frozensets + 3 import hoists; 848 f-string logger calls converted to lazy formatting; batch metadata queries; pre-compiled regexes in the markdown renderer; reduced redundant UI updates.
🔄 Inline imports hoisted to module top level across 37+ files.
🔄 Circular dependency cluster breaks — rate limiter extracted, branding made pure leaf, path utils extracted, search engine base extracted. Zero cycles remaining.
🔄 Managed window close now flushes sash positions automatically.
🔄 Sash persistence wired to all 10 paned windows (workflow editor, template browser, MCP server list, model manager embedding, memory persona) with vertical orientation support.
🔄 Embedding manager support for the model manager view.
🔄 JSON compat wrappers replacing raw imports across all source files.
📅 July 13, 2026 — Version 1.0.73
🆕 BUG\_200: chat-session message listing routing + no-arg tool extraction fix.
📝 BUG\_199 + BUG\_200 doc update + v2 extractor fix documentation.
📅 July 12, 2026 — Version 1.0.72
🆕 MemorySearch None query guard — prevents 3 cascading errors (embedding crash, lower() on None, len() on None) when the memory search query is not extracted (BUG\_176).
🆕 BM25 index build fix — fuzzy matching now passes the right structure to the indexer.
🔄 Reverted embedding preload auto-reload — restored the original simple preload callback (auto-reload broke auto-discovery).
🆕 Autonomous cross-turn document task management — the chat orchestrator now tracks document tasks across turns for CV/cover-letter workflows.
🆕 Duplicate pending tool call hard abort fix — defers to a per-call validator instead of aborting all pending calls.
🆕 RAG tool rewrite for failed read calls — failed read calls are rewritten to document reads, preventing silent context loss when documents are overwritten.
🆕 BUG\_197: Model Manager UI for per-backend RPM limits — new UI field to configure background rate limits per backend.
🆕 BUG\_197: Per-backend background throttle — memory and contradiction operations now respect per-backend rate limits to prevent API rate-limit errors.
🆕 BUG\_191: Per-backend concurrency limits — rate-limited backends get configurable concurrency limits with a new shared retry helper migrated across 8 call-sites.
🐛 BUG\_183: Resumed short option loses document task — the active document task is rebuilt from chat history on resume, preventing filesystem drift when RAG docs are loaded.
🔄 Memory management optimization — reduced GC pressure for a lower memory footprint.
🔄 Large shrink refactor completed — tool and RAG nodes deleted, all consumers migrated to canonical homes.
🔄 Tool-family recovery registry refactored with per-rule telemetry counters (BUG\_174/175).
🔄 Debug namespace expansion — 22 new mute tags (polling, langgraph, llm\_invoc, compaction, autonomy, learned, etc.) for fine-grained --debug-mute control.
🔄 Bracket tags for untagged debug logs — added to the noisiest files.
🔄 Production log noise reduced ~50% — migrated debug logs to a dedicated child logger.
🔄 Backport toolkit consolidated — dedicated backport folder with AST rewriter, import walker, and cascade builder.
🔄 Backporter script fix — corrected import prefix in the v1\_v2 backporter.
🔄 13 xfail markers removed from equivalence tests — all divergences closed.
🐛 BUG\_176: MemorySearch crashes when the memory search query is None (3 cascading errors).
🐛 BUG\_175: universal envelope-check parity across all 4 family rules.
🐛 BUG\_174: tool-family recovery registry generalizes BUG\_173.
🐛 BUG\_172: broadened gate to recover tool calls from message history.
🐛 BUG\_171: planner→dispatcher argument contract mismatch fixed.
🐛 LLM backpressure handling — optional provider timeout recovery.
🐛 18 broken logger sites resolved across 6 files.
🐛 Expansion logic corrected to use per-family checks instead of a global flag.
🐛 BUG\_191: rate-limited plan backend now defaults to concurrency 1 to prevent rate-limit collisions.
🐛 BUG\_190: router digit-leading filenames — the router now correctly extracts filenames starting with digits (e.g. 250525\_XYZ.txt) instead of misrouting them.
📝 Memory correction request handling documentation.
📝 RAG context loss detection for short option follow-ups.
📝 Comprehensive guide for RAG tool rewrite scenarios in chat execution.
📝 Sprint plan for shrink refactor completion.
📅 July 11, 2026 — Version 1.0.71
🆕 Tool-family recovery registry (BUG\_174/175) — universal envelope-check parity across all 4 family rules with per-rule telemetry counters.
🆕 Debug namespace expansion — 22 new mute tags (polling, langgraph, llm\_invoc, compaction, autonomy, learned, etc.) for fine-grained --debug-mute control.
🆕 Bracket tags for untagged debug logs — added to the 4 noisiest files (~70 log calls).
🆕 Dynamic token budget fix for chat nodes to prevent system prompt overage.
🆕 Cross-reference layer for the chat pipeline — detects memory-RAG-tool overlaps and gaps.
🆕 Structured autonomy helpers — goal plans, evidence cache, and per-goal iteration limits for multi-goal synthesis.
🆕 LLM-based summary-on-stash logic for multi-goal advancement with stuck-goal filtering.
🆕 Execution planner — context propagation, autonomy analysis, and parallel planning for independent tool steps.
🆕 Continuation planner — LLM-powered Tier 2 decisions, circuit breaker for self-instruct loops, intelligent resource routing.
🆕 Tool pipeline adapter — budget guard and typed boundaries for RAG/tool flows.
🆕 Contradiction cache — per-turn memory deduplication with timeout handling.
🆕 Synthesis intent extractor — tool-call directive extraction from LLM prose.
🆕 MCP system prompt budget cap — per-agent override.
🆕 Async search\_files implementation — max\_results and timeout safety for Windows.
🆕 Watchdog mechanism for recursive polling loops in the chat view.
🆕 Session-aware memory loading — prevents stale data issues.
🔄 Tool-family recovery registry refactored with DRY static methods and paranoid test coverage.
🔄 Production log noise reduced ~50% — migrated debug logs to a dedicated child logger.
🔄 Chat architecture simplified — tool result envelopes normalized, parallel tool safety derived from the registry.
🔄 Tool and RAG nodes deleted — consumers migrated to canonical homes.
🔄 Legacy single-node paths soft-deprecated with dual gates.
🔄 Synthesis handler split into section and context parts.
🔄 Learned patterns split into an organized package structure with re-exports.
🔄 Goal-stack reset logic consolidated into a single helper across router and synthesis.
🔄 Monolithic routing refactored into named single-responsibility functions.
🔄 Per-agent config helpers consolidated into a shared resolve function.
🔄 13 xfail markers removed from equivalence tests — all divergences closed.
🐛 BUG\_175: universal envelope-check parity across all 4 family rules.
🐛 BUG\_174: tool-family recovery registry generalizes BUG\_173.
🐛 BUG\_172: broadened gate to recover tool calls from message history.
🐛 BUG\_171: planner→dispatcher argument contract mismatch fixed.
🐛 LLM backpressure handling — optional provider timeout recovery.
🐛 Expansion logic corrected to use per-family checks instead of a global flag.
🐛 RAG context type guard in the token budget application.
🐛 Thread id propagation fix for chat manager sidebar and MCP chat-session tools.
🐛 Agent creator and prompt wizard window management — close button logic and destroy bypass fixed.
🐛 Tool executor wrapper fix to propagate cross-thread rejection errors.
🐛 Synthesis handler production failure modes fixed (BUG\_112/116/117/118).
🐛 Continuation planner MCP tool directive handling — self-instruct loop fixed.
🐛 Numbered selections and workspace paths handling in chat orchestration.
🐛 Task key passed incorrectly for recovery calls — cheap model no longer used instead of primary.
🐛 18 broken logger sites resolved across 6 files.
📝 Chat architecture simplification documentation.
📝 Execution planner overview and cross-reference layer documentation.
📝 Sprint plan for shrink refactor completion.
📅 July 06, 2026 — Version 1.0.70
🆕 MCP marketplace treeview UI — Install button, alternating row colors, server status indicators.
🆕 Dynamic tool discovery via the MCP tools/list endpoint — tools now discovered at runtime instead of hardcoded.
🆕 API key authentication for MCP servers with token validation and status indicator.
🆕 External templates and OAuth2 config support for auth-gated MCP servers.
🆕 Consolidated prompt injection — standardized system prompt handling across built-in and external MCP servers.
🆕 MCP architecture analysis documentation for file system, browser, and memory servers.
🆕 Dual-model system support — model roles (Fast/Heavy/Both/Embedding) with per-agent override.
🆕 Role assignment context menu — status-aware gating; grays out roles for un-downloaded, corrupted, or unavailable models.
🆕 Per-role highlighting and sorting in the Model Manager view.
🆕 Continuation planner decision store and confirmation logic for LLM-based planning.
🆕 Extraction helpers for the continuation planner to handle RAG and filesystem search results.
🆕 Unified intent recognition — single pattern catalog replacing scattered intent systems.
🆕 Duplicate-tool guard in the synthesis handler prevents infinite loops when the same tool is re-emitted (BUG\_089).
🆕 Word boundary regex for language detection — prevents false negatives in French/English substrings.
🆕 Three new pre-commit lint rules — dialog geometry, raw top-level window usage, and window inheritance compliance.
🆕 Horizontal sash persistence binding for dialog windows with a configurable default fraction.
🆕 Fullscreen overlay support for the area selector.
🔄 Windowing compliance: P0 + P1 + P2 + P3 migrations complete — 38 messagebox calls and 23 file-dialog calls migrated to the dialog service, 0 raw messagebox calls remaining.
🔄 16 manual save/destroy dialog calls replaced with proper close semantics.
🔄 5 offenders (document loader, loading view, backend wizard, reasoning probe, prompt picker) migrated to managed modal dialogs.
🔄 10 Tier 2 dialogs migrated to managed window classes with a fit-to-content geometry persistence fix.
🔄 Wizard base classes migrated to managed modal dialogs.
🔄 30 parent-window AttributeErrors fixed across 16 files — the managed window IS the window (BUG\_108).
🔄 4 wizard import paths fixed (BUG\_108).
🔄 2 inner dialogs in the agent tools dialog migrated to module-level managed dialogs (BUG\_109).
🔄 Model recovery AttributeError fixed in the lemonade-python-sdk (BUG\_110).
🔄 Fit-to-content geometry persistence fix — auto-fit no longer overrides saved geometry on subsequent opens.
🔄 Removed per-role UI dropdowns — context-menu-only role assignment with auto-migration.
🔄 Redundant internal client instantiation removed — refactored to use the task key for faster clients.
🔄 Test suite cleanup — removed dead imports, obsolete scaffolding, debug scratch files.
🔄 Python 3.14+ compatibility — lazy submodule discovery, removed eager langchain import loading.
🐛 Blank agent component positions during workspace rebuilds — fixed missing stale-position cleanup.
🐛 Tool calls blocked for pathless tools (filesystem info) — the path validator now skips tools that take no path parameter (BUG\_111).
🐛 Chat-only agents with no workspace path hallucinated filesystem paths — injected fallback instruction to always ask the user for a path (BUG\_111).
🐛 RAG not triggered for numbered selections (e.g. user sends "1" to select from a menu) — the router now resolves numeric inputs against the previous assistant message's numbered list (BUG\_111).
📅 July 03, 2026 — Version 1.0.69
🆕 Source-label history and audit policy documentation for self-learning provenance tracking.
🆕 Learned intent patterns added to improve tool routing accuracy.
🆕 Web-search intent recognition and keyword patterns to improve agent reasoning accuracy.
🆕 Duplicate-tool guard in the synthesis handler prevents infinite web\_search loops when results are already loaded (BUG\_100).
🆕 Guard now extracts a different tool (e.g. web\_fetch\_content) when the same tool is blocked, instead of just escalating synthesis.
🆕 web\_fetch\_content and web\_scrape\_page alias support for prose-based tool extraction.
🆕 Web content tool set updated with all MCP web tool names.
🔄 Self-learning feedback loop — user message extraction logic added to the tool node for future learning signals.
🔄 Documentation cleanup — broken markdown links removed and path references corrected across docs.
🧪 Sentinel memory store isolation added for test suite isolation.
🧪 Jaccard-set-overlap deduplication logic for chat MCP server document matching.
🧪 13 tests for BUG\_100 — duplicate-tool guard, web content extraction, tool constants, planner family membership.
📅 July 02, 2026 — Version 1.0.68
🆕 RAG-irrelevance bypass in the synthesis quality gate — valid parametric-knowledge answers no longer rejected when RAG returns irrelevant documents.
🆕 Multilingual web-search intent examples added to the intent recognizer for price/cost/research queries.
🆕 Web search fixed (BUG\_088) — missing packages added to the build.
🐛 Agent fails first attempt on general-knowledge questions — intent system missed web-search routing; the synthesis quality gate rejected valid answers (BUG\_089).
🔄 Markdown rendering improvements — reduced code block spacing, fixed bold text in the chat window, resolved tag priority issues.
🔄 Memory extraction categorization rules clarified — distinguish preferences, facts, and situational context.
🔄 Memory tool system prompt and role descriptions improved in the template editor UI.
📅 July 01, 2026 — Version 1.0.67
🆕 Multi-Agent Pipeline template editor — replaces the old editor window with proper dialog management and a context menu entry.
🆕 Infinite retry loop detection and state merging for tool failures in the Multi-Agent Pipeline executor.
🆕 Memory extraction logic for the Multi-Agent Pipeline — extracts final loop memories from producers with thread support.
🆕 Memory and compaction sub-pipelines for Multi-Agent Pipeline challenges.
🆕 Progress message handling for the normal chat path with Tkinter-safe queue.
🆕 RAG context resolver — auto-filters missing documents in Multi-Agent Pipeline loops.
🆕 Tracking for successful RAG reads to prevent infinite loops in self-instruct detection.
🆕 Regex-based pseudo-XML tool call stripping utility for LLM invocation logic.
🆕 Multi-filename check to fix planning prose escalation logic in the Multi-Agent Pipeline.
🆕 Reviewer agent check — skips forced document reads for review agents during loops.
🆕 Multi-Agent Pipeline role declarative model — decouples template execution logic from agent node branching.
🆕 Unit tests for memory extraction and pipeline routing.
🆕 Graph progress transport architecture documentation.
🆕 Score degradation detection and early loop termination in pipeline routing.
🆕 Context menu entry for the pipeline editor.
🔄 Pipeline codepath unified between the legacy engine and the chat node.
🔄 Router split into a pure intent classifier + state orchestrator.
🔄 Tool, memory, and compaction processing reduced to thin wrappers with re-exports.
🔄 Agent-specific memory extraction logic — skips drafts for loop-affected agents.
🔄 Cycle-breaker logic to prevent self-instruct leak in the synthesis handler.
🔄 Reasoning budget caps removed from the payload to prevent model default reasoning on empty content.
🔄 Reviewer gate prompt tightened for more explicit filtering criteria.
🔄 Persistent loop state handling and stale-default refresh for all agents.
🔄 Producer loop source output injected into reviewer context for proper filtering.
🔄 Stale config validation logic and improved agent defaults handling.
🔄 Thread-safe progress handling.
🔄 Conditional chat visibility logic for pipeline agents in the context menu.
🔄 Idempotent prompt seeding logic for missing default prompts.
🔄 Global memories migration logic for agent orchestration and shared memory management.
🔄 Trace collector support for agent execution chains and span tracking.
🔄 SearXNG engine added to mini wizard search test results with public instance handling.
🐛 Pipeline agent tool emission failure fixed by correcting MCP server overwrite logic in the draft cover letter flow.
🐛 Self-instruct leak fixed in the pipeline codepath and synthesis handler.
🐛 Pipeline assertion mismatch bug in the producer-reviewer loop resolved.
🐛 Context loss in the state graph fixed by ensuring producer loop context propagation.
🐛 Max tokens floor enforced for the chat path, preventing short garbage output.
🐛 Context loss in the pipeline executor when an agent's max token limit is reached — resolved.
🐛 Pipeline loop router hallucination handling in reviewer context (BUG\_034).
🐛 RAG alias matching guard (BUG\_087) — prevents drafting responses when explicit filenames are present.
🐛 RAG synthesis quality validation and escalation propagation fix in the pipeline.
🐛 Empty response when RAG already loaded documents in the synthesis handler.
🐛 Reasoning effort handling corrected for unsupported providers in internal operations.
📅 June 28, 2026 — Version 1.0.66
🆕 Multi-Agent Pipeline Producer-Reviewer architecture — loop detection, hallucination safeguard, inline upstream context markers.
🆕 Multi-engine web search fallback — Wikipedia, DuckDuckGo, Brave, SearXNG, and more.
🆕 RAG adaptive chunking for oversized document chunks — improves embedding quality.
🆕 MCP tool schema handling for pipeline agents and chat agents.
🆕 Memory and RAG loading added to the pipeline system for producer-reviewer context.
🆕 Token budget parameter to suppress tool calls in internal operations.
🆕 Thread-safe progress queue manager.
🆕 Self-loop detection in chat routing prevents infinite recursion.
🆕 Search engine registry — dynamic engine selection and config management.
🆕 Context menu item for "Manage Memory \& Knowledge".
🔄 Global memories migration logic for agent orchestration and shared memory management.
🔄 Trace collector support for agent execution chains and span tracking.
🔄 Quality gate logic for reviewer feedback filtering in the pipeline graph builder.
🔄 Event loop lifecycle fix on Windows — proactor event loop hang resolved.
🔄 Prompt seeding logic made idempotent for missing default prompts.
🔄 Code cleanup — removed unnecessary imports, dead code, and whitespace.
🐛 RAG alias matching guard (BUG\_087) — prevents drafting responses when explicit filenames are present.
🐛 RAG synthesis quality validation and escalation propagation fix in the pipeline.
🐛 Empty response when RAG already loaded documents in the synthesis handler.
🐛 Pipeline loop router hallucination handling in reviewer context (BUG\_034).
🐛 Reasoning effort handling corrected for unsupported providers in internal operations.
📅 June 24, 2026 — Version 1.0.66
🆕 TTL cache for document list queries — reused cached store in the orchestrator/tool executor.
🆕 Caching for model name lookups to avoid repeated config loads.
🆕 Performance analysis for builtin function usage in token calculation and memory management.
🔄 Performance optimization — consolidated redundant logic and added caching across 15 caches, 30 files, and 8 algorithmic fixes.
🔄 Caching logic refactored to use a shared store helper.
🔄 Async I/O and connection pooling patterns added for performance.
🔄 Redundant dead code removed and data structures optimized (set instead of list).
🔄 Redundant deep copy logic and unnecessary string slicing removed for tool results.
🔄 Redundant directory listing calls and unnecessary deep copies removed for folder processing.
🔄 Redundant lazy imports removed and stdlib imports hoisted to module level.
🔄 Pre-compiled regexes hoisted from hot paths.
📅 June 23, 2026 — Version 1.0.64
🆕 Tab labels renamed to reflect agent context for clearer navigation.
🆕 Vision button release visual feedback — button state now updates visually on mouse release.
🔄 Status message cleanup — redundant logic removed.
🔄 Model cache scanning fix — removed broken directory traversal logic that scanned the parent directory instead of the actual cache, restoring model discovery.
🔄 Model wizard treeview fix — switched to a grid layout to eliminate text bleeding between listview and scrollbar.
🔄 Health dashboard diagnostics — added logging for cache path resolution and model count.
🔄 Exception fallback — cache info now falls back to a filesystem scan on any exception.
🐛 Vision button stuck cursor fix (BUG\_061) — area selector deadlock resolved on Windows.
🐛 Defensive None guard — thinking stripping handles raw response strings without a TypeError.
🐛 UnboundLocalError fix — removed a redundant import from a recovery builder.
🐛 Anti-thinking prefix — missing injection and model resolution bugs fixed in the file grouping orchestrator.
📅 June 22, 2026 — Version 1.0.63
🆕 System-wide prompt manager UI — treeview for system/user prompt pairs with centralized storage and an improved agent management interface.
🆕 Prompt manager data flow — UI components and data binding for system/user prompt pair editing.
🆕 Prompt store manager — dedicated UI components for system prompts.
🆕 Health dashboard card system — reusable card widgets with a wizard pattern for local server configuration.
🆕 Bridge documentation — lifecycle and configuration docs for the local bridge server.
🆕 Vision handler multi-backend — vision now uses the shared LLM client instead of a hardcoded backend, with a configurable endpoint URL.
🆕 Reasoning effort whitelist protection — no longer stripped when injected by the reasoning configuration.
🆕 Execution phase budget fix — prompt registry and sorting logic gap resolved for proper budget enforcement.
🆕 RAG document sync fix — synced docs no longer invisible in the Manage Documents window.
🆕 Canvas bounds checking — robust bounds validation prevents false positives on large groups where the anchor is far from center.
🆕 Empty group bounds — group bounds now update correctly for empty groups in free-form mode during save/load cycles.
🆕 Startup cursor cleanup — prevents inherited "watch" cursor on chat interface startup buttons.
🆕 Vision button simplification — redundant button removed, visibility toggle streamlined.
🔄 Endpoint whitelist hardening — reasoning/thinking keys added to all endpoint whitelists.
🔄 LLM client full prompt support — direct prompt passthrough.
🔄 Synthesis message suppression — fix messages suppressed when tools are disabled.
🔄 Capability cache composite IDs — cache lookup handles composite IDs correctly.
🔄 Grid layout fix — cross-column shared grid replaced with two independent column frames to fix asymmetric cell heights and drag-drop fragility.
🔄 Card widget drag unification — click and drag state machine unified across all card widgets.
🔄 Grid padding reduced.
🔄 Health card drag — drag handling added to the health card header.
🔄 Area selector safety — error wrapping and cursor/grab release fixes.
🔄 Compatibility exception handling in unit tests.
🔄 Hard failure handling — clarity and consistency improvements in routing.
🐛 Defensive None guard — thinking stripping now handles raw response strings without a TypeError.
🐛 UnboundLocalError fix — removed a redundant import from a recovery builder.
🐛 Anti-thinking prefix — missing prefix injection and model resolution bugs fixed in the file grouping orchestrator.
🐛 Vision handler endpoint — hardcoded backend endpoint replaced with a configurable URL; HTTP error handling added.
🐛 Vision handler display — dead code removed; the correct model is now displayed and buttons function properly.
📅 June 21, 2026 — Version 1.0.62
🆕 Unified probe dialog — reasoning, vision, and audio probes consolidated into a single wizard dialog.
🆕 Vision handler multi-backend support — vision works across all backends via the shared LLM client instead of a hardcoded backend.
🆕 Provider-native reasoning effort — reasoning effort and thinking budget fields added to the LLM config for all backends.
🆕 Reasoning discovery fixes for the StepFun model.
🆕 Thinking brain emoji — conditionally rendered in chat based on the show-thinking flag and reasoning effort state.
🆕 Backend model name resolution — string matching prevents an inherited default from being read for all backends.
🆕 Memory extraction retry — small models now retry extraction with simplified prompts for deterministic output.
🆕 Execution phase budget — prompt registry and sorting logic gap fixed for proper budget enforcement.
🔄 LLM client full prompt support — direct prompt passthrough.
🔄 Endpoint whitelist hardening — reasoning/thinking keys added to all endpoint whitelists.
🔄 Vision handler error handling — configurable URL and HTTP error handling for API failures.
🔄 Area selector safety — error wrapping and cursor/grab release fixes.
🔄 Discovery cache — production code now correctly passes the data directory for cache fallback.
🔄 LLM config type checking — added type validation and improved logging format.
🔄 Memory extractor efficiency — reduced reasoning token usage by increasing timeout and simplifying system prompts.
🐛 Anti-thinking prefix injection — missing prefix and model resolution bugs fixed in the file grouping orchestrator.
🐛 Vision handler model display — dead code removed; the correct model is displayed and buttons function properly.
🐛 Reasoning discovery cache — fixed a bug where cache fallback polluted git status with source tree paths.
🐛 UI element clipping — default size adjusted so all elements are visible.
🐛 Model overrides reverse lookup — fabricated backend alias entries removed.
📅 June 20, 2026 — Version 1.0.61
🆕 Welcome card version source — the health dashboard reads the version from the branding config (with a 3-tier fallback), eliminating hardcoded version strings.
🆕 Memory clean button prompt rewrite — system and user prompts replaced with a deterministic pattern-matching filter to reduce LLM reasoning verbosity; batch size reduced from 20 to 10.
🆕 Extraction retry chain fix — the JSON retry path now correctly says "Return ONLY a JSON array" instead of the contradictory "Return ONLY plain text facts". 4 rules: plaintext first, JSON as fallback, match system to user prompt, parse defensively.
🆕 Memory tag generator — robust anti-garbage validation for auto-generated memory tags.
🆕 Entity extraction audit — comprehensive audit and remediation plan for entity inference and company-name extraction.
🔄 Blacklist consolidation — shared blacklist definition across modules to prevent drift.
🔄 Scope naming cleanup — renamed 'profile' to 'consolidated' and fixed the category for consolidated memories.
🔄 Bottom navigation bar — added category and search bar.
🔄 Memory extraction prompt safety — content truncation fix and safety improvements.
🐛 Topic/project examples added to the extraction prompt and entity extraction fallback logic fixed.
🐛 Dominant category metadata recovered before falling back to 'facts' in the migration plan.
🐛 Memory extraction system resolves single-entity storage and soft-archived noise in the importance scoring pipeline.
📅 June 19, 2026 — Version 1.0.60
🆕 Hugging Face backend provider — OpenAI-compatible inference router with auto-complete tool configuration for the Hugging Face dashboard.
🆕 Health dashboard — reusable card widgets with colored borders, status icons, dynamic data binding, mini-wizards for each system card, and a backend provider card.
🆕 Branding name resolution — wizard UI title text and path labels now match the card's local server branding.
🔄 Tab/widget components refactored into managed windows with base tab dependency mocks.
🔄 Chat pane padding fixes — grid row configuration, notebook and chat tab cell alignment, and first-launch bottom margin correction.
🔄 Folder tab active background colors and disabled force-reorganize button.
🔄 Simplified layout logic — removed redundant calls and click propagation handling.
📅 June 18, 2026 — Version 1.0.59
🆕 Agent trace visualization — the chat pipeline now shows agent thinking, tool usage, and per-tool progress in a dedicated trace panel.
🆕 Markdown table rendering — chat views now parse and render markdown tables with monospace-aligned columns.
🆕 Chat upload button — local agent chat window status bar gets an upload button for file attachments.
🆕 Default MCP servers — new agents auto-configure memory, filesystem, web content, and gmail MCP servers.
🆕 LLM request caching — config and model capabilities cached with mtime-keyed invalidation to reduce redundant I/O and CPU cycles.
🆕 Memory model enhancement — entity type, entity key, scope, and category fields added.
🔄 Synthesis handler split into discrete middleware stages with clear interfaces.
🔄 Tool node logging simplified and string formatting optimized.
🔄 Chat engine invoke moved to state update — removed unnecessary stream loop and intermediate variables.
🔄 Progress indicator layout fixed to render on a single line.
🐛 Agent prefix line break — leading newline before the timestamped Agent prefix prevents broken output on non-newline-terminated user messages.
🐛 Document list controller filter — now correctly handles system agent documents by matching the agent id directly.
🐛 Model name preservation in the state merge.
🐛 Trace collector auto-finish guard — prevents active dot persistence after turn completion.
🐛 Memory MCP server wiring — resolved a tool registry name mismatch and dispatcher stub issue.
🐛 Memory extraction profile generation now enforces internal budget constraints properly.
🐛 Shared truncation helper for consistent "..." truncation across all nodes.
📅 June 17, 2026 — Version 1.0.58
🆕 MCP background threads — MCP servers now run on persistent background threads, enabling multi-agent coordination and surviving across tool calls without restart.
🆕 Event-driven polling — chat response latency reduced and CPU usage lowered on local inference by switching from poll-interval loops to event-driven callbacks.
🆕 New plan backend provider added to the LLM config.
🔄 Self-instruct rollback — the synthesis handler now detects self-instruct in escalation state and rolls back, preventing leaked internal reasoning from reaching the user.
🔄 Orphan cleanup — removed unused modules and consolidated loose dependencies.
🔄 Mixin split — large mixin modules decomposed into a thin orchestrator + dedicated mixin files.
📅 June 16, 2026 — Version 1.0.57
🐛 Self-instruct visible content detection — models emitting "I'll read the file…" in the visible response no longer leak as final answers. Three-layer defense: regex fallback patterns, LLM classification fallback, and an escalation bypass fix.
🐛 RAG multi-file context overflow — documents explicitly named by the user (e.g. 6 files totaling 66k chars) are no longer truncated at the default limit; multi-file mode raises the cap to 3× the default limit.
🐛 Telemetry log path — the telemetry log now resolves to the brand-aware app data logs folder instead of next to the executable; fixed both the SDK fallback and the singleton injection so the correct path is always used.
🐛 Confirmation dialog missing import — the document delete confirmation dialog no longer crashes.
🔄 Variable naming cleanup in the synthesis handler — internal variables renamed for clarity.
🔄 Self-instruct detection markers expanded — added contraction and future-tense patterns for German, French, and English.
📅 June 15, 2026 — Version 1.0.56
🆕 Visual group collapse toggle for model and embedding tree — with persistence and arrow visibility.
🆕 Backend summary UI — model count and API details update when the backend selection changes.
🔄 Model and embedding manager refactored with provider tree display, column hierarchy, sorting, and collapse logic.
🐛 Fixed an import path in the delta loader and visual group collapse state logging during shutdown.
📅 June 14, 2026 — Version 1.0.55
🆕 Unified thinking module — consolidated across 15+ files into a single canonical module with deprecated shims removed.
🆕 Memory importance scoring — with time decay, LLM contradiction filtering, and consolidation logic.
🆕 Production telemetry configuration and performance knobs — reduced overhead and improved inference latency.
🔄 Major refactoring — split agent controller, chat interface, browser tab, preview view, and chat management tab into smaller focused modules.
🔄 Added /help command for MCP tools guidance and improved sort state persistence.
🐛 Update notification balloon now uses native Windows toasts for better UX.
📅 June 13, 2026 — Version 1.0.54
🆕 Multi-turn chat pipeline — persistent tool call history and multi-turn execution.
🆕 Dynamic tool chaining — the agent can call multiple tools across turns with automatic retry and synthesis.
🆕 Parallel tool execution — multiple tool calls run concurrently with sequential remainder handling.
🆕 Continuation planner — autonomous research mode with answer-marker detection and thinking extraction.
🆕 LLM-based file and query extraction for smarter document routing.
🆕 Default MCP servers (memory, filesystem, web content) auto-enabled for all new agents.
🆕 External Gmail MCP server configuration in agent settings.
🆕 RAG document pre-loading by name — documents are available immediately without re-retrieval.
🆕 XiaomiMiMo backend provider support.
🆕 Reload MCP server config without app restart.
🆕 Branded app data directories for all variants (Sorana, Aicono, TabNeuron).
🆕 Clickable update notification balloons — click to open the website (native Windows toasts).
🆕 IMPORTANT RULES auto-injected into the system prompt (no longer user-editable).
🆕 Model Manager — model name added as third sort tiebreaker for easier model discovery.
🆕 MiniMax-M3 tool call support — parser for the vendor-specific tool-call format.
🆕 Thinking extractor — modular model-family-aware thinking extraction (StepFun, DeepSeek, Qwen, MiniMax, OpenAI).
🆕 Web search query extraction — regex patterns for "research X in internet" → "X".
🐛 Synthesis retry no longer nullifies tool calls on the initial pass.
🐛 Multi-document RAG routing logic fixed.
🐛 RAG tool skipped when an else branch overwrites early-return values — fixed.
🐛 Planning-only text leaking into the status bar display — fixed.
🐛 Tool results missing from synthesis prompts — fixed.
🐛 Infinite planning loop when documents are already loaded — fixed.
🐛 RAG tool not filtering by agent id — fixed.
🐛 Router overmatching generic prose as RAG filenames — fixed.
🐛 Empty content recovery for reasoning-only responses — fixed.
🐛 Update notification toast not clickable — replaced with native Windows toasts.
🐛 Model dropdown not populated when editing an agent from the chat tab — fixed.
🐛 IMPORTANT RULES block visible in the editable system prompt — fixed.
🐛 stdout crash in the Windows GUI (debug prints → logger) — fixed.
🐛 Tab SDK passed as a Tkinter parent (not a widget) — fixed.
🐛 Background thread error in model discovery callbacks — fixed.
🐛 MiniMax-M3 truncated responses — fixed (missing model overrides entry).
🐛 MiniMax-M3 tool calls not detected — added the MiniMax tool parser.
🐛 Tool calls suppressed in synthesis mode when the model outputs new tools — fixed.
🔄 Refactor: engine split into a 5-module package.
🔄 Refactor: chat node split into 4 focused files (helpers, RAG context resolver, LLM invocation, synthesis handler).
🔄 Refactor: router modularized into graph + helper modules.
🔄 Refactor: response parser split into an 8-mixin package.
🔄 Refactor: model manager view split into an 8-module package.
🔄 Refactor: synthesis logic simplified with embedded LLM classification.
🔄 Refactor: prose-parsing logic consolidated into a shared module.
📅 June 03, 2026 — Version 1.0.53
🐛 MCP tool call fix.
🐛 LLM thinking model internal ops fix.
📅 June 02, 2026 — Version 1.0.52
🐛 Model Manager column sort fix.
🐛 Agent config path fix.
🐛 Debug logging fix.
🔄 Refactor: update vocabulary index data.
🐛 Content filter in conversation compaction now handles empty messages.
🐛 Circular import fix.
🐛 RAG status bar filename handling fix.
📅 Mai 30, 2026 — Version 1.0.51
🆕 Added Tool Workspace Selector.
🐛 Model thinking and thinking renderer fix.
🐛 Agent config path fix.
🐛 LLM API max tokens fix.
🐛 MCP tool call fix.
📅 Mai 28, 2026 — Version 1.0.50
🆕 Added LM Studio support.
🐛 Model thinking support fix.
📅 Mai 26, 2026 — Version 1.0.49
🐛 Model thinking support fix.
📅 Mai 25, 2026 — Version 1.0.48
🆕 New Quick Chat tab — start conversations instantly without creating agents or opening workspaces. Uses global system memories by default, so your AI has full context from day one.
🆕 Model Manager: added a Capabilities column — if a model supports Thinking and Vision it can be manually enabled.
🐛 Tool call loop fix.
📅 Mai 21, 2026 — Version 1.0.47
🐛 Agent delete fix.
🐛 Improved RAG query.
🐛 Refactored thinking and reasoning detection in chat.
📅 Mai 20, 2026 — Version 1.0.46
🆕 Add system tray with update check.
🐛 Model Manager sort column state fix.
📅 Mai 19, 2026 — Version 1.0.45
🐛 Add migration script for entity columns.
🐛 Add StepFun artifact stripping to response cleaning paths.
📅 Mai 18, 2026 — Version 1.0.44
🆕 Model Manager: added a "Favorite" column.
🆕 Added new provider support for StepFun.
🐛 StepFun artifact stripping in response cleaning paths.
🐛 Two-stage consolidation filter.
📅 Mai 13, 2026 — Version 1.0.43
🐛 Adjust batch sizes for consistency.
🐛 Progressive retry logic for file execution.
🐛 Anti-thinking prefixes and hints for tiered models.
🐛 Normalize generic category name in consolidation responses.
📅 Mai 13, 2026 — Version 1.0.42
🐛 Stronger alias handling and parser fixes.
🐛 Refactored RAG path and consolidated prompt to prevent over-consolidation.
📅 Mai 11, 2026 — Version 1.0.41
🐛 Removed hardcoded throttling — implemented backend-aware rate limiting.
🐛 New helper function for embedding injection.
📅 Mai 9, 2026 — Version 1.0.40
🐛 Updated document loading logic to handle full content retrieval correctly.
🐛 Added missing history registration in the folder tab.
🐛 Adjusted max tokens limit in LLM config.
🐛 Added user authentication for multi-file routing fix.
📅 Mai 6, 2026 — Version 1.0.39
🐛 Memory entity classification fix for companies.
🐛 RAG Query Builder — tokenization inconsistency fix.
🐛 Improved RAG query strategy and added logging for the fallback mechanism.
🐛 "Chat not found" fix in conversation compaction.
📅 Mai 5, 2026 — Version 1.0.38
🐛 Advanced RAG and prompt stats.
🐛 Long-term memory (RAG retrieval) full document context fix.
🐛 Chat first message formatting fix.
📅 Mai 4, 2026 — Version 1.0.37
🐛 Export to Obsidian Canvas.
🐛 Export to Obsidian Graph View.
🐛 Sorting in all treeviews.
🐛 Recursive scan files and folders.
🐛 UI polish.
🐛 LLM model grouping fix.
🐛 Agent timeout fix.
🐛 Memories fix.
🐛 Canvas placement and bounding box fix.
📅 April 29, 2026 — Version 1.0.36
🐛 Memories fix.
🐛 Chat context and RAG knowledge base fix.
🐛 Refactored chat.
📅 April 27, 2026 — Version 1.0.35
🐛 Default agent timeout changed to 3600 sec.
📅 April 27, 2026 — Version 1.0.34
🐛 MCP server fix.
📅 April 27, 2026 — Version 1.0.33
🐛 Intent engine — MCP file tool detection fix.
🐛 MCP file server changed default to disabled.
📅 April 27, 2026 — Version 1.0.32
🐛 Chat history fix.
📅 April 26, 2026 — Version 1.0.31
🐛 Long-term memories fix.
📅 April 26, 2026 — Version 1.0.30
🐛 Memories consolidation fix.
🐛 MCP server compatibility fix.
🐛 Added OpenRouter, Deepseek, Anthropic, Qwen, NVIDIA support.
🐛 Treeview alternate colors.
🐛 UI flat buttons.
📅 April 20, 2026 — Version 1.0.29
🐛 Timeout handling for empty responses in chat nodes.
🐛 Timeout handling for LLM inference with configurable split timeouts and fallback mechanisms.
🐛 Empty response handling for chat nodes and the chat pipeline adapter in MCP manager tests.
📅 April 19, 2026 — Version 1.0.28
🐛 MCP server startup fix.
🐛 BM25 language detection fix.
🐛 Artifacts + legacy codepath fix.
📅 April 15, 2026 — Version 1.0.27
🐛 Robust backend URL resolution for embeddings and inference endpoints.
🐛 RAG documents field handling improved — better defaults in the RAG node.
🐛 Context windows dialog fix — agent sees 6 documents instead of 4.
🐛 RAG context preservation across interactions.
📅 April 14, 2026 — Version 1.0.26
🐛 Chatbot tool usage examples fix.
🐛 MCP Gmail server fix.
🐛 MCP web content fix.
🐛 Intent engine fix.
🐛 Back/forward navigation fix.
🐛 MCP file tools path navigation fix.
📅 April 10, 2026 — Version 1.0.25
🆕 Chat window: copy-last button.
🐛 Intent engine — file tool detection fix.
🐛 Tool call source path fix.
🐛 Chat window rendering fix.
📅 April 9, 2026 — Version 1.0.24
🆕 Vision support in chat \& RAG.
🐛 Intent engine fix.
🐛 Tool call graceful fallback fix.
🐛 Model Manager auto-discovery fix.
📅 April 8, 2026 — Version 1.0.23
🐛 Intent engine tool call fix.
🐛 Config path fix.
🐛 MCP server toggle fix.
📅 April 8, 2026 — Version 1.0.22
🐛 Intent engine tool call fix.
🐛 4-tier memory fallback fix.
🐛 Chat window sidebar fix.
📅 April 7, 2026 — Version 1.0.21
🐛 Intent engine tool call fix.
🐛 MCP server fix.
🐛 4-tier memory RAG stop-words fix.
📅 April 7, 2026 — Version 1.0.20
🐛 Intent engine tool call fix.
🐛 4-tier memory: embedding model detection, fallback and manual toggle fix.
🐛 Chat window sidebar now properly displays new chats.
📅 April 6, 2026 — Version 1.0.19
🐛 Intent engine fix.
🐛 4-tier memory extractor fix.
📅 April 5, 2026 — Version 1.0.18
🌐 Global memory storage — a personal AI that learns and shares! Memories are stored globally and available to ALL agents, creating a unified knowledge base.
🔄 Memory Sync Hub — import/export memories between projects, share knowledge across agents, full control over your AI's memory.
🔄 Dynamic mid-term memory — smarter conversation compression with configurable thresholds, better control over memory transitions.
🆕 Model Manager — 2-pane window with Lemonade backend: chat models (upper pane) and embedding models (bottom pane) side by side for simultaneous multi-model support.
🆕 MCP Manager — visual interface for managing MCP servers. Enable/disable, configure, and monitor servers without editing config files.
🆕 Gmail MCP server — full agentic Gmail control: list, get, send, label, trash, and archive emails. Archive command saves emails in 3 formats (JSON, EML, MBOX) — perfect for backups.
🧠 4-tier memory improvements — profile-first retrieval (61% token savings), conversation compaction (93% token reduction), auto-extraction from conversations.
🔀 Intelligent Router \& Intent Engine — smart tool call routing, intent classification (memory search, tool call, document query), max 3 tool calls per request (loop prevention).
💬 Chat history awareness — the agent remembers from your last conversation. Prompts augmented with semantic memories + episodic summaries.
📊 Live session stats — real-time token usage, tokens/sec, and time-to-first-token in the chat window. Monitor AI performance: input/output tokens, prompt tokens, response speed. (Lemonade backend only)
🐛 4-tier memory \& RAG improvements.
🐛 MCP server tool calls fix.
🐛 Chat engine stability fix.
📅 March 31, 2026 — Version 1.0.17
Bugfix: mcp tool calls
Bugfix: 4-tier memory
📅 March 29, 2026 — Version 1.0.16
Bugfix: mcp tool calls
Bugfix: 4-tier memory
📅 March 29, 2026 — Version 1.0.15
Bugfix: mcp tool calls
Bugfix: UI/UX
📅 March 27, 2026 — Version 1.0.14
Bugfix: mcp tool calls
Bugfix: 4-tier memory
Bugfix: storage
📅 March 26, 2026 — Version 1.0.13
Bugfix: sdk import
📅 March 26, 2026 — Version 1.0.12
Bugfix: chat history
📅 March 24, 2026 — Version 1.0.11
🆕 Mermaid diagram loading indicator — thread-safe implementation.

* Thread-safe loading label updates via the safe queue
* Timeouts for diagram rendering (90s and 120s)
* Fix 'main thread is not in main loop' errors
  📅 March 22, 2026 — Version 1.0.10
  💬 Chat history: all your past conversations in a sidebar. Search, reload, delete. Nothing gets lost.
  🧠 Memory that stacks: short-term, summaries, long-term (personas, facts, preferences), and document search. Each layer builds on the last.
  ☁️ Google Gemini support: add your API key and it works, including free tier models.
  🔍 Works without AI hardware: document search falls back to text-based retrieval if no NPU is available. 15+ languages for document retrieval, auto-detected.
  ⚡ RAG opens 40x faster: startup went from 4s to under 0.1s.
  🗃️ All data stored in a single private data folder. Existing installs migrate automatically.
  📅 March 16, 2026 — Version 1.0.9
  • Major: AI core completely rewritten: now powered by Pith SDK
  • Scalable batch processing: handles thousands of items (no single-prompt limits)
  • Smart prompt tiers optimized for 1B, 8B, and 30B models
  • Breakthrough: Small models (1B, 8B) achieve now accurate grouping \& categorization
  • Major: Externalized Llama.cpp with automatic download \& caching
  • Major: Much smaller binary
  • Internal: Core engine refactored for improved stability
  • Bugfix: UI buttons rebuilt and refreshed for a cleaner experience
  • Bugfix: Context Menu rebuilt and cleaned up
  • Bugfix: Grid-points
  • Bugfix: Model Manager select and activate model
  • Bugfix: Splash screen freeze
  • Bugfix: ssl certificate
  • Bugfix: batch size
  📅 March 09, 2026 — Version 1.0.8
  • minor UI/UX update
  • minor core engine update (bugfixes, stability, architecture)
  • smaller binary
  📅 February 18, 2026 — Version 1.0.7
  • Bugfix About Window version display
  • Update Model Manager created time to local time
  • Update extra Full-Reorganize button in the main window to organize from start
  • Update Lemonade integration with Lemonade-Python-SDK: https://github.com/Tetramatrix/lemonade-python-sdk
  📅 February 14, 2026 — Version 1.0.6
  • Bugfix Model Manager on-prem and cloud model activation
  📅 February 5, 2026 — Version 1.0.5
  • Bugfix built-in models
  📅 February 2, 2026 — Version 1.0.4
  • Significant performance enhancement for organizing large folder structures using new iterative algorithms
  • New built-in MCP server for file operations:
* read\_file: Read file contents with intelligent limits
* read\_file\_from\_line: Read specific file ranges for pagination
* write\_file: Write content to files
* list\_directory: List directory contents
* create\_directory: Create directories
* move\_file: Move or rename files/directories
* search\_files: Search for files in directories
* get\_file\_info: Get information about files/directories
* edit\_file: Edit files with specific changes
* get\_filesystem\_info: Get server configuration and capabilities
* Other minor bugfixes
