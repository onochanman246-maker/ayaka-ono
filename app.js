// ナビスクロール検知
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

// モバイルメニュー
const toggle = document.getElementById("nav-toggle");
const links = document.getElementById("nav-links");

if (toggle && links) {
    toggle.addEventListener("click", () => {
        toggle.classList.toggle("open");
        links.classList.toggle("open");
    });

    // メニューリンクをクリックしたら閉じる
    links.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => {
            toggle.classList.remove("open");
            links.classList.remove("open");
        });
    });
}

// スクロールアニメーション（フェードイン）
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -40px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll(".section").forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(24px)";
    section.style.transition = "opacity 0.7s ease, transform 0.7s ease";
    observer.observe(section);
});

// ========== 言語切替 ==========
(function () {
    const langBtn = document.getElementById("lang-toggle");
    if (!langBtn) return;

    let currentLang = localStorage.getItem("ayaka-lang") || "ja";

    function applyLang(lang) {
        currentLang = lang;
        localStorage.setItem("ayaka-lang", lang);
        const attr = "data-" + lang;
        document.querySelectorAll("[data-ja][data-en]").forEach(el => {
            const text = el.getAttribute(attr);
            if (text) el.textContent = text;
        });
        langBtn.textContent = lang === "ja" ? "EN / 日本語" : "日本語 / EN";
        document.documentElement.lang = lang === "ja" ? "ja" : "en";
    }

    langBtn.addEventListener("click", () => {
        applyLang(currentLang === "ja" ? "en" : "ja");
    });

    // 初期状態を適用（日本語がデフォルト以外の場合のみ）
    if (currentLang !== "ja") {
        applyLang(currentLang);
    }
})();
