document.addEventListener("DOMContentLoaded", function () {
    var searchInput = document.getElementById("pub-search");
    var clearBtn = document.getElementById("pub-search-clear");
    var yearButtons = Array.prototype.slice.call(document.querySelectorAll(".pub-year-btn"));
    var yearGroups = Array.prototype.slice.call(document.querySelectorAll(".pub-year-group"));
    var pubItems = Array.prototype.slice.call(document.querySelectorAll(".pub-item"));
    var emptyState = document.getElementById("pub-empty");
    var resetBtn = document.getElementById("pub-reset-btn");
    var countEl = document.getElementById("pub-visible-count");

    if (!pubItems.length) return;

    var activeYear = "all";
    var query = "";

    function applyFilters() {
        var visibleCount = 0;
        var q = query.trim().toLowerCase();

        yearGroups.forEach(function (group) {
            var groupYear = group.getAttribute("data-year");
            var groupVisible = 0;
            var items = Array.prototype.slice.call(group.querySelectorAll(".pub-item"));

            items.forEach(function (item) {
                var yearMatch = activeYear === "all" || groupYear === activeYear;
                var haystack = item.getAttribute("data-search") || "";
                var queryMatch = !q || haystack.indexOf(q) !== -1;
                var show = yearMatch && queryMatch;
                item.style.display = show ? "" : "none";
                if (show) {
                    groupVisible += 1;
                    visibleCount += 1;
                }
            });

            group.style.display = groupVisible > 0 ? "" : "none";
        });

        if (countEl) {
            countEl.textContent = visibleCount;
        }
        if (emptyState) {
            emptyState.classList.toggle("is-visible", visibleCount === 0);
        }
        if (clearBtn) {
            clearBtn.classList.toggle("is-visible", query.length > 0);
        }
    }

    if (searchInput) {
        searchInput.addEventListener("input", function (event) {
            query = event.target.value || "";
            applyFilters();
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener("click", function () {
            query = "";
            if (searchInput) {
                searchInput.value = "";
                searchInput.focus();
            }
            applyFilters();
        });
    }

    yearButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            activeYear = btn.getAttribute("data-year") || "all";
            yearButtons.forEach(function (b) {
                var isActive = b === btn;
                b.classList.toggle("is-active", isActive);
                b.setAttribute("aria-pressed", isActive ? "true" : "false");
            });
            applyFilters();
        });
    });

    if (resetBtn) {
        resetBtn.addEventListener("click", function () {
            activeYear = "all";
            query = "";
            if (searchInput) searchInput.value = "";
            yearButtons.forEach(function (b) {
                var isAll = b.getAttribute("data-year") === "all";
                b.classList.toggle("is-active", isAll);
                b.setAttribute("aria-pressed", isAll ? "true" : "false");
            });
            applyFilters();
        });
    }

    var toggles = Array.prototype.slice.call(document.querySelectorAll(".pub-abstract-toggle"));
    toggles.forEach(function (toggle) {
        toggle.addEventListener("click", function () {
            var item = toggle.closest(".pub-item");
            if (!item) return;
            var expanded = item.classList.toggle("is-expanded");
            toggle.textContent = expanded ? "Show less" : "Read full abstract";
            toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
        });
    });
});