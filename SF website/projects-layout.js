/* projects-layout.js — reads each picture's natural shape so
   media rows can scale it proportionally. Nothing to edit. */
document.querySelectorAll(".media-row .img-block img").forEach(function (img) {
    const row = img.closest(".media-row");
    const set = function () {
        if (img.naturalWidth && img.naturalHeight) {
            row.style.setProperty("--ratio", img.naturalWidth / img.naturalHeight);
        }
    };
    if (img.complete) set(); else img.addEventListener("load", set);
});
