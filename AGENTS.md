# Portfolio maintenance

## Skills graph — permanent work in progress

Whenever you add, revise, rename or remove a project, demo or course, update its skill evidence in the same change. Also sync confirmed résumé skills and work experience with the graph as they are reviewed. Distinguish familiarity from applied experience and publish only the approved résumé PDF linked from Contact.

- Review the skill panels in `portfolio-source/index.html`. Link relevant skills directly to the work, prefer existing nodes and remove stale references. Add a node when the work demonstrates a distinct new skill.
- Keep course associations in `portfolio-source/assets/coursework.js` so the curriculum and graph stay linked both ways. Keep personal projects separate from course records.
- Preserve Kyler’s self-assessed ratings. Base skill claims on the work shown and distinguish prototypes or simulations from implemented features.
- Check the affected skill dialogs and their links. When adding nodes, check branch spacing at phone and desktop widths.

Individual reviews can be complete. Keep the graph itself marked as ongoing in `PORTFOLIO-CHECKLIST.md` and `CONTINUITY.md`.

## GitHub Pages
Pushes to main deploy the reviewed contents of portfolio-source. Run `python3 tools/pages/package.py "$(mktemp -d)/site"` before pushing. GitHub Actions runs after a push, so a failed deploy cannot hide a file already committed to this public repository.
Review each new file and changed download for credentials, private paths, GPS metadata, visible personal details and embedded files. Update only its line in tools/pages/public-files.txt. Use the SHA-256 digest from `sha256sum`, two spaces and the path relative to portfolio-source. Use `text` instead of a digest only for editable HTML, CSS or JavaScript. Keep generated bundles pinned. Keep private drafts, LaTeX sources and all other résumés outside the repository.
