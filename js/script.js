// =====================
//   TRADUCCIONES (i18n)
// =====================
const translations = {
  es: {
    page_title: "Luciano González – Arquitecto",
    brand: "Luciano González • SECTOR8 arquitectura",

    nav_home: "Home",
    nav_about: "Sobre mí",
    nav_projects: "Proyectos",
    nav_contact: "Contacto",

    hero_eyebrow: "Arquitectura residencial &amp; propiedad horizontal",
    hero_title: "Viviendas, locales y reformas<br>pensadas para usarse todos los días.",
    hero_lede:
      "Proyectos claros, luminosos y funcionales, con dirección de obra cercana desde el anteproyecto hasta la entrega final.",

    stat_experience_label: "años de experiencia",
    stat_projects_label: "proyectos",
    stat_city_number: "Rosario",
    stat_city_label: "proyectos en otras ciudades a convenir",

    project1_tag: "Proyecto 01",
    project1_title: "Terraza + Quincho Atelier",
    project1_text:
      "Espacio semicubierto para encuentros familiares, con estructura liviana, luz natural filtrada y conexión directa con el jardín.",

    project2_tag: "Proyecto 02",
    project2_title: "Café Boutique",
    project2_text:
      "Interior cálido y contemporáneo para un café de especialidad: madera, textura y luz rasante sobre una barra protagonista.",

    project3_tag: "Proyecto 03",
    project3_title: "Casa Contemporánea",
    project3_text:
      "Vivienda unifamiliar de líneas puras, hormigón visto y carpinterías amplias que integran interior y exterior.",

    project4_tag: "Proyecto 04",
    project4_title: "Edificio en esquina",
    project4_text:
      "Propiedad horizontal con frentes despejados, balcones profundos y plantas funcionales diseñadas para la vida cotidiana.",

    project5_tag: "Proyecto 05",
    project5_title: "Vivienda en altura",
    project5_text:
      "Unidades luminosas con proporciones claras, materiales durables y detalles cuidados en accesos y espacios comunes.",

    footer_rights: "© 2025 Luciano González Arquitecto.",
    footer_dev: "Portafolio desarrollado por Luciano Andrés González."
  },

  en: {
    page_title: "Luciano González – Architect",
    brand: "Luciano González • SECTOR8 architecture",

    nav_home: "Home",
    nav_about: "About Me",
    nav_projects: "Projects",
    nav_contact: "Contact",

    hero_eyebrow: "Residential architecture &amp; multi-family housing",
    hero_title: "Homes, retail spaces, and renovations<br>designed for everyday living.",
    hero_lede:
      "Clear, bright, and functional projects, with hands-on supervision from concept design to final delivery.",

    stat_experience_label: "years of experience",
    stat_projects_label: "projects",
    stat_city_number: "Rosario",
    stat_city_label: "projects in other cities upon request",

    project1_tag: "Project 01",
    project1_title: "Rooftop Terrace + Atelier",
    project1_text:
      "Semi-covered space for family gatherings, with a light structure, filtered natural light, and direct connection to the garden.",

    project2_tag: "Project 02",
    project2_title: "Boutique Café",
    project2_text:
      "Warm, contemporary interior for a specialty coffee shop: wood, texture, and grazing light over a statement bar.",

    project3_tag: "Project 03",
    project3_title: "Contemporary House",
    project3_text:
      "Single-family home with clean lines, exposed concrete, and large openings that connect interior and exterior.",

    project4_tag: "Project 04",
    project4_title: "Corner Residential Building",
    project4_text:
      "Multi-family building with open façades, deep balconies, and functional layouts designed for everyday life.",

    project5_tag: "Project 05",
    project5_title: "Mid-Rise Housing",
    project5_text:
      "Bright units with clear proportions, durable materials, and carefully designed entry and shared spaces.",

    footer_rights: "© 2025 Luciano González Architect.",
    footer_dev: "Portfolio developed by Luciano Andrés González."
  }
};

function detectLanguage() {
  const lang =
    (navigator.language || navigator.userLanguage || "es")
      .slice(0, 2)
      .toLowerCase();

  return ["es", "en"].includes(lang) ? lang : "es";
}

function applyTranslations(lang) {
  const elements = document.querySelectorAll("[data-i18n]");

  elements.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = translations[lang] && translations[lang][key];
    if (value) {
      el.innerHTML = value; // innerHTML porque algunas tienen <br> y &amp;
    }
  });
}

// Ejecutar cuando el DOM ya está listo
document.addEventListener("DOMContentLoaded", () => {
  const lang = detectLanguage();
  applyTranslations(lang);

  // ---- TOGGLE MENÚ MOBILE ----
  const navToggle = document.querySelector(".hero-nav__toggle");
  const navLinks  = document.querySelector(".hero-nav__links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen);
    });

    // Cerrar menú cuando se hace clic en un link
    navLinks.addEventListener("click", (event) => {
      if (event.target.tagName === "A") {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }
});


// ---- GSAP + ScrollTrigger ----
gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

ScrollTrigger.defaults({
  markers: false
});

// pequeña función helper para el texto activo
function setActiveSection(section, all) {
  all.forEach(s => s.classList.remove("active"));
  section.classList.add("active");
}

/* =========================================================
   DESKTOP (estilo Nicolai)  -  min-width: 666px
========================================================= */
mm.add("(min-width: 666px)", () => {
  const sections = gsap.utils.toArray(".gallery-item");
  const photos   = gsap.utils.toArray(".gallery__photo");

  if (!sections.length || !photos.length) return;

  // Mapear fotos por data-id
  const photoMap = {};
  photos.forEach(img => {
    photoMap[img.dataset.id] = img;
  });

  // Estado inicial de todas las fotos
  gsap.set(photos, {
    clipPath: "inset(100% 0% 0% 0%)",
    autoAlpha: 1
  });

  // Primera “slide” inicial
  const firstSection = sections[0];
  const firstColor   = firstSection.dataset.color || "#1A1A1A";
  const firstImg     = photoMap[firstSection.dataset.id];

  gsap.set(".gallery", { backgroundColor: firstColor });
  if (firstImg) {
    gsap.set(firstImg, { clipPath: "inset(0% 0% 0% 0%)" });
  }
  firstSection.classList.add("active");

  // Timeline por cada proyecto
  sections.forEach(section => {
    const id    = section.dataset.id;
    const img   = photoMap[id];
    const color = section.dataset.color || "#1A1A1A";
    if (!img) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top center",      // cuando el texto entra al centro...
        end: "bottom center",     // ...hasta que se va
        scrub: true,
        onEnter:    () => setActiveSection(section, sections),
        onEnterBack:() => setActiveSection(section, sections)
      }
    });

    // cambiar color de fondo
    tl.to(".gallery", {
      backgroundColor: color,
      ease: "none",
      duration: 1
    }, 0);

    // revelar imagen correspondiente (sube desde abajo)
    tl.to(img, {
      clipPath: "inset(0% 0% 0% 0%)",
      ease: "power2.out",
      duration: 1.5
    }, 0);
  });
});

/* =========================================================
   MOBILE (max-width: 665px)
   Scroll simple: texto + imagen juntos, sin fondo cambiando
========================================================= */
mm.add("(max-width: 665px)", () => {
  const sections = gsap.utils.toArray(".gallery-item");

  if (!sections.length) return;

  sections.forEach(section => {
    gsap.from(section, {
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
      },
      opacity: 0,
      y: 30,
      duration: 0.5
    });
  });
});
