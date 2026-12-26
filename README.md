# CASI TMU website

A static, responsive, GitHub Pages-ready redesign of the Canadian Aeronautics and Space Institute chapter at Toronto Metropolitan University. All website assets are local, and there are no npm dependencies, API keys, paid add-ons, or remote image hotlinks. The final design has a white/off-white visual system, navy text, gold accents, real event imagery, and a dark cinematic launch sequence.

## Preview locally

1. Unzip the package.
2. Open `index.html` in a modern browser, or run `python3 -m http.server 8000` inside the unzipped directory and visit `http://localhost:8000`.
3. Use the navigation to test the event filters, team search and member profiles, conference archive, gallery/lightbox, the contact page, and the scroll-controlled launch. The launch is a lightweight, image-based illustration composed from two original rocket renders with CSS motion and a simulated engine glow. As the rocket exits, a Canvas-based trail of particles spirals into the actual CASI crest, which remains in view as the background returns to white and the events section scrolls in. The animation is not live tracking or a freely rotatable CAD model. Desktop visitors can skip the animation; mobile and reduced-motion visitors get a still image and direct access to the content.

## Publish on GitHub Pages

The generated HTML can be published directly, without a build workflow.

1. Back up the current CASIAero/Website repository (commit it or create a backup branch) before replacing the existing content. Review these files in a new branch if desired.
2. Copy the files in this ZIP's root (including `index.html`, `assets/`, and `.nojekyll`) into the root of the target repository. Do not upload the enclosing ZIP itself. Leave unrelated repository history and settings intact.
3. Commit and push the files to the branch selected for GitHub Pages. Under repository **Settings → Pages**, select **Deploy from a branch**, the intended branch, and `/ (root)`. If the existing repository uses another deployment workflow, check it before changing the source.
4. When deployment completes, open `https://casiaero.github.io/Website/` and verify navigation, photographs and links. (If you deploy to a different account or repository, edit `site_url` in `site-data.json` and run `python3 build.py` before pushing.)
5. The `404.html` page supports missing URLs. Internal links are relative so the site can run from a repository subpath or the root of a custom domain.

No domain purchase or GitHub administrator changes have been performed by this package.

## Custom domain: casitorontomu.ca (after registration)

The site currently uses the existing GitHub Pages URL in its canonical links and sitemap. Only use the custom domain once the domain is registered and CASI controls its DNS.

1. Confirm domain availability and register `casitorontomu.ca` with a registrar that supports `.ca` domains.
2. Follow GitHub's domain verification instructions and verify domain ownership in GitHub. Add the custom domain under the repository's **Settings → Pages → Custom domain** before configuring DNS. Keep GitHub's generated CNAME file in the publishing branch if branch publishing creates it.
3. Configure the DNS records for the apex domain and `www` subdomain using GitHub's current official instructions. Avoid conflicting records and wildcard records. Wait for DNS propagation and GitHub's certificate checks. Enable **Enforce HTTPS** once available.
4. Edit `site_url` in `site-data.json` to `https://casitorontomu.ca/` then run `python3 build.py` and push the regenerated files. The HTML canonical URLs, sitemap, JSON-LD and social preview image URLs will then point at the new domain.
5. Verify both `https://casitorontomu.ca/` and `https://www.casitorontomu.ca/` work as intended, and verify all navigation and images.

Official GitHub reference: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## Search visibility

- Unique HTML titles and descriptions, semantic static content, accessible navigation, canonical URLs, Open Graph/Twitter preview metadata, Organization JSON-LD, `sitemap.xml`, and `robots.txt` are included.
- In Google Search Console, add the actual public website URL as a property, verify ownership with an approved method, then submit the publicly accessible `sitemap.xml`. Request indexing of the main pages. On the existing GitHub Pages project, submit `https://casiaero.github.io/Website/sitemap.xml`; after switching domains, submit `https://casitorontomu.ca/sitemap.xml`.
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
