
/* =====================================
   1. LANGUAGE TRANSLATIONS
===================================== */

const translations = {

    ar: {
        navAbout: "نبذة عني",
        navProjects: "المشاريع",
        navSkills: "المهارات",
        navExperience: "الخبرات",
        navEducation: "التعليم",

        heroEyebrow: "مرحباً، أنا",
        heroTitle: "راما <em>بكار</em>",
        heroRole: "طالبة هندسة برمجيات · مدرّبة برمجة وروبوتات · صانعة محتوى رقمي",
        heroDescription: "أجمع بين التقنية والتعليم والإبداع، وأسعى دائماً إلى تطوير مهاراتي وخوض تجارب جديدة.",
        heroButton: "اكتشف أعمالي",
        location: "حمص، سوريا",

        visualLabelOne: "الإبداع",
        visualLabelTwo: "التكنولوجيا",

        factOne: "طفل شاركوا في تدريباتي",
        factTwo: "مشاريع Arduino وروبوتيك",
        factThree: "مجالات متقاطعة",

        aboutEyebrow: "من أنا؟",
        aboutTitle: "نبذة عني",
        aboutTextOne: "أنا راما بكار، طالبة هندسة برمجيات في المعهد التقاني للحاسوب بجامعة حمص، ودرست علوم الحاسوب في الجامعة اللبنانية لمدة سنتين.",
        aboutTextTwo: "لدي دبلوم في الإعلام الرقمي، وأتابع حالياً دراسة دبلوم هندسة الأجيال.",
        aboutTextThree: "أهتم بتطوير البرمجيات، وتعليم البرمجة والروبوتيك للأطفال، وصناعة المحتوى والتصميم، إلى جانب العمل التطوعي والمبادرات الطلابية.",

        projectsEyebrow: "ما الذي عملت عليه؟",
        projectsTitle: "مشاريعي",
        projectsIntro: "مجموعة من المشاريع والتجارب التي عملت عليها خلال رحلتي التعليمية والعملية.",

        projectBtTitle: "BT Kids",
        projectBt: "منصة تعليمية مصغّرة للأطفال لاستعراض الدورات والتسجيل فيها وإدارتها.",

        hospitalTitle: "قاعدة بيانات المشفى",
        projectHospital: "تصميم وتنفيذ قاعدة بيانات لإدارة معلومات المرضى والأطباء والأقسام والاستشارات الطبية.",

        transportTitle: "نظام النقل العام",
        projectTransport: "دراسة تحليلية لنظام إدارة وتتبع وسائل النقل العام وتنظيم الخطوط والمواعيد.",

        robotTitle: "Arduino والروبوتيك",
        projectRobot: "تنفيذ مجموعة من المشاريع العملية في الإلكترونيات والروبوتيك باستخدام Arduino.",

        caneTitle: "العصا الذكية",
        projectCane: "عصا ذكية لمساعدة المكفوفين على التنقل والتعرف على العوائق.",

        brandingTitle: "الهويات البصرية",
        projectBranding: "تصميم هويات بصرية وأعمال جرافيك ومحتوى رقمي لمشاريع ومبادرات مختلفة.",

        portfolioNote: "هذه المشاريع تمثل جزءاً من رحلتي، وما زالت هناك أفكار أخرى قيد التطوير.",

        skillsEyebrow: "ما الذي أتقنه؟",
        skillsTitle: "المهارات",

        skillProgramming: "البرمجة وتطوير الويب",
        skillDatabase: "قواعد البيانات",
        skillRobotics: "الروبوتيك والتقنيات التعليمية",
        skillDesign: "الإعلام الرقمي والتصميم",
        skillDesignText: "التصميم الجرافيكي، بناء الهوية البصرية، وصناعة المحتوى الرقمي.",
        skillPeople: "المهارات الشخصية والقيادية",
        skillPeopleText: "التدريب، التواصل، العمل الجماعي، تنظيم الفعاليات وإدارة المهام.",

        experienceEyebrow: "رحلتي العملية",
        experienceTitle: "الخبرات والتجارب",

        expTrainingCategory: "التدريب والتعليم",
        expTrainingTitle: "مدرّبة برمجة وروبوتيك",
        expTrainingText: "تقديم ورشات تدريبية للأطفال في البرمجة والروبوتيك باستخدام Scratch وLEGO WeDo وLEGO Mindstorms EV3، ضمن تجارب تدريبية في معهد DTC ومبادرة بالعلم نعيد البناء ونادي عكار العلمي.",

        expFrenchCategory: "التدريب اللغوي",
        expFrenchTitle: "مدرّبة لغة فرنسية",
        expFrenchText: "تقديم دورات في اللغة الفرنسية للطلاب ومساعدتهم على تطوير مهاراتهم اللغوية وتعزيز قدرتهم على التواصل باللغة الفرنسية.",

        expSAICCategory: "العمل التطوعي",
        expSAICTitle: "متطوعة – مجتمع الذكاء الاصطناعي السوري SAIC",
        expSAICText: "التطوع ضمن مجتمع الذكاء الاصطناعي السوري SAIC والمشاركة في أنشطته ومبادراته.",

        expMishkatCategory: "العمل المجتمعي",
        expMishkatTitle: "فريق مشكاة – مديرية الثقافة",
        expMishkatText: "المشاركة في الأنشطة الثقافية والمجتمعية، وتدريب البرمجة ضمن نادي صناع الأثر، والمساهمة في تنظيم الانتخابات ومهرجان صيف سوريا وأسبوع الطفل.",

        expLeadershipCategory: "القيادة الطلابية",
        expLeadershipTitle: "رئيسة مكتب التدريب والتأهيل",
        expLeadershipText: "الهيئة الطلابية في المعهد التقاني للحاسوب بجامعة حمص، والعمل على المبادرات والأنشطة الطلابية.",

        expContentCategory: "صناعة المحتوى",
        expContentTitle: "كاتبة وصانعة محتوى – اتحاد تكوين",
        expContentText: "العمل التطوعي في كتابة المحتوى وتحضيره وصناعته ضمن فريق اتحاد تكوين في تركيا.",

        expEventsCategory: "المؤتمرات والفعاليات",
        expEventsTitle: "المشاركة في المؤتمرات والفعاليات",
        expEventsText: "المشاركة في مؤتمر تجمع الشباب السوري ومؤتمر ريادة الأعمال Start Up، وعضوية فريق فعالية وجهتك الأكاديمية.",

        expTechEventsCategory: "التنسيق التقني",
        expTechEventsTitle: "التنسيق التقني للفعاليات",
        expTechEventsText: "تولّيت متابعة العرض التقديمي والصوت والإضاءة والتنسيق بينها خلال حفل الختام، لضمان سير الفقرات بصورة منظمة.",

        educationEyebrow: "مسيرتي التعليمية",
        educationTitle: "التعليم والشهادات",

        eduSoftware: "هندسة البرمجيات",
        eduSoftwarePlace: "المعهد التقاني للحاسوب – جامعة حمص",

        eduCS: "علوم الحاسوب",
        eduCSPlace: "الجامعة اللبنانية",

        eduMedia: "دبلوم الإعلام الرقمي",
        eduMediaPlace: "الإعلام الرقمي وصناعة المحتوى",

        eduGenerations: "دبلوم هندسة الأجيال",
        eduGenerationsPlace: "أكاديمية هندسة الأجيال",

        currentlyStudying: "أدرس حالياً",
        twoYears: "سنتان دراسيتان",
        certTitle: "الشهادات والدورات"
    },


    en: {
        navAbout: "About",
        navProjects: "Projects",
        navSkills: "Skills",
        navExperience: "Experience",
        navEducation: "Education",

        heroEyebrow: "Hello, I'm",
        heroTitle: "Rama <em>Bakkar</em>",
        heroRole: "Software Engineering Student · Coding & Robotics Instructor · Digital Content Creator",
        heroDescription: "I bring together technology, education, and creativity while continuously developing my skills and exploring new experiences.",
        heroButton: "Explore My Work",
        location: "Homs, Syria",

        visualLabelOne: "Creativity",
        visualLabelTwo: "Technology",

        factOne: "Children trained",
        factTwo: "Arduino & robotics projects",
        factThree: "Intersecting fields",

        aboutEyebrow: "Who am I?",
        aboutTitle: "About Me",
        aboutTextOne: "I'm Rama Bakkar, a Software Engineering student at the Technical Institute of Computer Science, Homs University. I also studied Computer Science at the Lebanese University for two years.",
        aboutTextTwo: "I hold a Diploma in Digital Media and am currently studying for a Generations Engineering Diploma.",
        aboutTextThree: "I'm interested in software development, teaching programming and robotics to children, digital content creation, design, volunteering, and student initiatives.",

        projectsEyebrow: "What have I worked on?",
        projectsTitle: "My Projects",
        projectsIntro: "A collection of projects and experiences from my academic and professional journey.",

        projectBtTitle: "BT Kids",
        projectBt: "A mini educational platform for children to browse courses, register, and manage course information.",

        hospitalTitle: "Hospital Database",
        projectHospital: "Designed and implemented a database to manage patient, doctor, department, and medical consultation information.",

        transportTitle: "Public Transportation System",
        projectTransport: "An analytical study of a public transportation management and tracking system, including routes and schedules.",

        robotTitle: "Arduino & Robotics",
        projectRobot: "Developed practical projects in electronics and robotics using Arduino.",

        caneTitle: "Smart Cane",
        projectCane: "A smart cane designed to help visually impaired people navigate and detect obstacles.",

        brandingTitle: "Visual Identities",
        projectBranding: "Created visual identities, graphic designs, and digital content for different projects and initiatives.",

        portfolioNote: "These projects represent part of my journey, with more ideas still in development.",

        skillsEyebrow: "What can I do?",
        skillsTitle: "My Skills",

        skillProgramming: "Programming & Web Development",
        skillDatabase: "Databases",
        skillRobotics: "Robotics & Educational Technology",
        skillDesign: "Digital Media & Design",
        skillDesignText: "Graphic design, visual identity development, and digital content creation.",
        skillPeople: "Personal & Leadership Skills",
        skillPeopleText: "Training, communication, teamwork, event organization, and task management.",

        experienceEyebrow: "My professional journey",
        experienceTitle: "Experience",

        expTrainingCategory: "Training & Education",
        expTrainingTitle: "Coding & Robotics Instructor",
        expTrainingText: "Delivered programming and robotics workshops for children using Scratch, LEGO WeDo, and LEGO Mindstorms EV3 through training experiences at DTC Institute, With Science We Rebuild initiative, and Akkar Scientific Club.",

        expFrenchCategory: "Language Training",
        expFrenchTitle: "French Language Instructor",
        expFrenchText: "Delivered French language courses for students, helping them develop their language skills and improve their ability to communicate in French.",

        expSAICCategory: "Volunteering",
        expSAICTitle: "Volunteer – Syrian AI Community (SAIC)",
        expSAICText: "Volunteering with the Syrian AI Community (SAIC) and taking part in its activities and initiatives.",

        expMishkatCategory: "Community Involvement",
        expMishkatTitle: "Mishkat Team – Directorate of Culture",
        expMishkatText: "Participated in cultural and community activities, taught programming at Makers of Impact Club, and helped organize elections, Syria Summer Festival, and Children's Week.",

        expLeadershipCategory: "Student Leadership",
        expLeadershipTitle: "Head of Training & Qualification Office",
        expLeadershipText: "Worked with the Student Body at the Technical Institute of Computer Science, Homs University, supporting student initiatives and activities.",

        expContentCategory: "Content Creation",
        expContentTitle: "Content Writer & Creator – Takween Union",
        expContentText: "Volunteered in content writing, preparation, and creation as part of Takween Union's team in Türkiye.",

        expEventsCategory: "Conferences & Events",
        expEventsTitle: "Conference & Event Participation",
        expEventsText: "Participated in the Syrian Youth Gathering Conference and Start Up Entrepreneurship Conference, and joined the organizing team of Your Academic Destination event.",

        expTechEventsCategory: "Technical Coordination",
        expTechEventsTitle: "Event Technical Coordination",
        expTechEventsText: "Managed the presentation, sound, and lighting coordination during the closing ceremony to help ensure the program ran smoothly.",

        educationEyebrow: "My learning journey",
        educationTitle: "Education & Certificates",

        eduSoftware: "Software Engineering",
        eduSoftwarePlace: "Technical Institute of Computer Science – Homs University",

        eduCS: "Computer Science",
        eduCSPlace: "Lebanese University",

        eduMedia: "Digital Media Diploma",
        eduMediaPlace: "Digital Media & Content Creation",

        eduGenerations: "Generations Engineering Diploma",
        eduGenerationsPlace: "Generations Engineering Academy",

        currentlyStudying: "Currently studying",
        twoYears: "Two academic years",
        certTitle: "Certificates & Courses"
    }

};


/* =====================================
   2. LANGUAGE SWITCHING
===================================== */

const arBtn = document.getElementById("arBtn");
const enBtn = document.getElementById("enBtn");

function changeLanguage(language) {

    const dictionary = translations[language];

    if (!dictionary) return;

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (dictionary[key] !== undefined) {
            element.innerHTML = dictionary[key];
        }

    });

    arBtn?.classList.toggle("active", language === "ar");
    enBtn?.classList.toggle("active", language === "en");

    // Update accessibility labels
    document.documentElement.setAttribute(
        "lang",
        language
    );
}

arBtn?.addEventListener("click", () => changeLanguage("ar"));
enBtn?.addEventListener("click", () => changeLanguage("en"));


/* =====================================
   3. MOBILE MENU
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {

    navLinks?.classList.remove("active");

    if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    }
}

menuToggle?.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

navLinks?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("click", event => {

    if (
        navLinks &&
        menuToggle &&
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }

});


/* =====================================
   4. SCROLL REVEAL ANIMATION
===================================== */

const revealStyle = document.createElement("style");

revealStyle.textContent = `
    .reveal {
        opacity: 0;
        transform: translateY(28px);
        transition:
            opacity 0.8s ease,
            transform 0.8s ease;
    }

    .reveal.revealed {
        opacity: 1;
        transform: translateY(0);
    }

    .project-card,
    .skill-card,
    .education-card {
        transition:
            transform 0.35s ease,
            box-shadow 0.35s ease,
            border-color 0.35s ease;
    }

    .monogram-card {
        animation: gentleFloat 5s ease-in-out infinite;
    }

    @keyframes gentleFloat {
        0%, 100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-9px);
        }
    }

    .sparkle-particle {
        position: fixed;
        pointer-events: none;
        z-index: 0;
        color: #d99aab;
        opacity: 0;
        animation: sparkleFloat 7s linear infinite;
    }

    @keyframes sparkleFloat {
        0% {
            opacity: 0;
            transform: translateY(20px) rotate(0deg) scale(0.7);
        }
        15% {
            opacity: 0.55;
        }
        80% {
            opacity: 0.4;
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) rotate(100deg) scale(1.1);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .reveal {
            opacity: 1;
            transform: none;
            transition: none;
        }

        .monogram-card,
        .sparkle-particle {
            animation: none;
        }
    }
`;

document.head.appendChild(revealStyle);


const revealElements = document.querySelectorAll(
    ".section-heading, .about-body, .project-card, .skill-card, .timeline-item, .education-card, .certificates"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("revealed");
    });

}


/* =====================================
   5. ANIMATED COUNTERS
===================================== */

const counters = document.querySelectorAll(".facts-grid strong");

function animateCounter(counter) {

    const originalText = counter.textContent.trim();
    const target = parseInt(originalText.replace(/\D/g, ""), 10);
    const suffix = originalText.replace(/[0-9]/g, "");

    if (Number.isNaN(target)) return;

    const duration = 1400;
    const startTime = performance.now();

    function updateCounter(currentTime) {

        const progress = Math.min(
            (currentTime - startTime) / duration,
            1
        );

        // Smooth easing
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        const currentValue = Math.floor(
            target * easedProgress
        );

        counter.textContent = currentValue + suffix;

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = originalText;
        }
    }

    requestAnimationFrame(updateCounter);
}


if ("IntersectionObserver" in window) {

    const counterObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                animateCounter(entry.target);
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.6
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

}


/* =====================================
   6. CUTE FLOATING SPARKLES
===================================== */

const sparkleContainer = document.querySelector(".floating-flowers");

if (sparkleContainer && !prefersReducedMotion) {

    const sparkleSymbols = ["✧", "✦", "·", "✿"];

    for (let i = 0; i < 12; i++) {

        const sparkle = document.createElement("span");

        sparkle.className = "sparkle-particle";

        sparkle.textContent =
            sparkleSymbols[i % sparkleSymbols.length];

        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.top = (20 + Math.random() * 75) + "%";
        sparkle.style.fontSize = (10 + Math.random() * 13) + "px";
        sparkle.style.animationDelay = (Math.random() * 7) + "s";
        sparkle.style.animationDuration = (6 + Math.random() * 5) + "s";

        sparkleContainer.appendChild(sparkle);
    }

}


/* =====================================
   7. PROJECT CARD HOVER EFFECT
===================================== */

const cards = document.querySelectorAll(
    ".project-card, .skill-card, .education-card"
);

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-6px)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });

});


/* =====================================
   8. CURRENT YEAR
===================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =====================================
   9. INITIAL LANGUAGE
===================================== */

changeLanguage("ar");
