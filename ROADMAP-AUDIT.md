# Infinite Basketball 13.0 roadmap audit

Scope is the Version 13.0 game and offline shell and its embedded roadmap. Function names point into `Infinite-Basketball-10.0-RC.html`. Completed refers to the shipped features. Partial means code supports part of a target. Open means I found no implementation of its defining behavior. Release reviews require evidence beyond source inspection. Completion covers the client-side scope. Physical device certification, server accounts and native distribution remain separate.

| Version and target | Status | Evidence and remaining work |
|---|---|---|
| 10.0 Release gate | Partial | guide100 and check98 provide role guides and deterministic checks. Device and recovery sign-off remains open. |
| 10.1 Medical Redshirts | Completed | offerMedical101 checks early injury and appearances. decideMedical101 and rehabDay101 stage recovery. annual preserves eligibility. |
| 10.1 Save recovery | Completed | Save Vault stores named and automatic pre-upgrade IndexedDB snapshots. Restore keeps the source and creates a separate timeline. The original quick copy remains available. |
| 10.2 Persistent Reputation Tags | Completed | earn102, gameTags102 and seasonTags102 update athlete records. Profiles, offers, NIL and annual snapshots use them. |
| 10.2 Concurrent timelines | Completed | lineage11 and revise11 retain branch identity, the fork revision and 64 recent parent revisions. compareTab11 snapshots a stale tab and compares it against current disk state before resolution. |
| 10.3 Offline installation | Completed | manifest.webmanifest and sw.js provide installation, scoped shell caching and offline navigation. install103 shows readiness and prompts for updates. Physical iOS and Android acceptance remains unverified. |
| 10.4 Local Save Vault & device pairing | Completed | Saves → Save Vault creates named checkpoints and portable, local-only transfers. Older timelines are backed up before migration to schema 8. |
| 10.4 Optional account pairing | Partial | Optional account pairing is implemented as local device transfer. Save Vault exports a checksum-verified file or text code. No server account, identity binding, revocation or background sync. |
| 10.5 Conflict-safe sync | Completed | Manual bundle transfer compares related revisions, dates, funds, wins, archive and clip counts. Keep Local, Replace with Imported and Fork Timeline preserve explicit user choice. Replace first checkpoints the local timeline. No background server sync. |
| 10.6 Mobile packages | Open | The browser PWA supports offline play. Native packaging, system sharing and suspension recovery remain open. |
| 10.7 Accessible courts | Completed | Device enables narrated play-by-play. Alt + P, arrow keys, Home, End and Escape navigate a live region and full transcript. Older results use available fields. |
| 10.8 Simulation profiling | Completed | profile11 times steps and elapsed runs. worker93 leaves existing film cuts on the UI thread. index11 builds and caches the selected season on demand. |
| 10.9 Beta rehearsal | Completed | First-season guides and verify98 support an opt-in local JSON download. No automated upload, names, notes or seeds. |
| 11.0 Platform review | Completed | Browser scope covers save recovery, conflict review, offline play, accessible possession logs and opt-in diagnostics. See 10.4 and 10.6 for outstanding distribution work. |
| 11.1 Footwork | Completed | hands11 and resolve11 use dominant and weak control, defender shading, hand bias and forced turnovers. Box scores track weak-hand losses. |
| 11.2 Shooting | Completed | Scoring and playmaking practice and session100 train catch-and-shoot, off-dribble pull-up and movement bonuses applied to the matching action. |
| 11.3 Interior game | Completed | Game Lab calls drop-step, hook, fade and kick-out reads. A second defender can help at the rim and is identified in the transcript. |
| 11.4 Off-ball reads | Completed | Opening and closing unit screen priorities influence shots. Screen assists are tracked separately from passing assists and contribute to development. |
| 11.5 Foul trouble | Completed | rot86 and lineup11 apply bench thresholds and disqualifications. resolve11 awards bonus free throws using quarter or college half counters. |
| 11.6 Possession playbooks | Completed | call8 and commit8 drive opening, second and late reads. Tape records seconds per read, time remaining and clock turnovers. |
| 11.7 Adaptive opponents | Completed | report11 decays opponent memory with a 90-day half-life. Game Lab previews pressure and a kick-out counter. |
| 11.8 Physical development | Completed | grow4 measures height velocity. Training workload modifies development and fatigue during growth spurts. |
| 11.9 Rehab | Completed | injury4, rehabDay101 and recovery11 record injury, clearance, setbacks and conditioning. Three selectable minutes ramps govern the return. |
| 12.0 Film | Completed | filmRoom6 and favorite6 link reads, passes, coverage, screens, fouls, lineups and final scores. Live logs retain all club possessions. Favorites survive season rollover. |
| 12.1 Neighborhood pathways / AAU and exposure | Completed | summer12 and travel12 run four summer dates, AAU invitations, family and sponsor costs and exposure changes. |
| 12.2 Scouting services | Completed | reports12 feeds offer4 with regional, national and analytics boards, bias, coverage uncertainty and class quotas. |
| 12.3 Academic eligibility | Completed | rules12, available and term12 check fictional regional and division GPA and credit requirements. Tutoring and repeat study address warnings. |
| 12.4 Recruiting visits | Completed | itinerary12 and visit12 track hosted and unofficial travel, speakers, minutes and commitment confidence over time. |
| 12.5 Scholarship ledger | Completed | seats12, enroll12 and compare8 itemize athletic seats, academic support, net fees, commitments and expiry. |
| 12.6 Junior college | Completed | graduation12 evaluates junior college film and credits. term12 tracks repeated coursework separately from competition and medical clocks. |
| 12.7 Portal | Completed | portal12 and reserve12 rank conditional offers. join rechecks eligibility, priority and expiry before a move. |
| 12.8 Brand and family / NIL | Completed | sign12 and endorse12 use nil102 market quotes, three payouts, goals, fees, family transfers, stress and chemistry. |
| 12.9 Coach carousel | Completed | Interview after the final, negotiate buyouts and follow successors through bench88 and promote88. move12 carries the coach and deputy to the next program. |
| 13.0 Tournament selection | Completed | field13, berth87 and finals87 compute a fictional NET-style résumé, automatic bids, the at-large cutoff and replacement order. |
| 13.1 Draft intelligence | Completed | inspect13 and scout86 charge for evaluations. report13 and board13 combine film, stock changes, positional need and uncertainty. |
| 13.2 Draft room | Completed | room13, select13 and exchange13 update club boards, contracts and the draft ledger after each selection. |
| 13.3 Pick protections | Completed | issue13 reserves original picks. room13 resolves top-two, lottery, unprotected and swap obligations once per year. |
| 13.4 Three-club trades | Completed | package86, hold89, triangle13 and consent13 validate all clubs and expire an incomplete deal without moving assets. |
| 13.5 Free agency | Completed | bid13 compares rival bids with the offer. fits13 and extension86 count future salary and options. renewDeal13 resolves options. |
| 13.6 Two-way contracts | Completed | assign13 and affiliate13 use permanent athlete IDs, calendar limits and unavailable86 to prevent double appearances. |
| 13.7 International registration | Completed | flight13, prepare86 and duty86 check fitness, deadlines, club release payments and exclusive international availability. |
| 13.8 Promotion and relegation | Completed | pyramid13 handles optional movement between levels 20–22. It preserves the club staff, financial obligations and continental eligibility. |
| 13.9 Ownership politics | Completed | vote13 funds projects by three-season bonds. fiscal13 and settle13 apply luxury tax, sharing and debt service at rollover. |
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
