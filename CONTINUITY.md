## Snapshot

The buildless portfolio opens at `portfolio-source/index.html`. The landing page has a steerable WebGL Graphite Prism banner (`portfolio-source/glass/`, mounted by `assets/liquid/motion.js`), profile photo, and shortcuts to the Terran Orbital role and Local LLM desk robot. Projects leads with the IMU gimbal and biomimetic chamber, followed by Oxiranyl and the maze robot. Coursework and the skills map share course records in `portfolio-source/assets/coursework.js`.

The CAD section loads a self-hosted Three.js bundle on demand. After editing `tools/cad/viewer.js`, run `npm ci && npm run build` in `tools/cad`. The static site serves the checked-in bundle.

Skills graph — permanent work in progress. Update evidence alongside résumé, project and course changes per `AGENTS.md`.

All 15 project reviews complete, including the washer hose fitting. Pedal audio remains open. Lint review complete. Three C excerpts, dimensional arithmetic, experimental rational storage and the MATH 543 link are live locally. The graph includes ORBIS, GD&T, Zemax OpticStudio and Jira. Reaction wheel portfolio review complete. Module testing succeeded and ORBIS analysis is ongoing.

Survival RPG includes three stories with 42 endings and a route diagram. Optional AI generation uses tools/rpg/serve.py on port 4173. Tested with a mocked response.

Desk robot review complete for now. The build is still an early prototype. The OLED preview follows the MicroPython drawing coordinates. Wi-Fi telemetry is disabled in the joystick loop. The enclosure and GTX 1050 Ti integration are in progress and planned, respectively.

See [SITE-INVENTORY.md](SITE-INVENTORY.md) for the 25 pages, skill evidence, curriculum and file list. Refresh it with the checklist when the public site changes. The CS 420 demo sources live in `tools/cs420/source/` outside the public directory.

## Done (recent)

- Oxiranyl review complete. Linked it to five skills. Distinguished the Rust desktop port from merged PR #2 and removed unmeasured performance claims.

- Expanded the rate table case study and linked multithreading as a software skill. Gyro time includes dwells, about 90 minutes to 30. IMU time savings remain unconfirmed.

- Added the pedal breadboard photo and retired three projects previously linked only through the skill map. The site has 15 project pages.

- Verified the public file inventory and moved C++ sources out of the deployment tree. Removed unlinked source media, old course material and obsolete visual styles. Retained four coursework pages. Other classes remain in the curriculum and skills map.
- Simplified project labels, actions and poster styling. Pedal and desk robot use the shared theme. Home has three scroll-responsive Prism scenes, with decorative optics on project and coursework pages.
- The user approved the biomimetic chamber, IMU gimbal, maze robot, Jeep mount, fin spar, foundry, actuator analysis, Claude SDK GUI, ME 314, MATH 543, CS 420/496 and curriculum.
- Glass is an independent Python harness in active development. Its portfolio demo uses dashboard screenshots and a local reproduction of the offline marker check.

## Working set

- `portfolio-source/index.html`
- `portfolio-source/assets/feature.css`
- `portfolio-source/styles/`
- `portfolio-source/assets/liquid/`
- `portfolio-source/assets/portfolio.css`
- `portfolio-source/assets/portfolio.js`
- `portfolio-source/projects/`
- `portfolio-source/classes/`
- `portfolio-source/demos/`
- `portfolio-source/assets/coursework.js`
- `portfolio-source/assets/skills.js`
- `portfolio-source/assets/curriculum.js`

## Receipts

- Local cleanup review loaded 28 pages and opened 47 skill dialogs in Firefox. Local file and section references resolved. Native C++ syntax checks passed. Emscripten was unavailable for a rebuild.
- 2026-11-29 — Opened the foundry card, verified the three photos at phone and desktop widths, opened the enlarged ingot photo, checked the return link, and confirmed the WebP copies carry no EXIF, XMP, or IPTC metadata.
- 2026-11-24 — Checked the landing banner, glass portrait frame, and current-work cards at desktop, tablet, and phone widths. Verified both quick links and the project return link.
- 2026-11-24 — Verified the biomimetic chamber leads Projects at phone, tablet, and desktop widths, including the case study link and return link. Checked its Featured label and glass artwork on phone and desktop.
- 2026-11-24 — Added the empty headlight opening and finished Jeep photos as metadata-free web copies and checked both links at phone width.
- 2026-11-24 — Matched 17 gimbal passages to the PDF and checked the revised page’s jump links, existing media, and phone-width layout.
- 2026-11-24 — Checked jump links, local references, and phone-width layout on the five PDF write-ups. Identified five Jeep and three gimbal images without matching originals.
- 2026-11-24 — Verified all four gimbal clips play, checked four sketch excerpts against their originals, and confirmed the mobile layout and GPS-free web copies.
- 2026-11-24 — Verified the Maze Car’s three photos, three excerpts against the original files, and the mobile code layout.
- 2026-11-24 — Verified date and skills metadata across all 19 cards and checked the layout at desktop and phone widths.
- 2026-11-24 — Verified all seven MATH 543 homework entries, 40 page references, assignment jump links, and the mobile layout.
- 2026-11-24 — Verified 24 new coursework asset URLs over localhost, all 11 coursework return targets, and browser Back and Back to coursework with the shared theme.
- 2026-11-24 — Verified the RPG key prompt, choice tree, replay, return links, and private-path exclusions with a mocked OpenAI response. No live credentials used.
- 2026-11-24 — Rebuilt all three engines and verified browser gameplay and calculations over localhost after removing the old split artifacts from the serving path. The in-app browser could not open a `file://` URL for direct verification.
- 2026-11-24 — Verified pet state changes and reset, grade averages and letter grades, schedule filtering, both navigation paths, and Blackjack after sharing the demo stylesheet.
- 2026-11-24 — Opened blackjack through Classes and Demos, verified the return links, and checked both navigation entries at 320 pixels.
