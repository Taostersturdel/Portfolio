/* ==========================================================
   highlights.js — fills the Highlights box on the Home page

   Reads the PROJECTS list from projects.js and drops a random
   selection into the box with id="highlights", stacked full
   width, until it runs out of room (5 rows tall) or runs out
   of projects.

     - No projects in projects.js  -> shows "No projects
       uploaded yet."
     - Some projects, but not enough to fill the box -> shows
       everything it has, then "...and more to come."
     - Enough projects to fill the box -> shows a random pick,
       no message.

   Nothing to edit here. Add projects in projects.js instead.
   ========================================================== */

(function () {
    const BOX_HEIGHT = 5;      // matches --y on #highlights in Index.html
    const box = document.getElementById("highlights");
    if (!box) return;

    const projects = (typeof PROJECTS !== "undefined") ? PROJECTS.slice() : [];

    // Nothing to show at all
    if (projects.length === 0) {
        const msg = document.createElement("div");
        msg.className = "highlights-empty";
        msg.style.setProperty("--x", 3);
        msg.style.setProperty("--y", BOX_HEIGHT);
        msg.textContent = "No projects uploaded yet.";
        box.appendChild(msg);
        return;
    }

    // Shuffle (Fisher–Yates) so the pick changes each visit
    for (let i = projects.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [projects[i], projects[j]] = [projects[j], projects[i]];
    }

    // Each project tile is full-width (3 units) and 1 unit tall.
    // Stack tiles until the box is full or we run out of projects.
    let rowsUsed = 0;
    let shown = 0;
    for (const p of projects) {
        if (rowsUsed >= BOX_HEIGHT) break;

        const fig = document.createElement("figure");
        fig.className = "img-block";
        fig.style.setProperty("--x", 3);
        fig.style.setProperty("--y", 1);

        const img = document.createElement("img");
        img.src = p.src || "";
        img.alt = p.alt || "";
        fig.appendChild(img);

        const cap = document.createElement("figcaption");
        cap.textContent = p.caption || "";
        fig.appendChild(cap);

        if (p.href) {
            const a = document.createElement("a");
            a.href = p.href;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.style.display = "block";
            a.style.height = "100%";
            a.appendChild(img);
            a.appendChild(cap);
            fig.innerHTML = "";
            fig.appendChild(a);
        }

        box.appendChild(fig);
        rowsUsed += 1;
        shown += 1;
    }

    // Didn't have enough projects to fill the box
    if (shown < projects.length || rowsUsed < BOX_HEIGHT) {
        if (rowsUsed < BOX_HEIGHT) {
            const more = document.createElement("div");
            more.className = "highlights-more";
            more.style.setProperty("--x", 3);
            more.style.setProperty("--y", BOX_HEIGHT - rowsUsed);
            more.textContent = "...and more to come.";
            box.appendChild(more);
        }
    }
})();
