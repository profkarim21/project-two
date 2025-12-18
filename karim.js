// ====== BASIC PROFILE (عدّل هنا بسهولة) ======
const PROFILE = {
  nameFull: "Karim Abbas AL-Ashery",
  nameShort: "Prof Karim",
  email: "profkvrim@gmail.com",
  footerName: "Karim Abbas",
};

// ✨ الخطوة 4: غيّر هذا الرابط إلى رابط السيرفر بتاعك بعد ما ترفعه
const API_URL = "http://localhost:5000"; // مثال للرابط بعد الرفع: https://your-app-name.onrender.com

// ====== DOM SHORTCUTS ======
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

// ====== THEME (persist) ======
const themeBtn = $("#themeBtn");
const savedTheme = localStorage.getItem("theme") || "dark";
if (savedTheme === "light") document.body.classList.add("light");

themeBtn?.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("light") ? "light" : "dark"
  );
});

// ====== SET PROFILE TEXT ======
$("#nameFull").textContent = PROFILE.nameFull;
$("#nameShort").textContent = PROFILE.nameShort;
$("#nameFooter").textContent = PROFILE.footerName;
$("#emailLink").setAttribute("href", `mailto:${PROFILE.email}`);
$("#emailLink").textContent = PROFILE.email;
$("#year").textContent = new Date().getFullYear();

// ====== PROJECTS SEARCH ======
const searchInput = $("#searchProjects");
const clearBtn = $("#clearSearch");
const projects = $$(".project");

function filterProjects() {
  const q = (searchInput.value || "").toLowerCase().trim();
  projects.forEach((card) => {
    const text = card.innerText.toLowerCase();
    card.style.display = text.includes(q) ? "" : "none";
  });
}
searchInput?.addEventListener("input", filterProjects);
clearBtn?.addEventListener("click", () => {
  searchInput.value = "";
  filterProjects();
});

// ====== CONTACT FORM (basic validation) ======
$("#contactForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const submitBtn = $("#contactForm button[type='submit']");
  const name = $("#fieldName").value.trim();
  const email = $("#fieldEmail").value.trim();
  const msg = $("#fieldMsg").value.trim();
  const note = $("#formNote");

  if (!name || !email || !msg) {
    note.textContent = "⚠️ يرجى ملء جميع الحقول.";
    note.style.color = "var(--brand)";
    return;
  }

  // Disable button and show loading state
  submitBtn.disabled = true;
  submitBtn.textContent = "جاري الإرسال...";
  note.textContent = "";

  try {
    const response = await fetch(`${API_URL}/send`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, msg }),
    });
    const data = await response.json();
    note.textContent = data.message;
    note.style.color = data.success ? "var(--accent)" : "var(--brand)";
    if (data.success) form.reset();
  } catch (error) {
    note.textContent = "❌ حدث خطأ في الشبكة، يرجى المحاولة مرة أخرى.";
    note.style.color = "var(--brand)";
  } finally {
    // Re-enable button
    submitBtn.disabled = false;
    submitBtn.textContent = "إرسال";
  }
});

// ====== REVEAL ON SCROLL ======
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) =>
      en.target.classList.toggle("is-visible", en.isIntersecting)
    );
  },
  { threshold: 0.15 }
);

$$(".section, .project, .card, .hero-inner > *").forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});
