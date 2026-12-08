# All Starr Electric & Solar website

The new website for **All Starr Electric & Solar LLC**, a family-owned electrical and solar contractor in California (license #1019048, 24/7 line (559) 676-5729).

It is a plain static site: HTML, CSS and a little JavaScript. There's nothing to install and no build step. Upload the files and it works.

## What's in here

| File or folder | What it is |
|---|---|
| `index.html` | The home page (Forest Green version) |
| `privacy.html` | Privacy page for the quote form |
| `style.css`, `js/` | Styles and scripts |
| `img/`, `fonts/` | Photos, logo, background art and self-hosted fonts |
| `renditions/` | All earlier design versions (open `renditions/index.html` for a menu): 1 dark original, 2 dark with info card, 3 light template, 4 sunrise, 5 editorial (detailed). They share the `img/` and `fonts/` folders |
| `netlify.toml` | Security headers and caching, used if you host on Netlify |
| `robots.txt`, `sitemap.xml`, `share.jpg`, favicons | Search engines, link previews, browser tab icon |

## Upload to GitHub (no command line)

1. Sign in at github.com and click **New repository**. Name it, for example, `allstarr-website`. Set it to Public or Private. Click **Create repository**.
2. On the new repo page, click **uploading an existing file**.
3. Unzip the download, open the folder, select **everything inside it** (not the folder itself) and drag it into the upload box. Hidden files like `.gitignore` and `.nojekyll` are optional.
4. Click **Commit changes**.

## Put it online

**Option A: Netlify (recommended, the quote form works here)**
1. At app.netlify.com choose **Add new site → Import an existing project → GitHub**, and pick the repo.
2. Leave the build command empty and the publish directory as `/`. Click **Deploy**.
3. Quote requests show up under **Site → Forms → quote**. Turn on email notifications there.
4. To use allstarrelectricandsolar.com, add it under **Domain management** and follow Netlify's DNS steps at the domain registrar.

**Option B: GitHub Pages (free, but the form can't send)**
1. In the repo, go to **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
2. The site appears at `https://<your-username>.github.io/<repo-name>/` after a minute or two.
3. GitHub Pages has no form handling. If someone submits the quote form there, the site tells them to call (559) 676-5729 instead. Use Netlify if the form needs to work.

## Editing

- **Words:** edit `index.html` in any text editor, or directly on GitHub (pencil icon).
- **Colors:** the variables at the top of `style.css` (`--night`, `--navy`, `--amber` and so on).
- **Photos:** replace files in `img/` with new ones of the same name, or add new ones and update the `src` in `index.html`.

## Still needed from the family

Service area or towns served, a business email, customer reviews, and the hours they want listed. None of these are on the site yet, and nothing was invented.
