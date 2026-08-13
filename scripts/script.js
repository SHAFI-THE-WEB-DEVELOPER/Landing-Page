gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();


/* =========================================================
   DESKTOP
========================================================= */

mm.add("(min-width: 769px)", () => {

    /* ========================================
       ABOUT TAKEOVER
    ======================================== */

    const aboutTakeover = gsap.timeline({
        scrollTrigger: {
            trigger: ".about-section",

            start: "top bottom",
            end: "top top",

            scrub: 1,

            pin: false,

            markers: false
        }
    });

    aboutTakeover.fromTo(
        ".about-section",
        {
            scale: 0.88,
            borderRadius: "45px"
        },
        {
            scale: 1,
            borderRadius: "0px",
            ease: "none"
        }
    );

    aboutTakeover.to(
        ".hero-video",
        {
            scale: 1.18,
            ease: "none"
        },
        "<"
    );

    aboutTakeover.fromTo(
        ".about-content h1",
        {
            opacity: 0,
            y: 100
        },
        {
            opacity: 1,
            y: 0,
            ease: "power2.out"
        },
        "-=0.3"
    );

    aboutTakeover.fromTo(
        ".about-content h2",
        {
            opacity: 0,
            y: 60
        },
        {
            opacity: 1,
            y: 0,
            ease: "power2.out"
        },
        "-=0.3"
    );

    aboutTakeover.fromTo(
        ".about-description",
        {
            opacity: 0,
            y: 50
        },
        {
            opacity: 1,
            y: 0,
            ease: "power2.out"
        },
        "-=0.3"
    );

    aboutTakeover.fromTo(
        ".about-video-box",
        {
            opacity: 0,
            x: 150,
            scale: 0.85
        },
        {
            opacity: 1,
            x: 0,
            scale: 1,
            ease: "power2.out"
        },
        "-=0.3"
    );

    aboutTakeover.fromTo(
        ".info-tags",
        {
            opacity: 0,
            y: 80
        },
        {
            opacity: 1,
            y: 0,
            ease: "power2.out"
        },
        "-=0.2"
    );


    /* ========================================
       FEATURES
    ======================================== */

    const featuresTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: ".features",

            start: "top 80%",
            end: "top 20%",

            scrub: 1,

            markers: false
        }
    });

    featuresTimeline.fromTo(
        ".features > h2",
        {
            opacity: 0,
            y: 80
        },
        {
            opacity: 1,
            y: 0,
            ease: "power2.out"
        }
    );

    featuresTimeline.fromTo(
        ".tag-boxes",
        {
            opacity: 0,
            scale: 0.85,
            y: 100
        },
        {
            opacity: 1,
            scale: 1,
            y: 0,
            ease: "power2.out"
        },
        "-=0.3"
    );

    featuresTimeline.fromTo(
        ".tag",
        {
            opacity: 0,
            y: 60,
            scale: 0.9
        },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.12,
            ease: "power2.out"
        },
        "-=0.2"
    );


    /* ========================================
       HOW IT WORKS — DESKTOP
    ======================================== */

    const howItWorks = gsap.timeline({
        scrollTrigger: {
            trigger: ".how-it-works",

            start: "top 80%",
            end: "top 30%",

            scrub: 1,

            markers: false
        }
    });


    /* Header */

    howItWorks.fromTo(
        ".how-header",
        {
            opacity: 0,
            y: 100
        },
        {
            opacity: 1,
            y: 0,
            ease: "power3.out"
        }
    );


    /* Steps */

    howItWorks.fromTo(
        ".step",
        {
            opacity: 0,
            y: 80
        },
        {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            ease: "power3.out"
        },
        "-=0.2"
    );


    /* Numbers */

    howItWorks.fromTo(
        ".step-number",
        {
            opacity: 0,
            x: -50
        },
        {
            opacity: 1,
            x: 0,
            stagger: 0.15,
            ease: "power2.out"
        },
        "<"
    );


    /* Titles */

    howItWorks.fromTo(
        ".step-content h3",
        {
            opacity: 0,
            x: 60
        },
        {
            opacity: 1,
            x: 0,
            stagger: 0.15,
            ease: "power2.out"
        },
        "<"
    );


    /* Descriptions */

    howItWorks.fromTo(
        ".step-content p",
        {
            opacity: 0,
            x: 80
        },
        {
            opacity: 1,
            x: 0,
            stagger: 0.15,
            ease: "power2.out"
        },
        "<"
    );


    return () => {
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
});


/* =========================================================
   MOBILE
========================================================= */

mm.add("(max-width: 768px)", () => {

    /* ========================================
       ABOUT TAKEOVER
    ======================================== */

    const aboutTakeover = gsap.timeline({
        scrollTrigger: {
            trigger: ".about-section",

            start: "top 90%",
            end: "top 35%",

            scrub: 0.8,

            markers: false
        }
    });


    aboutTakeover.fromTo(
        ".about-section",
        {
            scale: 0.96,
            borderRadius: "25px"
        },
        {
            scale: 1,
            borderRadius: "0px",
            ease: "none"
        }
    );


    /* Don't zoom the video as aggressively on mobile */

    aboutTakeover.to(
        ".hero-video",
        {
            scale: 1.08,
            ease: "none"
        },
        "<"
    );


    /* About heading */

    aboutTakeover.fromTo(
        ".about-content h1",
        {
            opacity: 0,
            y: 50
        },
        {
            opacity: 1,
            y: 0,
            ease: "power2.out"
        },
        "-=0.2"
    );


    /* About subheading */

    aboutTakeover.fromTo(
        ".about-content h2",
        {
            opacity: 0,
            y: 35
        },
        {
            opacity: 1,
            y: 0,
            ease: "power2.out"
        },
        "-=0.2"
    );


    /* Description */

    aboutTakeover.fromTo(
        ".about-description",
        {
            opacity: 0,
            y: 30
        },
        {
            opacity: 1,
            y: 0,
            ease: "power2.out"
        },
        "-=0.2"
    );


    /* Video */

    aboutTakeover.fromTo(
        ".about-video-box",
        {
            opacity: 0,
            y: 50,
            x: 0,
            scale: 0.95
        },
        {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            ease: "power2.out"
        },
        "-=0.2"
    );


    /* Tags */

    aboutTakeover.fromTo(
        ".info-tags",
        {
            opacity: 0,
            y: 40
        },
        {
            opacity: 1,
            y: 0,
            ease: "power2.out"
        },
        "-=0.2"
    );


    /* ========================================
       FEATURES — MOBILE
    ======================================== */

    const featuresTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: ".features",

            start: "top 85%",
            end: "top 45%",

            scrub: 0.8,

            markers: false
        }
    });


    featuresTimeline.fromTo(
        ".features > h2",
        {
            opacity: 0,
            y: 50
        },
        {
            opacity: 1,
            y: 0,
            ease: "power2.out"
        }
    );


    featuresTimeline.fromTo(
        ".tag-boxes",
        {
            opacity: 0,
            scale: 0.95,
            y: 50
        },
        {
            opacity: 1,
            scale: 1,
            y: 0,
            ease: "power2.out"
        },
        "-=0.15"
    );


    /* Cards */

    featuresTimeline.fromTo(
        ".tag",
        {
            opacity: 0,
            y: 35
        },
        {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            ease: "power2.out"
        },
        "-=0.15"
    );


    /* ========================================
       HOW IT WORKS — MOBILE
    ======================================== */

    const howItWorks = gsap.timeline({
        scrollTrigger: {
            trigger: ".how-it-works",

            /*
             * Start much earlier.
             *
             * The section is tall on mobile because
             * the steps are stacked vertically.
             */
            start: "top 90%",

            /*
             * Finish before the user reaches the
             * bottom of the section.
             */
            end: "top 35%",

            scrub: 0.8,

            markers: false
        }
    });


    /* Header */

    howItWorks.fromTo(
        ".how-header",
        {
            opacity: 0,
            y: 50
        },
        {
            opacity: 1,
            y: 0,
            ease: "power2.out"
        }
    );


    /*
     * Steps
     *
     * Smaller movement + smaller stagger
     * because mobile has much less screen space.
     */

    howItWorks.fromTo(
        ".step",
        {
            opacity: 0,
            y: 40
        },
        {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            ease: "power2.out"
        },
        "-=0.15"
    );


    /* Numbers */

    howItWorks.fromTo(
        ".step-number",
        {
            opacity: 0,
            x: -25
        },
        {
            opacity: 1,
            x: 0,
            stagger: 0.08,
            ease: "power2.out"
        },
        "<"
    );


    /* Titles */

    howItWorks.fromTo(
        ".step-content h3",
        {
            opacity: 0,
            x: 30
        },
        {
            opacity: 1,
            x: 0,
            stagger: 0.08,
            ease: "power2.out"
        },
        "<"
    );


    /* Descriptions */

    howItWorks.fromTo(
        ".step-content p",
        {
            opacity: 0,
            x: 30
        },
        {
            opacity: 1,
            x: 0,
            stagger: 0.08,
            ease: "power2.out"
        },
        "<"
    );


    return () => {
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
});