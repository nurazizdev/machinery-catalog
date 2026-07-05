# RADIANS admin panel — how to use it

The admin panel lives at **yoursite.com/admin/** (add `index.html` at the end if your
browser shows a 404 — some hosts need that, some don't). It's built with
[Sveltia CMS](https://github.com/sveltia/sveltia-cms), a free tool that edits files
directly in your GitHub repo. There is no separate database — every product, photo, and
partner logo you manage through the admin panel is a real file in the
`nurazizdev/machinery-catalog` GitHub repository.

## One-time setup: create your login token

You log in with a GitHub **personal access token** instead of a traditional
username/password. Think of it as a long, secret password that only works for this one
purpose.

1. Go to GitHub → click your profile picture → **Settings** → **Developer settings**
   (bottom of the left sidebar) → **Personal access tokens** → **Fine-grained tokens**.
2. Click **Generate new token**.
3. Give it a name like `radians-admin`.
4. Under **Repository access**, choose **Only select repositories** and pick
   `machinery-catalog`.
5. Under **Permissions** → **Repository permissions**, set **Contents** to
   **Read and write**.
6. Generate the token and **copy it immediately** — GitHub only shows it once. Paste it
   somewhere safe (a password manager) until you've used it to log in.

You only need to do this once, unless the token expires (GitHub lets you set an
expiration date when creating it — pick something long, like 1 year, so you don't have
to repeat this often).

## Logging in day-to-day

1. Visit `/admin/` on the live site.
2. Click **"Sign In Using Access Token."**
3. Paste the token from the setup step.
4. You're in.

The admin panel is not linked from anywhere on the public site and is blocked from
search engines (`robots.txt`), so ordinary visitors won't stumble onto it — but without
a valid token, nobody can change anything even if they find the page.

## Adding a new product ("Uskuna")

1. In the left sidebar, click **"Uskunalar (UZ)"** (for the Uzbek version) — you'll add
   the Russian version separately in **"Оборудование (RU)"**, since the site keeps a
   fully separate file per language.
2. Click **New Uskuna**.
3. Fill in:
   - **Nomi** — the product name.
   - **Kategoriya** — pick from the dropdown (Packing machine, Filling machine, etc.).
   - **Qisqa tavsif** — a one-sentence summary shown on product cards.
   - **Asosiy rasm** — upload the main photo.
   - **Galereya rasmlari** — add one or more additional photos (click "Add" for each).
   - **Video** — optional; paste a YouTube link if you have a demo video.
   - **Texnik xususiyatlari** — click "Add" for each spec row (e.g. "Model" → "RS-280",
     "Kuchlanish" → "220 V").
   - **Tavsiya etilgan** — toggle on if this product should appear in the homepage
     "Featured" section.
   - **To'liq tavsif** — the longer description shown on the product page.
4. Click **Save** (top right), then **Publish**.
5. Repeat the same entry under **"Оборудование (RU)"** with the Russian text, using the
   **same filename/slug** so the two language versions stay linked. Sveltia will offer
   to reuse the slug automatically if you give it the same title pattern.

## Editing or deleting a product

Click the product in the collection list, make your changes, and hit **Save** →
**Publish**. To delete one, open it and use the delete option in the entry's menu
(usually the "…" or trash icon near Save). Remember to delete **both** the UZ and RU
versions so the two stay in sync.

**Changing a product's photo:** open the existing product and upload a new image into
the same **Asosiy rasm** (main photo) or **Galereya rasmlari** (gallery) field — it
replaces the old one. This works for any of the 76+ products already in the catalog,
not just new ones.

**Important:** the UZ and RU entries for the same product point at the *same* photo
file. Uploading a new photo in one language's entry does **not** automatically update
the other — you need to open the matching product under the other collection
("Uskunalar (UZ)" ↔ "Оборудование (RU)") and upload the same new photo there too,
otherwise the two language versions of the site will show different photos for the
same product. The field hints in the admin panel repeat this reminder.

Deleting a product removes its entry file but does **not** delete the photo it used
from the repository — Sveltia doesn't clean up media on delete. This is harmless (an
unused image just sits in the repo taking a little space) but if you want to tidy it up,
you can delete the leftover file from GitHub directly under
`src/assets/products/`.

## Finding a product among 76+

The product list is grouped by category by default, and you can also:

- Press **Ctrl+K** (or **Cmd+K** on Mac) anywhere in the admin panel to search across
  everything, or use the search box at the top of a collection's list to search by name.
- Use the **filter** dropdown above the list to jump straight to one category (or to
  just "Featured" products).
- Click a column header to **sort** the list by name, category, or featured status.

## Managing partner logos

Go to **"Hamkorlar / Партнёры"** in the sidebar. Each entry is just a name + logo image.
Add, edit, or delete the same way as products.

## Publishing = going live automatically

When you click **Publish**, Sveltia commits the change directly to the `main` branch on
GitHub. Your site host (Netlify) is already watching that branch — a push to `main`
triggers an automatic rebuild and redeploy, usually live within 1–3 minutes. You don't
need to touch any code or run any command.

**Before relying on this for real changes:** do one test end-to-end — add a throwaway
test product, confirm it appears on the live site after a couple of minutes, then delete
it from the admin panel and confirm it disappears too. That confirms your GitHub token
and Netlify's auto-deploy are correctly wired together.

## Live preview while editing

Opening a product now shows a preview pane with the name, category, photo, gallery,
specs, and description as you edit — useful for double-checking a photo looks right
before publishing, especially with 76+ products that can look alike in a plain list.
If the preview pane ever shows blank instead of the product details, it's just that
pane failing — it doesn't affect saving or publishing, which always work off the actual
form fields on the left.

## Known rough edge

Sveltia's image picker occasionally shows a "global assets" list instead of a live
preview thumbnail right after you upload a new photo for a product — this is a known
cosmetic quirk in the tool itself, not a sign that anything failed. The image still
saves and shows up correctly on the actual product page once published. If a photo ever
looks wrong after publishing, just re-open that product and re-upload the image.
