document.addEventListener("contextmenu", function(e) {
    if (e.target.closest(".protected-image")) {
        e.preventDefault();
    }
});

document.addEventListener("dragstart", function(e) {
    if (e.target.closest(".protected-image")) {
        e.preventDefault();
    }
});
