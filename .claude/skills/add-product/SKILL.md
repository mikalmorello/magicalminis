---
name: add-product
description: Add a new mini to the Magical Minis shop from photos - cutouts, Cloudinary upload, product data, checks and publish. Use when the owner sends product photos or asks to add a product.
---

# Add a product

## Check these first
| Needs | Check | If missing |
|---|---|---|
| Cloudinary key | GitHub repo secret `CLOUDINARY_URL` exists (the last run of "Upload product images" passed) | Owner adds it at repo Settings, Secrets and variables, Actions. Value from [API Keys](https://console.cloudinary.com/app/settings/api-keys): `cloudinary://KEY:SECRET@xttbohhz`. Never in chat or in the code. |
| Cloudinary site settings | `.env` has `VITE_IMAGE_PROVIDER=cloudinary` and `VITE_CLOUDINARY_CLOUD_NAME` | Copy from `.env.example` |
| Node (see `.nvmrc`) | `node -v` | `nvm use` |
| Background removal | installs into a scratch folder, not this project | `npm i @imgly/background-removal-node@1 sharp` |
| Shared standards | `~/Code/standards` is up to date | `git pull --ff-only` |

No secret yet: still add the product with a local `image` only (no `imageKey`, or the page says
"sample image"), and add a **You** task to `TASKS.md`.

## Ask the owner
Name, designer (`allie`, `maia`, `jack`, or a list for a collab), price, availability, and which photo
is the main one. Never guess these silently. Facts (dimensions, materials, ageGuidance, care,
description) are optional; do not invent them.

## Steps
1. Cut out up to three photos with `cutout.mjs` (names: `front` for the main one, then others).
2. Look at every cutout on a dark background. Thin or small items (loose pencils) get dropped by the
   model; mask those by difference from the backdrop instead.
3. Copy sources and cutouts to `design/images/products/<slug>/` and list them in `design/images/README.md`.
4. Upload: copy the cutouts to `uploads/products/<slug>/`, commit and push. The workflow uploads
   everything in `uploads/`. When each `https://res.cloudinary.com/xttbohhz/image/upload/products/<slug>/<name>`
   answers 200, mark it uploaded in the list, remove it from `uploads/`, and only then add `imageKey`.
5. Put a 900px copy of the main cutout in `src/assets/products/<slug>.png` (the local backup).
6. Add to `src/data/products.json`: `id` (the slug), `name` (lowercase), `price`, `variant`,
   `alignment`, `size`, `designer`, `tags`, `availability`, `addedAt` (today), `image`, `imageKey`,
   `images` (the extra views: `id` and `alt`). Do not change other products' layout settings.
7. The three latest by `addedAt` are the "new" ones; this is automatic.
8. `npm run build`, then look at the product page (phone and desktop), the list and the designer
   filter. No "sample image" label may show.
9. Commit (GitHub no-reply address) and publish as the standards and the owner's current rule allow.
