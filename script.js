const STORAGE_KEY = "preferred-language";

const translations = {
  en: {
    "skip_link": "Skip to main content",
    "masthead_issue": "PERSONAL NOTES · 2026",
    "site_name": "Bicheng Zhu",
    "nav_about": "About",
    "nav_interests": "Research",
    "nav_experience": "Experience",
    "nav_contact": "Contact",
    "profile_kicker": "PROFILE 01",
    "profile_name": "Bicheng Zhu",
    "profile_school": "Tsinghua University · Department of Automation",
    "profile_focus": "Embodied Intelligence / Automatic Control",
    "profile_location": "Beijing, China",
    "hero_kicker": "AUTOMATION · EMBODIED INTELLIGENCE",
    "hero_title": "Exploring real-world answers between control and intelligence.",
    "hero_lead": "I am Bicheng Zhu, an undergraduate student in the Department of Automation at Tsinghua University. I am interested in embodied intelligence and automatic control, and I believe that sports, music, and interdisciplinary thinking can shape a more complete engineering intuition.",
    "hero_meta_student": "Undergraduate · 2025—2029",
    "hero_meta_team": "Tsinghua University Baseball Team",
    "hero_meta_music": "Guitar / Music",
    "about_kicker": "ABOUT",
    "about_title": "About Me",
    "about_body": "I love sports and value teamwork around shared goals. When learning and completing projects, I work to understand new knowledge quickly and connect problems through both scientific and humanistic perspectives. Curiosity about frontier technologies keeps me exploring—not only whether a method works, but why it works and how it can enter the real world.",
    "interests_kicker": "RESEARCH INTERESTS",
    "interests_title": "Research Interests",
    "interest_embodied_title": "Embodied Intelligence",
    "interest_embodied_body": "I am interested in how agents interact with the physical environment through perception, decision-making, and action, and how they develop reliable, transferable capabilities under real-world constraints.",
    "interest_control_title": "Automatic Control",
    "interest_control_body": "I am interested in modeling, analyzing, and controlling dynamic systems, with the goal of connecting rigorous control methods with data-driven intelligence.",
    "experience_kicker": "CAMPUS EXPERIENCE",
    "experience_title": "Campus Experience",
    "baseball_team": "Tsinghua University Baseball Team",
    "baseball_role": "Pitcher and Outfielder",
    "baseball_time": "Aug 2025—Present",
    "baseball_body": "I competed with the team in the 2025 and 2026 Capital University Baseball Competitions. Training and competition have taught me the value of clear responsibilities, real-time communication, and long-term collaboration.",
    "honors_kicker": "HONORS",
    "honors_title": "Honors & Achievements",
    "honor_2026": "Champion, 2026 Capital University Baseball Competition",
    "honor_2025": "Champion, 2025 Capital University Baseball Competition",
    "honor_javelin": "Runner-up, Men's Group A Javelin, Tsinghua University Ma Yuehan Cup",
    "skills_kicker": "SKILLS",
    "skills_title": "Skills & Interests",
    "skill_programming_label": "Programming",
    "skill_programming_value": "C, C++, and introductory Python",
    "skill_ai_label": "Tools",
    "skill_ai_value": "AI-assisted coding and rapid prototyping",
    "skill_language_label": "Language",
    "skill_language_value": "English · CET-6",
    "skill_foundation_label": "Foundations",
    "skill_foundation_value": "Completed first-year mathematics and science foundations",
    "skill_sports_label": "Sports",
    "skill_sports_value": "Baseball and javelin",
    "skill_music_label": "Music",
    "skill_music_value": "Guitar",
    "contact_kicker": "CONTACT",
    "contact_title": "Let's Connect",
    "contact_body": "Feel free to reach out about automation, embodied intelligence, campus activities, or any topic we may share an interest in.",
    "contact_email": "Email",
    "contact_github": "GitHub",
    "footer_name": "Bicheng Zhu · 朱珌成",
    "footer_note": "Begin with curiosity. Arrive through action."
  },
  aria: {
    "nav_label": "Primary navigation",
    "language_label": "Language selection",
    "profile_label": "Profile index",
    "hero_meta_label": "Profile summary"
  }
};

const originalText = new Map();
const originalAria = new Map();

document.querySelectorAll("[data-i18n]").forEach((element) => {
  originalText.set(element, element.textContent.trim());
});

document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
  originalAria.set(element, element.getAttribute("aria-label"));
});

function readLanguagePreference() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "zh";
  } catch (error) {
    return "zh";
  }
}

function saveLanguagePreference(language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch (error) {
    // The page still switches language when storage is unavailable.
  }
}

function applyLanguage(language) {
  const useEnglish = language === "en";
  document.documentElement.lang = useEnglish ? "en" : "zh-CN";
  document.title = useEnglish ? "Bicheng Zhu | Personal Homepage" : "朱珌成 | Bicheng Zhu";

  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.content = useEnglish
      ? "Bicheng Zhu's personal homepage: automation, embodied intelligence, team sports, and music."
      : "朱珌成（Bicheng Zhu）的个人主页：自动化、具身智能、团队运动与音乐。";
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const translated = useEnglish ? translations.en[key] : originalText.get(element);
    if (typeof translated === "string" && translated.trim()) {
      element.textContent = translated;
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    const translated = useEnglish ? translations.aria[key] : originalAria.get(element);
    if (typeof translated === "string" && translated.trim()) {
      element.setAttribute("aria-label", translated);
    }
  });

  document.querySelectorAll("[data-lang-choice]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.langChoice === language));
  });
}

document.querySelectorAll("[data-lang-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.dataset.langChoice;
    applyLanguage(language);
    saveLanguagePreference(language);
  });
});

applyLanguage(readLanguagePreference());
