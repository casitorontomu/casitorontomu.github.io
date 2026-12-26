# CASI TMU | Aerospace & Space Institute Website Redesign

A static, responsive, GitHub Pages-ready redesign of the Canadian Aeronautics and Space Institute chapter at Toronto Metropolitan University. All website assets are local, and there are no npm dependencies, API keys, paid add-ons, or remote image hotlinks. The final design has a white/off-white visual system, navy text, gold accents, real event imagery, and a dark cinematic launch sequence.

## Project overview

**Redesign lead:** Toqa Alshwatreh — Website Manager, CASI TMU (2026–2027)

**Intended public website:** [casitorontomu.github.io](https://casitorontomu.github.io/) (pending deployment and confirmation of GitHub organization availability).

The project preserves the chapter’s existing public information and reorganizes it around a visual, event-focused experience. Toqa directed the design and content decisions, with AI-assisted development of the website and its conceptual rocket artwork. CASI TMU and the original creators are credited for the chapter branding, biographies and event imagery.

### Highlights

- Continuous-scroll cinematic rocket sequence: solid render, engineering wireframe, launch, and exhaust particles forming the actual CASI crest.
- Six event records, a historical conference archive, 17 executive profiles, and 15 event photographs.
- Responsive layout, event filters, searchable people directory, keyboard-accessible gallery, LinkedIn profiles and contact shortcuts.
- Accessible reduced-motion treatment and a skip-animation control.
- SEO metadata, canonical URLs, social-sharing previews, sitemap, and structured organization data.

**Technology:** HTML5, CSS3, JavaScript, Canvas 2D, local WebP images, and a Python standard-library build script. No package installation or paid hosting required.

## Preview locally

1. Unzip the package.
2. Open `index.html` in a modern browser, or run `python3 -m http.server 8000` inside the unzipped directory and visit `http://localhost:8000`.
3. Use the navigation to test the event filters, team search and member profiles, conference archive, gallery/lightbox, the contact page, and the scroll-controlled launch. The launch is a lightweight, image-based illustration composed from two original rocket renders with CSS motion and a simulated engine glow. As the rocket exits, a Canvas-based trail of particles spirals into the actual CASI crest, which remains in view as the background returns to white and the events section scrolls in. The animation is not live tracking or a freely rotatable CAD model. Desktop visitors can skip the animation; mobile and reduced-motion visitors get a still image and direct access to the content.

## Publish on GitHub Pages

This package is configured for the branded organization website **https://casitorontomu.github.io/**. The generated static files can be published directly; no build workflow, separate domain registration, CNAME file or purchase is needed.

1. With chapter approval, create or obtain access to a GitHub organization named `casitorontomu` if that name is available. Use the free plan and add a second authorized CASI administrator for continuity.
2. In that organization, create a **public** repository named exactly `casitorontomu.github.io`.
3. Extract this ZIP and upload its root contents into that repository, including `index.html`, `assets/` and the hidden `.nojekyll` file. Do not upload the enclosing ZIP itself.
4. Commit the files on the `main` branch. Open repository **Settings → Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`. Save.
5. When deployment succeeds, verify the public website and all navigation at https://casitorontomu.github.io/. Enable HTTPS if an option is presented.
6. For the developer’s portfolio, maintain a personal repository named `CASI-TMU` containing the same approved source, with the branded live URL and project credit in its README. Pin the portfolio repository to the personal GitHub profile. Do not enable Pages on the personal copy; the branded site should be the canonical public website. Ensure commits are associated with the developer’s GitHub account.

The old CASIAero/Website repository is a separate site; do not delete or overwrite it until CASI approves any migration. Once the new site is live, coordinate a link or redirect from the old address, and update the chapter’s official social profiles where authorized.

If the organization name is unavailable, choose an approved alternate brand, update `site_url` in `site-data.json`, and rerun `python3 build.py` before deploying elsewhere.

GitHub reference: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

No account creation, deployment, domain purchase or GitHub administrator changes have been performed by this package.

## Custom domain: casitorontomu.ca (after registration)

The site is configured for the intended branded GitHub Pages address, https://casitorontomu.github.io/. A custom domain is optional for the future; no purchase is required for the current plan. Only use a custom domain once CASI owns it and controls its DNS.

1. Confirm domain availability and register `casitorontomu.ca` with a registrar that supports `.ca` domains.
2. Follow GitHub's domain verification instructions and verify domain ownership in GitHub. Add the custom domain under the repository's **Settings → Pages → Custom domain** before configuring DNS. Keep GitHub's generated CNAME file in the publishing branch if branch publishing creates it.
3. Configure the DNS records for the apex domain and `www` subdomain using GitHub's current official instructions. Avoid conflicting records and wildcard records. Wait for DNS propagation and GitHub's certificate checks. Enable **Enforce HTTPS** once available.
4. Edit `site_url` in `site-data.json` to `https://casitorontomu.ca/` then run `python3 build.py` and push the regenerated files. The HTML canonical URLs, sitemap, JSON-LD and social preview image URLs will then point at the new domain.
5. Verify both `https://casitorontomu.ca/` and `https://www.casitorontomu.ca/` work as intended, and verify all navigation and images.

Official GitHub reference: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## Search visibility

- Unique HTML titles and descriptions, semantic static content, accessible navigation, canonical URLs, Open Graph/Twitter preview metadata, Organization JSON-LD, `sitemap.xml`, and `robots.txt` are included.
- In Google Search Console, add the actual public website URL as a property, verify ownership with an approved method, then submit the publicly accessible `sitemap.xml`. Request indexing of the main pages. For the branded GitHub Pages website, use the URL-prefix property `https://casitorontomu.github.io/`, verify ownership via Google’s supplied HTML file uploaded to the publishing root, submit `https://casitorontomu.github.io/sitemap.xml`, and request indexing of the homepage. Keep the verification file. If you later use a custom domain, update the Search Console property and sitemap accordingly.
- Link the official website from the CASI Instagram/LinkedIn accounts and relevant TMU/CASI listings where permitted. Search indexing and ranking are not immediate or guaranteed.

## Maintaining the content

Change public-facing information in `site-data.json`, then run `python3 build.py`. Commit both the data and generated files to publish changes. Python 3's standard library is sufficient.

- `members`: update name, role, group, program, biography and LinkedIn URL. Image ID corresponds to `assets/team/<id>.webp`; the original team graphics are used as CSS-cropped portraits ; individual LinkedIn profiles are the only external buttons in the profile dialogs. 16 member LinkedIn URLs are included; Pavana Raveendran’s link is pending confirmation. Position and zoom can be adjusted with `pos` and `size`.
- `events`: archived events. Update the event category, date, description, location, image and link. The gallery images and specific conference archive are defined in `build.py`.
- `upcoming`: empty until dates are confirmed. For a new event, add a record such as the following **example only** (replace every example value with confirmed information; do not publish the example):

```json
{
  "title": "Confirmed event title",
  "start": "2027-02-15T18:00:00-05:00",
  "date_label": "February 15, 2027 · 6:00 PM ET",
  "location": "Confirmed event venue",
  "description": "Confirmed event description",
  "registration_url": "https://example.com/confirmed-registration"
}
```

The build shows future-dated events with live countdowns on Home and Events. Rerun the build after an event finishes and move its information into the archive. The countdown stops at event time. No placeholder event or fabricated date is displayed in the delivered site.

## Pages

- `index.html`: home, mission, all six event records, all 17 executive profiles, all 15 event photos and contact links, in a single continuous scroll.
- `events.html`: archive, announcement links and filters.
- `conference.html`: historical Beyond Earth conference, original published program, listed attending organizations, case competition details and conference photos.
- `team.html`: all 17 current executive profiles with search and department filter; historical roster from the prior public site in an expandable archive.
- `gallery.html`: 15 event photographs with filtering and keyboard-capable lightbox.
- `contact.html`: chapter email with copy button, Instagram, LinkedIn, Linktree, and inquiry-specific email links.
- `404.html`: missing page.

The original March 2026 registration and ticket links were intentionally removed as active calls to action because the event is past. Historical reference: the original case competition form was https://docs.google.com/forms/d/e/1FAIpQLSc7odIvGEUYF_u9AE1g5KDNSS5mDM4YEXiLrNs0VT9TYgayig/viewform and ticket link was https://checkout.square.site/merchant/068C0Y8F0SVH6/checkout/VHGKIBNIILJZZYGWH7LW42TJ. Do not advertise those expired links for a new event.

## Assets and privacy

The CASI TMU logo, public team-introduction graphics and event photos were supplied by the chapter's website manager. Images are local WebP files for efficient delivery. The submitted roster's individual student email addresses, operations spreadsheets, attendee lists, finance documents, and private administrative files are excluded. Only the official chapter contact email is displayed. Before publication, confirm that the chapter has permission to publish all selected photos and member biographies. The original conference company list is presented as a historical list rather than claiming current sponsorship. Typeface licenses are in `assets/fonts/`. The original conceptual rocket artwork in `assets/rocket/` is generated for this website and is decorative, not an image of a real CASI project or mission.

## Before publishing

- Confirm all member names, positions, bios and individual LinkedIn links with the executive team.
- Confirm upcoming event dates and official registration URLs. No 2027 schedule was supplied, so announcements currently link to Instagram.
- Review images and obtain relevant publication permissions.
- Check responsive layouts at phone, tablet and desktop widths. The desktop homepage launch, contact page, copy-email confirmation, team search and LinkedIn-only modal, and gallery filters and photo viewer were verified in a live preview. Responsive and reduced-motion CSS is included; complete phone and tablet browser testing remains a pre-publication check.
