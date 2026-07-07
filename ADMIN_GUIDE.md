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

## What's in the sidebar

- **Sozlamalar / Настройки** — site-wide settings: phone numbers, email, address, map
  link, social media links, the Telegram link used by every "Narx so'rash" button, and
  an optional announcement banner. Also holds the homepage "Nega aynan RADIANS?" text
  and the "Biz haqimizda" page's service/reason lists.
- **Uskunalar / Оборудование** — every product, one entry per product (see below).
- **Bosh sahifa banneri / Баннер на главной** — the homepage hero slideshow: photo or
  video background, headline, subtext, and button per slide.
- **Savol-javob / Вопрос-ответ** — the FAQ list.
- **Sohalar / Отрасли** — the "Qo'llanilishi" (applications) industry cards.
- **Hamkorlar / Партнёры** — partner logos shown near the bottom of the homepage.

## Adding or editing a product ("Uskuna")

Unlike before, **UZ and RU are edited in the same form** — no more duplicate entries.

1. Click **"Uskunalar / Оборудование"** in the sidebar, then **New Uskuna** (or click an
   existing product to edit it).
2. At the top of the entry, there's a **language switch (UZ / RU)**. Fields that are the
   same for both languages — category, photos, video, PDF, featured toggle — only need
   to be filled in **once** and apply to both automatically. Fields that need translating
   — name, short description, specs, full description — have their own text per language;
   switch the tab to fill in each one.
3. Fill in:
   - **Nomi / Название** — translatable, one per language.
   - **Kategoriya / Категория** — pick once, applies to both languages. This controls
     which menu section the product shows up in.
   - **Tavsiya etilgan** — toggle on to feature it on the homepage.
   - **Qisqa tavsif / Краткое описание** — translatable, one sentence for the card.
   - **Asosiy rasm / Главное фото** — upload once, used on both languages.
   - **Galereya / Галерея** — one or more extra photos, also shared across languages.
   - **Galereya videolari / Видео в галерее** — optional video file uploads, shown as
     extra slides after the photos in the gallery viewer (separate from the YouTube
     **Video** link below, which is a link, not an upload).
   - **Texnik xususiyatlari / Характеристики** — translatable label/value rows.
   - **To'liq tavsif / Полное описание** — translatable, the long page description.
   - **Video** and **Texnik varaq (PDF)** — optional, shared across languages.
4. Click **Save**, then **Publish**.

**Deleting** a product removes both language versions in one action (use the delete
option in the entry's menu). It does not delete the photo files from the repository —
those just sit unused, which is harmless.

## Finding a product among 76+

- Press **Ctrl+K** (or **Cmd+K** on Mac) to search across everything.
- Use the **filter** dropdown above the list to jump to one category or to "Featured."
- Click a column header to sort by name, category, or featured status.

## Managing photos

Every product's **Asosiy rasm** and **Galereya** fields open an image picker that shows
photos already in the catalog's photo folder, so you can reuse or replace one — you
don't have to remember file names. If a photo you expect to see doesn't show up in the
picker on first try, use the folder/album switcher inside the picker (it defaults to a
general "media" view; product photos live in their own folder) — this is a known
navigation quirk in the CMS, not a sign the photo is missing.

## Managing the homepage banner ("Bosh sahifa banneri")

Each slide has: a display order number, a headline + subtext + button text/link (all
translatable), a background photo, and an optional background video. If a video is set,
it plays instead of the photo (the photo is still used as the poster/first frame).
Reorder slides by changing the order number; delete a slide to remove it from rotation.

## Managing partner logos ("Hamkorlar")

Go to **"Hamkorlar / Партнёры."** Each entry is a name + logo image. Add, edit, or
delete the same way as products. Logos with a white background work fine — they're
shown inside a card, not directly on the page background.

## Managing site-wide settings ("Sozlamalar")

This section has three parts:

- **Aloqa va ijtimoiy tarmoqlar** — phone numbers, email, address, map link, and social
  media links. These feed the header, footer, and About/Contact pages everywhere at
  once — change a phone number here and it updates on every page. The announcement
  banner field here is optional; leave it blank and no banner shows above the header,
  fill it in for a temporary site-wide notice.
- **Bosh sahifa matnlari** — the 4 reasons shown in "Nega aynan RADIANS?" on the
  homepage. There must stay exactly 4 (their icons are fixed in the code).
  Text can be freely edited.
- **«Biz haqimizda» matnlari** — the service list and the "Nega aynan biz?" reason list
  on the About page. Add, remove, or reorder items freely — the page layout adjusts
  automatically.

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

Opening a product shows a preview pane with the name, category, photo, gallery, specs,
and description as you edit. If the preview pane ever shows blank instead of the
product details, it's just that pane failing — it doesn't affect saving or publishing,
which always work off the actual form fields on the left.

## Known rough edges

- Sveltia's image picker occasionally shows a "global assets" list instead of a live
  preview thumbnail right after you upload a new photo — this is a cosmetic quirk in the
  tool itself. The image still saves and shows up correctly once published.
- Large video uploads (tens of MB) through the browser can be slow on a poor connection.
  If a video upload seems stuck for more than a minute or two, refresh and try again on
  a better connection rather than waiting indefinitely.
