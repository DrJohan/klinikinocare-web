# klinikinocare-web
## Website analytics

GitHub Pages supplies `VITE_GTM_CONTAINER_ID` in [.github/workflows/deploy.yml](.github/workflows/deploy.yml). Leave it empty locally unless testing with a separate container. The [shared loader](site/src/analytics.ts) runs on the homepage and BioWound in both languages only after analytics consent. Keep the separate booking, guide and staff pages outside this loader.

The [web container](https://tagmanager.google.com/#/container/accounts/6439775661/containers/328999012) uses one Google tag for GA4 stream `G-ZB2785554Z` and a GA4 event tag with event name `{{Event}}`. Do not add another page view tag or a direct Analytics script.

- Keep the `Clinic website events` trigger in sync with `ClinicEvent`. Use exact matches. The data layer fields are `site_language`, `placement` and `percent`. For language switches, the language is the destination.
- Measure contact interest with `whatsapp_click`, `call_click`, `directions_click` and `booking_click`. Booking clicks open the booking page. They do not confirm appointments. A service card WhatsApp click also records `service_interest`. Do not sum these with automatic GA4 `click` events.
- Keep GA4 email redaction and query parameter redaction for `text` enabled in the web stream to hide WhatsApp prefill text. Do not add form fields, patient identifiers or message content to events.

After changes, check both languages in a fresh session. Declining should load no Google tags. Allowing should load one container and send one page view. Check named events in Tag Assistant, then withdraw consent through Privacy settings and confirm tracking stops.
