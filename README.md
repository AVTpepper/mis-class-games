# MIS Class Games

A playful, English-language library of games and learning activities for PYP 6. Students choose an activity from the homepage, then play on their classroom device. Current adventures include **The Midnight Museum**, a Halloween escape room, and **The Winter Market Rescue**, a five-station team mission.

- Website: https://avtpepper.github.io/mis-class-games/
- Repository: https://github.com/AVTpepper/mis-class-games
- Winter: https://avtpepper.github.io/mis-class-games/games/winter-market/
- Museum: https://avtpepper.github.io/mis-class-games/games/midnight-museum/
- [Museum classroom guide, teacher notes and answers](games/midnight-museum/README.md)
- [Design system, artwork and layout conventions](docs/design-system.md)

## Playing and local preview

No build step, accounts, database or runtime dependencies are required. Open the root `index.html` to browse the library offline, or use Node.js for a local preview:

```sh
node tests/server.cjs
```

Open http://127.0.0.1:4173/. The server also supports `/mis-class-games/` for checking the GitHub Pages repository prefix. It serves the homepage and files inside `assets/` and `games/`; future game directories work without changing the server.

The museum keeps its existing browser save keys, so progress from the old website is available at the new address on the same origin (`avtpepper.github.io`), browser and device. Its countdown keeps running while students visit the hub or close the tab. Each game owns its progress and teacher tools; the hub does not read or modify saves. Offline `file:` storage can vary by browser and is separate from hosted website storage.

## Adding an activity

From the live collection, open **Teacher tools: add a game** below the cards. Fill in the published game’s folder, title and description, then select **Prepare card**. Copy the generated entry, open the GitHub catalogue editor, paste above the final `];`, and commit to `main` (or merge a pull request). The form uses a local map cover by default; it doesn’t publish, collect data or store drafts. GitHub requires repository write access. To publish an entirely new game, first place its playable files in the repository as described below.


1. Put the playable activity in `games/<activity-id>/index.html`, keeping its scripts, styles and other game files alongside it.
2. Add a card illustration to `assets/` and an entry to the `activities` array in `catalogue.js`. Supply a unique `id`, `title`, `description`, relative `href`, `illustration` (`src` and `alt`), `type`, `subjects`, `duration` and `format`. Use the museum entry as an example. List only activities that are ready to play.
3. Give the activity an **All games** link to `../../index.html`. Keep navigation and assets relative so the site works under the repository prefix and from an extracted ZIP. Namespace new save keys by activity; leave the museum's existing keys unchanged.
4. Preview and test the activity, then commit and push. The catalogue renders its card automatically; deployment and packaging already include all files inside `games/` and `assets/`.

`hub.js` renders cards using the template in the root `index.html`. The root `styles.css` controls the year-round hub. `assets/theme.css` provides the shared Fraunces/DM Sans typography and playground palette; `assets/museum-art.js` provides original SVG artwork. Fonts and their licences are stored locally, so playing does not contact a font service. Use `npm run render:art` after changing the cover's source artwork.

Files inside `games/midnight-museum/` belong to the museum, with navy illustrated rooms, readable cream puzzle panels and a code-gated Teacher room. Long activities use normal page scrolling on short screens. That teacher gate is a classroom convenience; it is not secure authentication.

## Verification

Install Node.js and Microsoft Edge, then run:

```sh
npm ci
npm test
```

Playwright checks the museum's complete rescue, puzzles, Snake, lives, timer, saves, teacher test tabs and layouts, plus hub navigation, keyboard use, responsive exhibits, text contrast, touch targets, local fonts, reduced motion, catalogue expansion, old saves and repository-prefixed URLs. The first adventure and its play action must be visible in the initial viewport on a short Chromebook and a phone. On Windows the tests also create and extract the offline ZIP and play through its hub-to-museum navigation with local fonts.

The museum responsiveness audit checks every room and challenge at 11 phone, tablet and desktop sizes, including landscape touch layouts. Clock tests drag the native slider with a held mouse pointer and simulated fingers; additional checks cover control sizing, focus after reordering, and both arcade breaks.

## GitHub Pages

In repository **Settings → Pages → Build and deployment**, select **GitHub Actions**. Push to `main`, or manually run **Deploy classroom website**. The workflow publishes the root HTML/CSS/JS plus the complete `assets/` and `games/` directories. Check the deployment link in Actions; the expected homepage is https://avtpepper.github.io/mis-class-games/.

The repository was renamed from `AVTpepper/mis-halloween`. GitHub redirects the old repository address, but it does **not** automatically redirect the old Pages address. Replace classroom bookmarks, QR codes and shared links pointing at `https://avtpepper.github.io/mis-halloween/`.

Existing local clones should use:

```sh
git remote set-url origin https://github.com/AVTpepper/mis-class-games.git
```

The local checkout folder can keep its existing name.

## Offline ZIP

From the repository root on Windows:

```powershell
powershell -File scripts/package.ps1
```

Extract **all** of `artifacts/mis-class-games.zip` and open the extracted root `index.html`. The ZIP preserves the hub, catalogue, illustrations, game directories and documentation. JavaScript is required to play. The optional Google Forms costume vote still needs an internet connection; the museum itself runs offline. Generated ZIPs, extracted test copies and browser screenshots are ignored by Git.
