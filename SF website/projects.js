/* ==========================================================
   projects.js — the master list of your projects

   This is the ONLY file where you register a project so it
   can show up in the "Highlights" box on the Home page.
   Every page that uses this file links to it the same way:
       <script src="projects.js"></script>

   HOW TO ADD A PROJECT:
   Copy one line below and fill in your own values.

       { src: "pics/game.png", alt: "Screenshot of my game",
         caption: "Link", href: "https://github.com/you/game" },

   src      - path to the image (required)
   alt      - short description, for screen readers (required)
   caption  - text shown in the bottom-right corner (optional)
   href     - makes the tile a clickable link (optional)

   This list does NOT put anything on the page by itself.
   It only feeds the Home page's Highlights box (see the
   comment above the Highlights grid in Index.html) and,
   if you choose to use it there too, the Projects page.
   ========================================================== */

const PROJECTS = [
    // { src: "pics/example.jpg", alt: "Describe the project", caption: "Link", href: "https://example.com" },
    { src: "pics/power ballad.png", alt: "Power Ballad game", caption: "Link", href: "https://example.com" },
];
