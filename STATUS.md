# Status

Updated 2027-01-01. Open work is in `TASKS.md`.

## Where things stand
- Live at https://magicalminishop.com; `main` deploys to GitHub Pages.
- A development-only advisory waits on a Vite major upgrade (issue #1).

## 2026-12-17 to 2026-12-21: octopus, shark and fish
- The octopus and a shark live in the wave divider at the top of the About section, as SVG pieces placed between the wave layers (`src/components/octopus/`, `src/components/shark/`).
- The shark is a vector trace of the owner's Procreate PSD (`shark.psd`): a gradient body and border with the white shines and the eye traced as shapes. The airbrushed texture is not kept. The source PSD stays with the owner, not in the repo.
- The shark's first swim is 5 minutes after the page loads, then every 5 minutes. Add `?shark` to the URL to loop it non-stop for testing. It is skipped for reduced motion.
- Clicking a shark fin makes it tip its nose up for about 2 seconds, then carry on swimming.
- Hovering a fish in the About section scoots the rest of its school away; clicking flips it (owner's request, 2026-12-21).

## 2027-01-01: mini magical pencils
- Added as a real listing by allie and maia. Ordering is still off (beta).
- Price stays $3.99 for now (owner, 2027-01-01).
- All three pictures are on Cloudinary, sent by the "Upload product images" workflow.
- `design/images/` has not been synced to Drive yet.
