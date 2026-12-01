# Official website development

## Reference assets

- `mockups/Blackbox Protocol_ Evolving Worlds.png` — approved landing page reference.
- `mockups/BLACKBOX OS Character Dashboard.png` — dashboard design reference, not evidence of a released application.
- `images/Blackbox Protocol_ Player’s Handbook Trio.png` — handbook artwork.
- `images/Grungy Blackbox Protocol Logo.png` — supplied brand artwork.
- `images/Crimson Dice and Aperture Emblem.png` — dice artwork.
- `images/favicon.png` — supplied favicon source.
- Corporate artwork: 15 other PNG files in images/.

Inventory verified by repository tree. Binary image retrieval failed; pixel dimensions, transparency and visual contents remain unverified. Do not claim pixel fidelity until the reference can be viewed.

## Design direction (provisional until visual verification)

Dark industrial black/gunmetal with crimson accents, high-contrast typography, responsive layout, original logo files unchanged. Homepage navigation: Home, The Game, Books, World, Software, Downloads, Community. Three separate interconnected games with evolving rules: Core (2026), Signal Lost, Dead Zone. Feature Player’s Handbook and Blackbox Character Creator; distinguish Blackbox OS dashboard mockup from released software.

## Implementation sequence

1. Verify source artwork visually, dimensions and transparency; identify missing wide hero and era illustrations.
2. Establish CSS design tokens and responsive homepage structure from approved mockup.
3. Build navigation, game overview, book and software sections. Avoid dead links and unverified release claims.
4. Add remaining pages and optimize derived web assets without changing originals.
5. Test keyboard navigation, contrast, mobile layouts, image loading and links.
6. Package production files only; exclude mockups, docs and repository metadata. Deploy to `public_html/blackboxprotocol-ttrpg.com/` after approval; verify HTTPS and redirects.

No live deployment authorized or performed. No framework or build dependency required for initial static site.
