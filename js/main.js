const LEGACY_PREFIX =
  "assets/c__Users_brayan.dlsantos_AppData_Roaming_Cursor_User_workspaceStorage_7c71f7497c769d49ec6b60f9998d8c21_images_";

const PROJECTS = [
  { n: 1, title: "Residencia cantilever", cat: "Render · vivienda" },
  { n: 2, title: "Balcón integrado", cat: "Render · exterior" },
  { n: 3, title: "Vivienda dos niveles", cat: "Render · fachada" },
  { n: 4, title: "Volúmenes contemporáneos", cat: "Render · unifamiliar" },
  { n: 5, title: "Desarrollo aéreo", cat: "Render · conjunto" },
  { n: 6, title: "Multifamiliar premium", cat: "Render · crepúsculo" },
  { n: 7, title: "Fachada escultórica", cat: "Render · detalle" },
  { n: 8, title: "Cimentación y acero", cat: "Obra · estructura" },
  { n: 9, title: "Replanteo en sitio", cat: "Obra · inicio" },
  { n: 10, title: "Residencia cálida", cat: "Render · acceso" },
  { n: 11, title: "Obra en progreso", cat: "Foto · fachada" },
  { n: 12, title: "Avance de albañilería", cat: "Foto · detalle" },
  { n: 13, title: "Vivienda terracota", cat: "Foto · estructura" },
  { n: 14, title: "Complejo urbano", cat: "Foto · multifamiliar" },
  { n: 15, title: "Townhouses en fila", cat: "Foto · conjunto" },
  { n: 16, title: "Dúplex contemporáneo", cat: "Foto · calle" },
];

function assetUrl(index) {
  const num = String(index).padStart(2, "0");
  return `images/portfolio-${num}.png`;
}

const LEGACY_IDS = [
  "cd524640-7b7e-490c-9f93-a51e2c0df818-8f6e643d-1ab5-4291-9d08-29d1f096617c.png",
  "41972e9e-3013-4bcf-8c10-cdcd38ded08f-c50f333d-f470-44ba-a066-8b05e5fef14e.png",
  "68e2d11a-d107-4286-9d2f-485307e31cf0-0992b78c-847b-45c8-b130-c6eec649b060.png",
  "1efbfb9a-4599-4aeb-b1f4-beaaac3b3d85-e872e78a-57ea-4c6f-a355-122e3017ffda.png",
  "d16dd492-30bc-4777-b26c-d97fb670e257-a0f570ce-a810-49ee-b936-82453edb17ea.png",
  "5e20b8b0-ff52-4a2e-b6f9-8c40010523c1-da0c398f-a152-40fa-8ac9-99d09a7992b3.png",
  "4bd8f41f-8399-4f43-9732-4fffb80764f1-413c3a49-46ce-43b1-b230-fe8c40dde256.png",
  "c991d4e5-4b02-41f8-9ef9-fce671eed1ac-ea8d6826-a543-4ef0-bfba-97d1470f99c6.png",
  "e0b8d6d4-b696-4714-91da-f37eafedf9f1-32d091de-16d7-443b-a022-fe56b66b7736.png",
  "84ffbe25-145b-4766-9c9a-ab3f2e92f6fd-0bcde220-fe5b-4d2b-8104-363614e19ce1.png",
  "bf47b6df-be65-4625-a4e5-e86aab69b9fd-445ccec2-d3d0-4373-9f5c-6192e45cd5a5.png",
  "8133d148-f877-4fc6-a4d1-62c140466c93-0c3185fc-dbef-4021-abde-b40153829e0b.png",
  "3dbd5b97-a490-411e-a9c9-ee613d9d219b-d0f229a4-1975-447f-b40b-0322e6427aa8.png",
  "d21aa93b-19b7-41a9-a74d-28be809f50fe-da89e30f-eb27-4dec-b031-29a1672ebe9c.png",
  "ee881081-4bfe-490e-8792-818d92fc5d52-b4dd7e5f-da77-4b61-b5d2-0b8db0c71394.png",
  "70147a90-2cfa-49cb-9795-562115185dcd-6ede4fa5-7959-4918-b1c9-09929cb5b0a5.png",
];

function legacyUrl(index) {
  return `${LEGACY_PREFIX}${LEGACY_IDS[index]}`;
}

function initHeader() {
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  };

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!open);
  });

  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setOpen(false));
  });
}

function initReveal() {
  const els = document.querySelectorAll("[data-reveal]");
  if (!els.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  els.forEach((el) => io.observe(el));
}

function initPortfolio() {
  const root = document.querySelector("[data-portfolio]");
  if (!root) return;

  root.innerHTML = PROJECTS.map((p, i) => {
    const src = assetUrl(p.n);
    const fallback = legacyUrl(i);
    return `
    <article class="portfolio-card">
      <img src="${src}" alt="${p.title}" loading="lazy" width="800" height="600" decoding="async" data-fallback="${fallback}" />
      <div class="portfolio-meta">
        <span>${p.cat}</span>
        <h3>${p.title}</h3>
      </div>
    </article>`;
  }).join("");

  root.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", function () {
      const card = this.closest(".portfolio-card");
      const fb = this.getAttribute("data-fallback");
      if (fb && this.dataset.tried !== "1") {
        this.dataset.tried = "1";
        this.src = fb;
        return;
      }
      card?.classList.add("portfolio-card--ph");
    });
  });
}

function initHeroImage() {
  const heroImg = document.querySelector(".hero-img");
  if (heroImg && PROJECTS[0]) {
    heroImg.src = assetUrl(PROJECTS[0].n);
    heroImg.alt = "Proyecto destacado JC Constructora";
    heroImg.addEventListener("error", function () {
      const fb = legacyUrl(0);
      if (this.dataset.tried !== "1") {
        this.dataset.tried = "1";
        this.src = fb;
        return;
      }
      this.style.display = "none";
    });
  }
}

function initParallax() {
  const layer = document.querySelector("[data-parallax]");
  if (!layer) return;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY * 0.18;
      layer.style.transform = `translateY(${y}px)`;
    },
    { passive: true }
  );
}

function initTilt() {
  const wrap = document.querySelector("[data-tilt]");
  if (!wrap) return;
  const inner = wrap.querySelector(".about-card") || wrap;

  wrap.addEventListener("pointermove", (e) => {
    const r = wrap.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    inner.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });

  wrap.addEventListener("pointerleave", () => {
    inner.style.transform = "";
  });
}

function initYear() {
  const el = document.querySelector("[data-year]");
  if (el) el.textContent = String(new Date().getFullYear());
}

function initForm() {
  const form = document.getElementById("form-contacto");
  const msg = document.querySelector("[data-form-msg]");
  if (!form || !msg) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    msg.textContent = "Gracias. Hemos registrado tu solicitud; un asesor te contactará pronto.";
    form.reset();
  });
}

initHeader();
initNav();
initReveal();
initHeroImage();
initPortfolio();
initParallax();
initTilt();
initYear();
initForm();
