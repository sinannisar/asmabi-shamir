# Nikah invitation · Netlify-ready

A standalone, dependency-free invitation site. Open `index.html` locally, or deploy this entire folder to Netlify by dragging `netlify-ready` into the Netlify deploy area. No build command, backend, database, API key, or package installation is required.

## Personalize the invitation

Open `script.js` and edit the `invitation` object at the top:

- `names`, `parents`, `familyLine`, `message`: couple, parentage, and invitation wording.
- `weddingDate`: confirmed date/time in ISO 8601, including the venue timezone offset. The countdown becomes a graceful post-wedding message after the date.
- `dateLabel`, `timeLabel`: display-friendly date and time for the cover.
- `venueName`, `address`, `events`: Nikah, reception, and any other functions. Add or remove event objects as needed.
- `mapsUrl` and each event's optional `mapUrl`: direct Google Maps links. `mapEmbedUrl` controls the clickable map preview in the venue section.
- `musicSrc`: optional path to a locally hosted MP3, such as `assets/music/celebration.mp3`. Music is never played automatically; the accessible play/pause control appears only when a source is configured.

Update the title and description in `index.html` after changing the names. For WhatsApp/social previews, replace the `og:image` and `twitter:image` values with the full public URL to the preview image after you choose a domain, and update its title and description there too. Replace `assets/invitation-preview.png` with a custom 1200 × 630 share preview if desired. Use confirmed event information only.

## Files

- `index.html` — document, search/social metadata, page structure.
- `style.css` — responsive ivory, champagne, emerald and gold invitation styling.
- `script.js` — editable content, countdown, map directions, WhatsApp share and optional user-controlled audio.
- `assets/` — local favicon and PNG share preview; `music/` and `fonts/` are ready for optional files.

Google Fonts are an optional enhancement; the invitation has Georgia/system fallbacks and remains usable offline.
# wedding-invitation
