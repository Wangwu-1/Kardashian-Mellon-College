/* ============================================
   云栖大学 — 交互脚本
   ============================================ */

(function () {
    "use strict";

    /* ---------- 1. 粘性导航栏 ---------- */
    const header = document.getElementById("header");
    let lastScroll = 0;

    function toggleStickyHeader() {
        const scrollY = window.scrollY;
        if (scrollY > window.innerHeight * 0.6) {
            header.classList.add("header--scrolled");
        } else {
            header.classList.remove("header--scrolled");
        }
        lastScroll = scrollY;
    }

    window.addEventListener("scroll", toggleStickyHeader, { passive: true });

    /* ---------- 2. 移动端汉堡菜单 ---------- */
    const hamburger = document.getElementById("hamburger");
    const nav = document.getElementById("nav");

    hamburger.addEventListener("click", function () {
        this.classList.toggle("active");
        nav.classList.toggle("nav--open");
        document.body.style.overflow = nav.classList.contains("nav--open")
            ? "hidden"
            : "";
    });

    // 点击导航链接后关闭菜单
    document.querySelectorAll(".nav__link").forEach(function (link) {
        link.addEventListener("click", function () {
            hamburger.classList.remove("active");
            nav.classList.remove("nav--open");
            document.body.style.overflow = "";
        });
    });

    // 点击菜单外部关闭
    document.addEventListener("click", function (e) {
        if (
            nav.classList.contains("nav--open") &&
            !nav.contains(e.target) &&
            !hamburger.contains(e.target)
        ) {
            hamburger.classList.remove("active");
            nav.classList.remove("nav--open");
            document.body.style.overflow = "";
        }
    });

    /* ---------- 3. 平滑滚动（导航链接） ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (targetId === "#") return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPos = target.getBoundingClientRect().top + window.scrollY - headerHeight;
                window.scrollTo({
                    top: targetPos,
                    behavior: "smooth",
                });
            }
        });
    });

    /* ---------- 4. 数字递增动画 ---------- */
    function animateCounter(el) {
        const target = parseInt(el.getAttribute("data-target"), 10);
        if (isNaN(target)) return;

        // 处理后缀（如万、k等）
        const suffix = el.getAttribute("data-suffix") || "";
        if (!el.getAttribute("data-suffix")) {
            // 根据目标值自动决定后缀
            if (target >= 10000) {
                el.setAttribute("data-suffix", "+");
            } else if (target >= 1000) {
                el.setAttribute("data-suffix", "+");
            }
        }

        const duration = 2000; // 2秒
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // easeOutExpo 缓动
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const current = Math.round(eased * target);
            el.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target.toLocaleString();
            }
        }

        requestAnimationFrame(update);
    }

    /* ---------- 5. 滚动触发动画 (IntersectionObserver) ---------- */
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const el = entry.target;
                el.classList.add("visible");

                // 如果是数字元素，启动计数动画
                if (el.classList.contains("stat-card__number")) {
                    animateCounter(el);
                }

                // 数字卡片内部的数字子元素
                el.querySelectorAll(".stat-card__number").forEach(function (numEl) {
                    if (!numEl.classList.contains("counted")) {
                        numEl.classList.add("counted");
                        animateCounter(numEl);
                    }
                });

                observer.unobserve(el);
            }
        });
    }, observerOptions);

    // 观察所有需要动画的元素
    document.querySelectorAll(".fade-up, .stat-card__number").forEach(function (el) {
        observer.observe(el);
    });

    // 额外观察数字卡片（确保计数能触发）
    document.querySelectorAll(".stat-card").forEach(function (card) {
        const num = card.querySelector(".stat-card__number");
        if (num) {
            // 父元素观察到了也会触发子元素
        }
    });

})();
