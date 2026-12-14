(function () {
    var WA = "40700000000";

    document.querySelectorAll("[data-wa]").forEach(function (link) {
        var text = link.getAttribute("data-wa") || "";
        link.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
        link.target = "_blank";
        link.rel = "noopener";
    });

    var btn = document.getElementById("menu-btn");
    var nav = document.getElementById("nav");
    if (!btn || !nav) return;

    function setOpen(open) {
        nav.classList.toggle("is-open", open);
        btn.setAttribute("aria-expanded", open ? "true" : "false");
    }

    btn.addEventListener("click", function () {
        setOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            setOpen(false);
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") setOpen(false);
    });
})();
