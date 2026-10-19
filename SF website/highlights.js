/* ==========================================================
   highlights.js — fills the Highlights box on the Home page

   Reads the PROJECTS list from projects.js, shuffles it, and
   drops the projects into the box with id="highlights". The
   box has a fixed size (set in Index.css) and the pictures are
   sized with the same --x / --y system as the Projects page.

   It then works out how many projects actually fit, using each
   picture's real size on screen, and re-checks whenever the
   window is resized.

     - No projects in projects.js  -> shows "No projects
       uploaded yet."
     - Every project fits with room to spare -> shows them
       all, then "...and more to come." in the empty space.
     - More projects than fit -> shows a random pick of as
       many as fit, no message.

   Nothing to edit here. Add projects in projects.js instead.
   ========================================================== */

(function () {
    const box = document.getElementById("highlights");
    if (!box) return;

    const projects = (typeof PROJECTS !== "undefined") ? PROJECTS.slice() : [];

    // Nothing to show at all
    if (projects.length === 0) {
        const msg = document.createElement("div");
        msg.className = "highlights-empty";
        msg.textContent = "No projects uploaded yet.";
        box.appendChild(msg);
        return;
    }

    // Shuffle (Fisher–Yates) so the pick changes each visit
    for (let i = projects.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [projects[i], projects[j]] = [projects[j], projects[i]];
    }

    // Build one tile per project. Sizing works like the Projects page:
    //   x only -> height follows the picture   y only -> width follows it
    //   x and y -> picture is cropped to that shape
    //   neither -> the box's default tile size (see Index.css)
    const tiles = projects.map(function (p) {
        const fig = document.createElement("figure");
        fig.className = "img-block";

        const hasX = p.x !== undefined && p.x !== null;
        const hasY = p.y !== undefined && p.y !== null;
        if (hasX) fig.style.setProperty("--x", p.x);
        if (hasY) fig.style.setProperty("--y", p.y);
        if (!hasX && !hasY) fig.classList.add("tile-default");

        const img = document.createElement("img");
        img.alt = p.alt || "";

        const cap = document.createElement("figcaption");
        cap.textContent = p.caption || "";

        if (p.href) {
            const a = document.createElement("a");
            a.href = p.href;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.style.display = "block";
            a.style.height = "100%";
            a.appendChild(img);
            a.appendChild(cap);
            fig.appendChild(a);
        } else {
            fig.appendChild(img);
            fig.appendChild(cap);
        }

        fig._img = img;
        fig._src = p.src || "";
        box.appendChild(fig);
        return fig;
    });

    // Works out how many tiles fit and shows only those
    function layout() {
        box.querySelectorAll(".highlights-more").forEach(function (n) { n.remove(); });

        // Show everything first so every tile can be measured
        tiles.forEach(function (t) { t.style.display = ""; });

        const boxW = box.clientWidth - 1;   // the box is 1px wider than its grid width
        const boxH = box.clientHeight;
        const tolerance = 1;                // forgives sub-pixel rounding

        let fit = 0;
        for (const t of tiles) {
            if (t.offsetTop + t.offsetHeight > boxH + tolerance) break;
            fit += 1;
        }
        if (fit === 0) fit = 1;             // always show at least one

        tiles.forEach(function (t, i) {
            t.style.display = i < fit ? "" : "none";
        });

        // Enough projects to fill the box -> no message
        if (fit < tiles.length) return;

        // Everything fit: use the empty space for the message
        const last = tiles[fit - 1];
        const gap = parseFloat(getComputedStyle(box).columnGap) || 0;
        const MIN_W = 100, MIN_H = 40;
        let left, top, width, height;

        // free space beside the last tile (its row isn't full)
        const besideLeft = last.offsetLeft + last.offsetWidth + gap;
        if (boxW - besideLeft >= MIN_W) {
            left = besideLeft;
            top = last.offsetTop;
            width = boxW - besideLeft;
            height = last.offsetHeight;
        } else {
            // otherwise a full-width strip under the last row
            const belowTop = last.offsetTop + last.offsetHeight + gap;
            if (boxH - belowTop < MIN_H) return;   // no room left
            left = 0;
            top = belowTop;
            width = boxW;
            height = boxH - belowTop;
        }

        const more = document.createElement("div");
        more.className = "highlights-more";
        more.textContent = "...and more to come.";
        more.style.left = left + "px";
        more.style.top = top + "px";
        more.style.width = width + "px";
        more.style.height = height + "px";
        box.appendChild(more);
    }

    // Read each picture's real shape (used when only x or only y is set),
    // then re-measure once it has loaded.
    tiles.forEach(function (fig) {
        const img = fig._img;
        const done = function () {
            if (img.naturalWidth && img.naturalHeight) {
                fig.style.setProperty("--ratio", img.naturalWidth / img.naturalHeight);
            }
            layout();
        };
        img.addEventListener("load", done);
        img.addEventListener("error", layout);
        img.src = fig._src;
        if (img.complete && img.naturalWidth) done();
    });

    layout();

    // Re-check whenever the box changes size (window resize, rotating a phone)
    if (typeof ResizeObserver !== "undefined") {
        new ResizeObserver(layout).observe(box);
    } else {
        window.addEventListener("resize", layout);
    }
})();
