# BK Custom Painting & Fine Finish — Website Mockup

A premium, mobile-first marketing site for a Wood River Valley painting & fine-finish
contractor. Built as a static site (no build step) so it's trivial to preview, host, or
hand off.

## Pages
- **index.html** — full homepage: hero, services, "why fine finish matters," service-area
  map, project gallery, estimate process, quote form, footer.
- **about.html** — story, stats, values, CTA.
- **contact.html** — contact details + estimate request form.

## Design direction
Mountain-craft / premium finish-work. Warm plaster, charcoal, deep mountain green, and
brass accents. Recurring material motifs do the storytelling instead of stock photos:
a paint-chip fan deck, a hand-painted hero panel, masking-tape callouts, CSS-built finish
"specimens," and a custom topographic map of the valley.

- **Type:** Fraunces (display serif), Hanken Grotesk (body), Spline Sans Mono (labels).
- **Palette:** `#F5EFE6` plaster · `#2B2A27` charcoal · `#4A5A48` green · `#B9894B` brass.

## Preview locally
Any static server works. From this folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/index.html
```

(You can also just double-click `index.html`, but a server matches production behavior.)

## Files
- `styles.css` — shared design system (tokens, components, motifs, responsive).
- `app.js` — nav scroll state, mobile menu, scroll reveals, specimen preview, demo form.
- No dependencies; fonts load from Google Fonts.

---

## ⚠️ Verify before launch (mockup placeholders)
This is a presentation mockup. Confirm the following before publishing live:

- **Phone number** — uses `(208) 481-1005` (most common across contractor profiles).
  Verify the correct line.
- **Email** — `hello@bkcustomfinish.com` is a placeholder.
- **Business / display name** — confirm exact legal vs. brand name.
- **Owner names** — none are published on the site yet; verify current ownership before
  adding any.
- **License #** — intentionally omitted. Add only if verified (e.g. Idaho RCE registration).
- **Reviews / claims** — none asserted. Don't add review counts or before/after claims
  without proof.
- **Project gallery** — uses honest "Project photo placeholder" finish panels. Swap in real
  job photography when available.
- **Years / service details** — "15+ years" reflects public profiles; confirm.
