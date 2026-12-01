document.addEventListener("contextmenu", function(e) {
    if (e.target.closest("img")) {
        e.preventDefault();
        return false;
    }
});

document.addEventListener("dragstart", function(e) {
    if (e.target.closest("img")) {
        e.preventDefault();
    }
});
