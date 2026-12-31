# Infinite Basketball 10.4 roadmap audit

Scope is the Version 10.4 game and offline shell and its embedded roadmap. Function names point into `Infinite-Basketball-10.0-RC.html`. Completed refers to the shipped features. Partial means code supports part of a target. Open means I found no implementation of its defining behavior. Release reviews require evidence beyond source inspection. This is a code inventory, not acceptance testing of future milestones.

| Version and target | Status | Evidence and remaining work |
|---|---|---|
| 10.0 Release gate | Partial | guide100 and check98 provide role guides and deterministic checks. Device and recovery sign-off remains open. |
| 10.1 Medical Redshirts | Completed | offerMedical101 checks early injury and appearances. decideMedical101 and rehabDay101 stage recovery. annual preserves eligibility. |
| 10.1 Save recovery | Completed | Save Vault stores named and automatic pre-upgrade IndexedDB snapshots. Restore keeps the source and creates a separate timeline. The original quick copy remains available. |
| 10.2 Persistent Reputation Tags | Completed | earn102, gameTags102 and seasonTags102 update athlete records. Profiles, offers, NIL and annual snapshots use them. |
| 10.2 Concurrent timelines | Partial | save5 serializes writers, commit104 checks the loaded revision and conflict104 pauses stale tabs. Export preserves a divergent timeline. No automatic merge or ancestry picker. |
| 10.3 Offline installation | Completed | manifest.webmanifest and sw.js provide installation, scoped shell caching and offline navigation. install103 shows readiness and prompts for updates. Physical iOS and Android acceptance remains unverified. |
| 10.4 Local Save Vault & device pairing | Completed | Saves → Save Vault creates named checkpoints and portable, local-only transfers. Older timelines are backed up before migration to schema 7. |
| 10.4 Optional account pairing | Partial | Optional account pairing is implemented as local device transfer. Save Vault exports a checksum-verified file or text code. No server account, identity binding, revocation or background sync. |
| 10.5 Conflict-safe sync | Open | Manual bundles copy one timeline. No synchronized revision graph or branch picker. |
| 10.6 Mobile packages | Open | Responsive page only. No native packaging or suspension checkpoint flow found. |
| 10.7 Accessible courts | Partial | toggle96, text recaps, shortcut keys and reduced-motion defaults exist. No complete narrated possession sequence found. |
| 10.8 Simulation profiling | Partial | worker93, slice8 and device94 expose progress, stops and storage size. Missing elapsed-time profiling and lazy film indexes. |
| 10.9 Beta rehearsal | Partial | guide100 and verify98 cover guided starts and local diagnostics. Missing consent-based anonymous reports. |
| 11.0 Platform review | Open | No tested platform matrix and rollback approval. |
| 11.1 Footwork | Open | No hand selection or weak-side turnover model. |
| 11.2 Shooting | Partial | training and session100 develop shooting skills, including free throws. Missing separate movement and pull-up drills. |
| 11.3 Interior game | Partial | Finishing, interior defense and rim coverage exist in skills and routes8. No selectable post sequence or second-defender replay. |
| 11.4 Off-ball reads | Open | No unit screening priorities or screen-assist accounting found. |
| 11.5 Foul trouble | Open | rot86 sets shifts without foul thresholds or team bonus rules. |
| 11.6 Possession playbooks | Partial | call8 and commit8 set situational tactics. No chained reads consuming the shot clock. |
| 11.7 Adaptive opponents | Partial | Game Lab tracks rival results and offers halftime adjustments. No decaying AI scouting model found. |
| 11.8 Physical development | Partial | grow4 and practice4 use frame targets and development curves. No dedicated growth-spurt workload plan. |
| 11.9 Rehab | Partial | injury4 and rehabDay101 cover injuries and staged redshirt recovery. Missing selectable minutes ramp and detailed setback history. |
| 12.0 Film | Partial | filmRoom6 and favorite6 replay and pin possessions. No unified pass, shift and foul record. |
| 12.1 Neighborhood pathways / AAU and exposure | Partial | Travel / AAU is a playable level. pickup raises exposure and evaluation uses it. No distinct family-funded travel circuit calendar. |
| 12.2 Scouting services | Partial | offer4 uses evaluator preferences, visibility and uncertainty. Missing service-specific class quotas. |
| 12.3 Academic eligibility | Partial | available, annual and offer4 check eligibility, credits and grades. No regional graduation rulebooks. |
| 12.4 Recruiting visits | Partial | action and offer4 track visits and contact. Pledges lack a complete speaker and confidence history. |
| 12.5 Scholarship ledger | Partial | compare8 and offer4 compare aid, fees and need. No separate seat budget and award expiration ledger. |
| 12.6 Junior college | Partial | annual tracks junior years and medical exceptions. No repeated-term credit evaluation. |
| 12.7 Portal | Partial | recruiting and join support transfers. No conditional seat reservation and expiry queue. |
| 12.8 Brand and family / NIL | Partial | nil102 uses annual rates, buzz, reputation, agent and workload. Payments run every 28 days. Heavy work adds stress and costs chemistry. No itemized endorsement milestones. |
| 12.9 Coach carousel | Partial | bench88 and promote88 record staff replacements and continuity. Missing career interviews and buyouts. |
| 13.0 Tournament selection | Partial | berth87 and finals87 use standings and champions. Missing schedule-strength and bubble explanations. |
| 13.1 Draft intelligence | Partial | follow86 and scout86 charge for prospect reviews. Missing workout and interview orders. |
| 13.2 Draft room | Partial | market86 and sign4 support a draft choice and record alternatives. No delegated multi-club selection board. |
| 13.3 Pick protections | Open | No conditional future-pick asset or rollover ledger. |
| 13.4 Three-club trades | Open | package86 and hold89 support one counterparty only. |
| 13.5 Free agency | Partial | sign4 and extension86 handle payroll and term commitments. Missing competitive bids with options and guarantees. |
| 13.6 Two-way contracts | Open | No affiliate assignment calendar. |
| 13.7 International registration | Partial | register86 and duty86 handle staff selections, travel and club absences. Missing player choice between competing finals. |
| 13.8 Promotion and relegation | Open | No club movement between tiers with contract repricing. |
| 13.9 Ownership politics | Partial | build86 and sponsor86 cover investment and sponsors. No board votes or bond financing. |
| 14.0 Living / Dynamic Basketball Economy | Completed | cycle104 combines draft supply, unclaimed prospects, three-year media rights, gate receipts and paid fees. Regional offers, NIL, club caps, contract prices and sponsor payouts respond. Market watch shows all four roles the inputs and resulting rates. |
| 14.1 Staff careers | Partial | branch4 supports role changes. Missing dedicated scout and agent careers. |
| 14.2 Legacy networks | Partial | succession and promote88 preserve mentor effects and staff changes. Missing linked multigeneration family identities. |
| 14.3 Rivalries | Partial | rivals8 tracks margins and close games. earn102 creates headlines. No fact and rumor model with relationship decay. |
| 14.4 Historical sandbox | Open | commission5 creates alternate saves but lacks era-specific historical rules. |
| 14.5 League editor | Partial | clean92 and league92 validate custom invitational data. No career conference and calendar editor. |
| 14.6 Community exchange | Partial | stage97 and install97 preview local packs and retain a prior version. Missing subscriptions, licenses and reporting. |
| 14.7 Commissioner | Partial | commission5, saveNpc5 and expansion100 support edited branches and expansion. Missing full intervention history and control handback. |
| 14.8 Story directors | Partial | create4 separates director, difficulty and information. injury4 limits events. Missing independent life-detail and event-frequency controls. |
| 14.9 Century simulation | Partial | slice8, directory5 and yearbook5 support long runs and history. Century-scale compaction and pinned-film integrity remain unverified. |
| 15.0 Universe review | Partial | succession and backup support succession and export. Full lineage migration and platform sign-off remain open. |
