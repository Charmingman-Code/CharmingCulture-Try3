// Registrasi Plugin GSAP (Hanya ScrollTrigger)
gsap.registerPlugin(ScrollTrigger);

function initAnimations() {
    console.log("Initializing static animations...");

    // A. Reveal Navigasi
    if (document.querySelector("nav")) {
        gsap.to("nav", { opacity: 1, duration: 1, ease: "power2.out" });
    }

    // B. Reveal Konten (Muncul Utuh/Fade-In saat scroll)
    gsap.utils.toArray(".content-block, .footer-wrapper, .section-block").forEach((block) => {
        gsap.to(block, {
            scrollTrigger: {
                trigger: block,
                start: "top 85%",
                toggleActions: "play none none reverse",
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out"
        });
    });

    // C. Reveal The Point (Khusus index.html)
    const thePoint = document.querySelector(".the-point");
    if (thePoint) {
        gsap.to(thePoint, {
            opacity: 1,
            scale: 1,
            duration: 1.5,
            ease: "power2.out"
        });
    }
}

// 3. Logika Loader & Window Load
window.onload = () => {
    const loader = document.getElementById('loader');
    const video = document.getElementById('bg-video');

    const clearLoader = () => {
        if (loader && !loader.classList.contains('loader-hidden')) {
            loader.classList.add('loader-hidden');
            initAnimations();
        } else if (!loader) {
            initAnimations();
        }
    };

    // Failsafe 3 detik agar tidak macet di loading
    setTimeout(clearLoader, 3000);

    if (video) {
        if (video.readyState >= 3) {
            clearLoader();
        } else {
            video.addEventListener('canplaythrough', clearLoader);
        }
    } else {
        clearLoader();
    }
};