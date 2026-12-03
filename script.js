/* =========================================================
   MINHAJ PK — Vanilla JavaScript interactions
   Beginner-friendly: each feature is kept in a small section.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.querySelector(".theme-toggle");
  const backToTop = document.getElementById("backToTop");
  const progressBar = document.querySelector(".scroll-progress");

  // 1. Mobile hamburger menu
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  // Close the mobile menu after selecting a section.
  navItems.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // 2. Dark / light theme toggle. The preference is saved in this browser.
  const savedTheme = localStorage.getItem("minhaj-portfolio-theme");
  if (savedTheme === "light") body.classList.add("light-theme");
  updateThemeIcon();

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("light-theme");
    localStorage.setItem("minhaj-portfolio-theme", body.classList.contains("light-theme") ? "light" : "dark");
    updateThemeIcon();
  });

  function updateThemeIcon() {
    themeToggle.querySelector(".theme-icon").textContent = body.classList.contains("light-theme") ? "☾" : "☼";
    themeToggle.setAttribute("aria-label", body.classList.contains("light-theme") ? "Switch to dark theme" : "Switch to light theme");
  }

  // 3. Typing animation for the hero role.
  const typedRole = document.getElementById("typed-role");
  const roles = ["BCA student", "curious learner", "future problem-solver", "AI & data enthusiast"];
  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeRole() {
    const currentRole = roles[roleIndex];
    typedRole.textContent = currentRole.substring(0, characterIndex);

    if (!deleting && characterIndex < currentRole.length) {
      characterIndex++;
      setTimeout(typeRole, 85);
    } else if (deleting && characterIndex > 0) {
      characterIndex--;
      setTimeout(typeRole, 42);
    } else {
      deleting = !deleting;
      if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, deleting ? 1300 : 250);
    }
  }
  typeRole();

  // 4. Reveal sections as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // 5. Scroll progress, active navigation, and back-to-top button.
  const sections = document.querySelectorAll("main section[id]");
  function handleScroll() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
    backToTop.classList.toggle("visible", window.scrollY > 500);

    let currentSection = "home";
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 150) currentSection = section.id;
    });
    navItems.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
    });
  }
  window.addEventListener("scroll", handleScroll);
  handleScroll();

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // 6. Editable skill chips: enable edit mode to remove skills you don't know.
  const editSkillsButton = document.getElementById("editSkills");
  const skillsSection = document.getElementById("skills");
  const editHint = document.getElementById("editHint");
  let editingSkills = false;

  document.querySelectorAll(".skill-chip").forEach(chip => {
    const removeButton = document.createElement("button");
    removeButton.className = "remove-skill";
    removeButton.type = "button";
    removeButton.textContent = "×";
    removeButton.setAttribute("aria-label", `Remove ${chip.childNodes[0].textContent.trim()}`);
    removeButton.addEventListener("click", () => chip.remove());
    chip.appendChild(removeButton);
  });

  editSkillsButton.addEventListener("click", () => {
    editingSkills = !editingSkills;
    skillsSection.classList.toggle("editing-skills", editingSkills);
    editHint.hidden = !editingSkills;
    editSkillsButton.innerHTML = editingSkills ? "Done editing ✓" : "Edit skills <span>✎</span>";
  });

  // 7. Preview modal used by achievement proof, certificate, and project cards.
  const modal = document.getElementById("previewModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalText = document.getElementById("modalText");

  function openPreview(title, description) {
    modalTitle.textContent = title;
    modalText.textContent = description;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closePreview() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-preview]").forEach(button => {
    button.addEventListener("click", () => {
      openPreview(button.dataset.preview, "This is a clearly marked sample. Add the genuine proof or certificate when you have earned it.");
    });
  });

  document.querySelectorAll(".demo-button").forEach(button => {
    button.addEventListener("click", () => {
      openPreview(button.dataset.project, "This card is a project idea/template. Build the project first, then replace the GitHub and demo links with your own working URLs.");
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach(button => button.addEventListener("click", closePreview));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("open")) closePreview();
  });

  // 8. Resume download. This creates a simple editable text resume locally.
  document.getElementById("downloadResume").addEventListener("click", () => {
    const resumeText = `MUHAMMED MINHAJ PK
BCA (AI & DATA ANALYTICS) — FIRST YEAR
Jain University, Kochi

PROFILE
Enthusiastic first-year BCA student interested in programming, technology,
problem-solving, and building creative digital solutions.

EDUCATION
Bachelor of Computer Applications (AI & Data Analytics)
Jain University, Kochi | First Year

SKILLS
Edit this list to include only technologies you have genuinely learned:
Python (Beginner), HTML (Beginner), CSS (Beginner), JavaScript (Learning)

PROJECTS
Add your completed projects, descriptions, and repository links here.

ACHIEVEMENTS & CERTIFICATIONS
Add only genuine achievements, courses, and certificates here.

CONTACT
Email: your.email@example.com
GitHub: https://github.com/your-username
LinkedIn: https://www.linkedin.com/in/your-profile

Note: Replace all sample details with your accurate information before sharing.`;
    const file = new Blob([resumeText], { type: "text/plain" });
    const fileUrl = URL.createObjectURL(file);
    const downloadLink = document.createElement("a");
    downloadLink.href = fileUrl;
    downloadLink.download = "Muhammed-Minhaj-PK-Resume.txt";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    URL.revokeObjectURL(fileUrl);
  });

  // 9. Frontend-only contact form validation. It does NOT send or store messages.
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const fields = [
    { id: "name", errorId: "nameError", message: "Please enter your name (at least 2 characters).", check: value => value.trim().length >= 2 },
    { id: "email", errorId: "emailError", message: "Please enter a valid email address.", check: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) },
    { id: "subject", errorId: "subjectError", message: "Please enter a subject.", check: value => value.trim().length > 0 },
    { id: "message", errorId: "messageError", message: "Please write at least 10 characters.", check: value => value.trim().length >= 10 }
  ];

  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    let formIsValid = true;

    fields.forEach(field => {
      const input = document.getElementById(field.id);
      const error = document.getElementById(field.errorId);
      const valid = field.check(input.value);
      input.classList.toggle("invalid", !valid);
      error.textContent = valid ? "" : field.message;
      if (!valid) formIsValid = false;
    });

    if (formIsValid) {
      formStatus.textContent = "All fields look valid. This demo does not send messages—connect a backend or email service to enable delivery.";
      formStatus.style.color = "#7fd6a4";
    } else {
      formStatus.textContent = "Please correct the highlighted fields and try again.";
      formStatus.style.color = "#ef8b7e";
    }
  });

  // Clear an error as the user edits that field.
  fields.forEach(field => {
    document.getElementById(field.id).addEventListener("input", () => {
      document.getElementById(field.id).classList.remove("invalid");
      document.getElementById(field.errorId).textContent = "";
    });
  });

  // 10. Keep the footer year current.
  document.getElementById("year").textContent = new Date().getFullYear();
});
