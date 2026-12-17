# Shri Sudharsana Engineering Works

Static website for Shri Sudharsana Engineering Works, an electrical contracting company. The site is plain HTML, CSS and JavaScript. It does not use a framework, a database or a build step.

Open `index.html` for the homepage. About, Services, Projects and Contact live in the `pages` folder and share one header, footer, colour palette and typeface.

## 1. Run the website locally

From this folder, start a small local server:

```bash
python -m http.server 5500
```

Then open `http://localhost:5500`.

You can also double-click `index.html`. Relative links work that way. The enquiry form still will not send a message from a local preview. See section 7.

## 2. Replace the logo

1. Export a square logo, ideally at least 192 × 192 pixels.
2. Save it as `assets/logo/company-logo.png`.
3. Reload the site. The header and footer pick it up automatically.

The company name is set in the HTML beside the mark, so a symbol works better than a wide wordmark. If the file is missing, a mast mark is shown instead.

To use a different filename, SVG, or a hosted URL, change `images.logo` in `js/site-data.js`. A full `https://` address is accepted, which is how a later move to Cloudinary (or another image host) can be done without rewriting the pages.

## 3. Add or replace service images

Save photographs using these filenames:

| Service | File |
| --- | --- |
| High Mast Lighting | `assets/images/services/high-mast-lighting.jpg` |
| Highway and Road Lighting | `assets/images/services/highway-road-lighting.jpg` |
| Park and Street Lighting | `assets/images/services/park-street-lighting.jpg` |
| House and Building Wiring | `assets/images/services/house-building-wiring.jpg` |
| After-Sales Service | `assets/images/services/after-sales-service.jpg` |

Use a landscape image, about 1600 × 1000 pixels. JPEG or WebP is fine. If you change the filename or switch to a hosted URL, update `images.services` in `js/site-data.js`.

Until a photograph is added, the card shows a flat illustration and the label “Photograph to be added”. Update the `alt` text on the matching `<img>` in `index.html` and `pages/services.html` when you add a real photograph, so the description matches the picture.

The hero photograph works the same way. Save it as:

`assets/images/hero/highmast-hero.jpg`

A wide image around 1600 × 1280 pixels suits the hero frame. The path is `images.hero` in `js/site-data.js`.

## 4. Add project photographs

Project names, locations, categories, years, descriptions and image paths are all in the `projects` list in `js/site-data.js`. The homepage and the Projects page both read that list.

For each project:

1. Set `name`, `location`, `category` (`Government` or `Private`), `year` and `description`.
2. Save the photograph as the filename already in `image`, for example `assets/images/projects/project-01.jpg`.
3. Update `alt` so it describes that photograph.

Recommended size: about 1600 × 1200 pixels. The cards crop with `object-fit: cover` at a 4:3 ratio.

Current slots:

| File | Intended photograph |
| --- | --- |
| `project-01.jpg` | High mast lighting |
| `project-02.jpg` | Highway lighting |
| `project-03.jpg` | Street lighting |
| `project-04.jpg` | Park lighting |
| `project-05.jpg` | Building electrical works |
| `project-06.jpg` | Road lighting |

You can add another object to the `projects` array. Give it a new `image` path and a matching `fallback` only if you also add an illustration. A hosted image URL can be used in `image` instead of a local file.

Bracketed text such as `[Project name]` is a placeholder. Replace it with the confirmed project. Do not invent project names, locations or years.

## 5. Update contact details and figures

Edit `js/site-data.js`.

- `company.phone` — shown in the footer and on the contact panels. A real number becomes a telephone link.
- `company.email` — becomes an email link when it contains `@`.
- `company.address` — office address.
- `company.serviceArea` — currently “Tamil Nadu and other states”.
- `company.licence` — leave this as an empty string unless a licence or registration number should be published. It is hidden until a value is set.
- `stats` — the four figures under the hero. The same starting values are also written in `index.html` for visitors without JavaScript. Change both if you update a figure.

Keep `[PLACEHOLDER]` or an empty licence until the company confirms the detail. Do not invent phone numbers, addresses, registration numbers or statistics.

## 6. Deploy with GitHub and Netlify

The site is ready to deploy as a static folder. There is no build command.

1. Create a GitHub repository and push this project.
2. In Netlify, choose **Add new site** → **Import an existing project**, then select the repository.
3. Set the publish directory to `.` (the repository root). Leave the build command empty.
4. Deploy.

`netlify.toml` already sets the publish directory, security headers, and short addresses:

- `/about`
- `/services`
- `/projects`
- `/contact`

The navigation uses the real files (`pages/about.html` and so on), so the site also works locally. Both addresses work on Netlify.

After the live domain is known, replace `https://example.com` in:

- `robots.txt`
- `sitemap.xml`
- the canonical and Open Graph tags in each HTML page
- `siteUrl` and the structured-data `url` in `index.html`

In Google Search Console, add the live domain and submit `sitemap.xml`. This prepares the site for indexing. It does not guarantee a ranking.

## 7. Configure the enquiry form

The homepage and the Contact page each contain a form named `project-enquiry`. Both are marked for Netlify Forms (`data-netlify="true"`) and include a honeypot field named `bot-field`.

The form checks the fields in the browser:

- Name is required.
- Phone number must contain 10 to 13 digits.
- Email is optional, and is checked only when it is filled in.
- Type of work, project location and project details are required.

What it does **not** do: it does not pretend a local preview has delivered the message. On your computer, a valid form shows a notice that nothing was sent.

After the Netlify deploy:

1. Open the site on Netlify and submit a test enquiry.
2. In the Netlify dashboard, open **Forms**. `project-enquiry` should be listed. Netlify detects the form from the HTML at deploy time, so the form markup has to stay in the page source.
3. Open the form settings and add an email notification to the company inbox.
4. Confirm the test submission arrived.
5. If spam becomes a problem, turn on Netlify’s form spam filter. The honeypot is already in the markup.

Keep the field names the same on both forms (`name`, `phone`, `email`, `work-type`, `project-location`, `details`). Netlify treats them as one form.

Service pages link to the contact form with `?service=high-mast-lighting` (and the other service ids). That pre-selects **Type of work**.

## Folder structure

```
index.html
404.html
pages/
  about.html
  services.html
  projects.html
  contact.html
css/styles.css
js/main.js
js/site-data.js
assets/favicon.svg
assets/fonts/
assets/logo/company-logo.png          ← add the logo here
assets/images/hero/highmast-hero.jpg  ← add the hero photograph here
assets/images/services/               ← add service photographs here
assets/images/projects/               ← add project photographs here
assets/images/fallbacks/              ← illustrations used until photographs are added
robots.txt
sitemap.xml
netlify.toml
```

## Later image hosting

Page templates do not hard-code remote image addresses. Photograph paths live in `js/site-data.js`. Replacing a local path with a Cloudinary URL (or another `https://` image URL) switches that image without changing the layout. An admin area for uploads is not part of this version.
