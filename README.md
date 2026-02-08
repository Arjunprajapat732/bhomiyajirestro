## Bhomiyaji Website (Static)

Clean, modern, mobile-friendly 3-page website:
- `index.html` (home)
- `menu.html`
- `contact.html`

### Update placeholders (important)

In **each page’s** `<body>` tag, update these:
- **Phone**: `data-phone="+91XXXXXXXXXX"`
- **WhatsApp**: `data-whatsapp="91XXXXXXXXXX"` (numbers only is best)
- **Google Maps link**: `data-map-url="..."`

Also replace the phone text shown on the page (example: `+91 XXXXX-XXXXX`) with your real number.

### Google Map Embed

The iframe is a placeholder (`src="about:blank"`). To embed a real map:
- Open Google Maps → Share → **Embed a map** → copy the iframe URL
- Paste it into the `iframe src` on `index.html` and `contact.html`

### Files / structure

```
bhomiyaji/
  index.html
  menu.html
  contact.html
  assets/
    css/styles.css
    js/main.js
    img/*.svg
  robots.txt
  sitemap.xml
```

### Run locally (XAMPP)

Place this folder under `htdocs` (already done), then open:
- `http://localhost/production-arjun/bhomiyaji/`

### Notes
- Uses Bootstrap 5 via CDN (fast + responsive).
- WhatsApp integration uses `wa.me` links.
- Mobile has a sticky bottom CTA bar for quick actions.
