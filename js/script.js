
/* ===============================
   Bloom Room
   script.js
=============================== */

function initBloomRoom() {

    // ヘッダー背景切替
    const header = document.querySelector("header");

    if (header) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        });
    }

    // フェードイン
    const fades = document.querySelectorAll(".fade");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        fades.forEach(fade => observer.observe(fade));
    } else {
        fades.forEach(fade => fade.classList.add("show"));
    }

    // ページトップボタン
    const pageTop = document.querySelector(".page-top");

    if (pageTop) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                pageTop.classList.add("show");
            } else {
                pageTop.classList.remove("show");
            }
        });

        pageTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // ナビゲーション現在位置
    const links = document.querySelectorAll("nav a");

    links.forEach(link => {
        if (link.href === window.location.href) {
            link.style.color = "#B59B6A";
        }
    });

    // Loading
    const loading = document.getElementById("loading");

    if (loading) {
        window.addEventListener("load", () => {
            setTimeout(() => loading.classList.add("hide"), 1200);
        });

        if (document.readyState === "complete") {
            setTimeout(() => loading.classList.add("hide"), 1200);
        }
    }

    // スマホ用フルスクリーンメニュー
    const menuToggle = document.querySelector(".menu-toggle");
    const globalNav = document.getElementById("global-nav");

    if (menuToggle && globalNav) {

        const closeMenu = () => {
            menuToggle.classList.remove("active");
            globalNav.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "メニューを開く");

            document.body.style.overflow = "";
        };

        menuToggle.addEventListener("click", () => {
            const isOpen = globalNav.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "メニューを閉じる" : "メニューを開く"
            );

            document.body.style.overflow = isOpen ? "hidden" : "";
        });

        globalNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });
    }
}

// DOMの準備状態に応じて実行
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBloomRoom);
} else {
    initBloomRoom();
}
