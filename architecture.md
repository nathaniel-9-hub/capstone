# Architecture & Design

## Project architecture

- **Application:** Static, multi-page website served from the project root; no server-side data, authentication, database, payments, delivery workflow, or form submission.
- **Pages:** `index.html` (Home) and `shop.html` (Shop & Visit), linked through shared navigation and footer links.
- **Styles:** One external stylesheet at `styles.css`.
- **Interactions:** One shared `script.js` provides an accessible mobile navigation toggle and department filters for clearly labeled example cards.
- **Assets:** Project-owned copies in `images/`; the supplied Shoprite collage is preserved and captioned as an unverified reference image. One generic generated hero uses the supplied collage only as a broad visual reference and does not reproduce brand signage or claims.
- **Routes:** `manus-routes.json` lists the two HTML routes for preview tooling.
- **Runtime:** Managed static preview on port 3000; no public deployment is requested.

## Design direction

Three possible aesthetics were considered; the selected direction was sampled from a low-probability tail as required by the design workflow:

1. **Market-day editorial:** warm, tactile color, expressive food photography, and generous editorial typography (**0.08**).
2. **Modern neighborhood grocer:** clear wayfinding, crisp red accents, and direct location-first content (**0.06**).
3. **Premium supermarket catalogue:** restrained neutral cards, product-led layouts, and minimal ornament (**0.07**).

### Selected: Market-day editorial

- **Design movement:** Contemporary food-editorial design with a neighborhood market warmth.
- **Core principles:** Make the Kumasi location easy to find; treat sample content honestly; use food photography as atmosphere rather than evidence of local stock; keep navigation readable and mobile-first.
- **Color philosophy:** Deep leafy green anchors the local grocery theme, warm cream keeps longer text comfortable, and a restrained red nods to the familiar retail context without imitating an official brand system.
- **Layout paradigm:** Offset editorial hero and asymmetric information bands, followed by compact responsive department/product grids.
- **Signature elements:** Small uppercase location markers; rounded cream cards with green keylines; a clear, high-contrast student-concept notice.
- **Interaction philosophy:** Lightweight controls with immediate visible state and accessible labels; no account or transaction expectations.
- **Animation:** Short menu/filter transitions only; honor reduced-motion preferences.
- **Typography:** System sans-serif for interface and body text, paired with a confident Georgia-style serif display face for editorial headings.
- **Brand essence:** A student-made local visit guide for grocery shoppers looking for the Kumasi City Mall location; not an official Shoprite service. Personality: welcoming, practical, transparent.
- **Brand voice:** Friendly, specific, and careful about what is verified. Example: “A little easier to find your next shop.” “Plan a visit to Asokwa—check details with the store before you go.”
- **Wordmark & mark:** A simple green location-pin/leaf motif and typographic “Kumasi City Mall” identifier; “Shoprite” appears only as the location subject, not a copied logo.
- **Signature color:** Leaf green, balanced with warm cream and a modest red accent.
