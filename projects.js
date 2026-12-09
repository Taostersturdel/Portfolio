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
   x, y     - size of the picture in the Highlights box, in grid
              units, the same as --x / --y on the Projects page
              (optional):
                x only    -> height follows the picture's shape
                y only    -> width follows the picture's shape
                x and y   -> picture is cropped to that shape
                neither   -> the box's default size (Index.css)
              e.g.  { src: "...", alt: "...", x: 6, y: 2 },

   This list does NOT put anything on the page by itself.
   It only feeds the Home page's Highlights box (see the
   comment above the Highlights grid in Index.html) and,
   if you choose to use it there too, the Projects page.
   ========================================================== */

const PROJECTS = [
    { src: "pics/placeholder.webp", alt: "Placeholder",
      caption: "Placeholder for Silvan Survivors" },

    { src: "pics/Power Ballad.png", alt: "Picture of Power Ballad",
      caption: "Power Ballad game" },

    { src: "pics/Scrum.png", alt: "Scrum Board",
      caption: "Scrum-board app", href: "https://scrum-board-website.vercel.app" },

    { src: "pics/spider grapple.png", alt: "Spider Grapple gameplay",
      caption: "Spider Grapple" },

    { src: "pics/fluffy schedule.png", alt: "Fluffy Schedule",
         caption: "Fluffy Schedule", href: "https://fluffy-schedule.vercel.app" },
];
