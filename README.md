# SK Short Stays — Premium Editorial Website

A responsive, polished static website for SK Short Stays, Colombo 06. Built with HTML, CSS and vanilla JavaScript; no build step or framework required.

## Run locally

Open `index.html` in a modern browser, or run a local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Replace the logo

Place your own transparent PNG logo in the `assets` folder and name it exactly:

```text
assets/logo.png
```

The website references this exact path. Replace that file whenever you want to change the logo; no HTML or CSS edits are needed. If the file is missing, a simple SK text fallback appears.

## Included assets

All supplied property photographs are preserved in `assets/`. The website uses the actual supplied interior photos; replace them with your own updated property photographs using the same filenames if needed.

## Booking contact details

- WhatsApp / phone: +94 77 795 6449
- Secondary phone: +94 75 296 3460
- Daily rate displayed: LKR 12,000

Update the WhatsApp URL and phone links in `index.html` if these details change.

## Deploy

Upload the complete folder to Netlify, Vercel (static deployment), GitHub Pages, or any static web host. No build command is required; publish the project root.

## Notes

The exact street address, guest capacity, availability calendar and permission for event/reception hosting were not provided, so the website does not make claims about them.
