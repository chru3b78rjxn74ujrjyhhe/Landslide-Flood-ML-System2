// dashboard.js — Global UI + Helpers

(function () {

    // ------------------------------
    // DOM Ready Handler
    // ------------------------------
    function onReady(fn) {
        if (document.readyState === "complete" ||
            document.readyState === "interactive") {
            setTimeout(fn, 1);
        } else {
            document.addEventListener("DOMContentLoaded", fn);
        }
    }

    // ------------------------------
    // RISK BOX COLORING
    // ------------------------------
    function setRiskBox(boxEl, value) {
        if (!boxEl) return;

        boxEl.innerText = value + "%";

        if (value < 40) {
            boxEl.style.background = "#d8ffd9";
            boxEl.style.color = "#005500";
        } else if (value < 75) {
            boxEl.style.background = "#fff7d0";
            boxEl.style.color = "#7a5a00";
        } else {
            boxEl.style.background = "#ffe3e3";
            boxEl.style.color = "#7a0000";
        }

        boxEl.style.transform = "scale(1.05)";
        setTimeout(() => (boxEl.style.transform = "scale(1)"), 200);
    }

    // ------------------------------
    // CAP ARRAY LENGTH
    // ------------------------------
    function pushAndCap(arr, item, cap = 50) {
        arr.push(item);
        if (arr.length > cap) arr.shift();
    }

    // Make available globally
    window.LS_helpers = { setRiskBox, pushAndCap };

    // ------------------------------
    // MAIN UI LOGIC
    // ------------------------------
    onReady(() => {

        const sidebar = document.getElementById("sidebar");
        const main = document.getElementById("main");
        const toggle = document.getElementById("sidebarToggle");
        const themeBtn = document.getElementById("themeToggle");

        // ----- SIDEBAR TOGGLE -----
        if (toggle && sidebar) {
            toggle.addEventListener("click", () => {
                sidebar.classList.toggle("open");
                main.classList.toggle("blur");
            });

            main.addEventListener("click", () => {
                if (sidebar.classList.contains("open")) {
                    sidebar.classList.remove("open");
                    main.classList.remove("blur");
                }
            });
        }

        // ----- THEME TOGGLE -----
        if (themeBtn) {
            if (localStorage.getItem("ls_theme") === "dark") {
                document.body.classList.add("dark");
                themeBtn.textContent = "☀️";
            } else {
                themeBtn.textContent = "🌙";
            }

            themeBtn.addEventListener("click", () => {
                document.body.classList.toggle("dark");
                const dark = document.body.classList.contains("dark");
                localStorage.setItem("ls_theme", dark ? "dark" : "light");
                themeBtn.textContent = dark ? "☀️" : "🌙";
            });
        }

        // ----- ACTIVE NAV HIGHLIGHT -----
        const navLinks = document.querySelectorAll(".nav-link");
        const current = window.location.pathname;

        navLinks.forEach(link => {
            const linkPath = new URL(link.href).pathname;
            if (linkPath === current) {
                link.classList.add("active-nav");
            } else {
                link.classList.remove("active-nav");
            }
        });

    });

})();
