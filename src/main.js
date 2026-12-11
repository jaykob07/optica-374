import './style.css';

const WHATSAPP_NUMBER = '573236609139';

const FRAMES_CATALOG = [
  {
    id: 'razza-aviator',
    title: 'Razza Aviator Silver',
    code: 'Ref. 26923 • 58□17',
    category: 'metalicas',
    categoryLabel: 'Metálica',
    image: '/images/montura-aviador.jpeg',
    description:
      'Montura clásica estilo aviador con doble puente en acabado plateado brillante. Ultraligera, resistente y con plaquetas anatómicas ajustables.',
    specs: ['Acero ligero', 'Doble puente', 'Apta para fórmula o sol']
  },
  {
    id: 'razza-browline',
    title: 'Razza Browline Executive',
    code: 'Ref. 26171 • 53□15',
    category: 'metalicas',
    categoryLabel: 'Semi-al Aire',
    image: '/images/montura-browline.jpeg',
    description:
      'Diseño ejecutivo semi-al aire en contraste negro mate y detalles dorados. Aporta carácter y ligereza visual para uso diario o profesional.',
    specs: ['Negro & Dorado', 'Semi-al aire', 'Plaquetas suaves']
  },
  {
    id: 'frys-crystal',
    title: 'Frys Crystal Clear',
    code: 'Ref. F3005 • 52□22-142',
    category: 'acetato',
    categoryLabel: 'Acetato Cristal',
    image: '/images/montura-cristal.jpeg',
    description:
      'Montura en acetato transparente cristal que ilumina las facciones del rostro. Versátil, moderna y perfecta para lentes con filtro de luz azul.',
    specs: ['Acetato translúcido', 'Unisex', 'Bisagra reforzada']
  },
  {
    id: 'think-pink-mazzucchelli',
    title: 'Think Pink Mazzucchelli',
    code: 'Ref. TP2019 • 54□16-140',
    category: 'tendencia',
    categoryLabel: 'Diseño & Tendencia',
    image: '/images/montura-cateye.jpeg',
    description:
      'Silueta geométrica cat-eye elaborada en auténtico Acetato Mazzucchelli tono azul hielo translúcido con estilizadas varillas metálicas doradas.',
    specs: ['Acetato Mazzucchelli', 'Varilla dorada', 'Estilo Cat-Eye']
  },
  {
    id: 'ko-noir',
    title: 'K.O Noir Prestige',
    code: 'Ref. KM2 • 53□16-145',
    category: 'acetato',
    categoryLabel: 'Acetato Premium',
    image: '/images/montura-clasica-negra.jpeg',
    description:
      'Montura en acetato negro intenso de alto brillo con apliques facetados y varillas trabajadas. Presencia sofisticada para que veas y te vean mejor.',
    specs: ['Acetato alto brillo', 'Detalle en varilla', 'Alta durabilidad']
  }
];

function buildWhatsAppUrl(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

// Render Frames Catalog
const framesGrid = document.getElementById('frames-grid');
const filterButtons = document.querySelectorAll('.filter-btn');

function renderFrames(filter = 'todas') {
  if (!framesGrid) return;

  const filtered =
    filter === 'todas'
      ? FRAMES_CATALOG
      : FRAMES_CATALOG.filter((item) => item.category === filter);

  framesGrid.innerHTML = filtered
    .map((frame) => {
      const waLink = buildWhatsAppUrl(
        `Hola Ópticas 374, me interesa la montura "${frame.title}" (${frame.code}) que vi en la página web. ¿Está disponible?`
      );

      return `
        <article class="frame-card" data-id="${frame.id}">
          <div class="frame-media" data-open-modal="${frame.id}">
            <img src="${frame.image}" alt="Montura ${frame.title} en Ópticas 374 Cali" loading="lazy" />
            <span class="frame-badge">${frame.categoryLabel}</span>
            <button type="button" class="frame-zoom-btn" data-open-modal="${frame.id}">
              Ver detalle
            </button>
          </div>
          <div class="frame-body">
            <div class="frame-meta">
              <h3 class="frame-title">${frame.title}</h3>
              <span class="frame-code">${frame.code}</span>
            </div>
            <p class="frame-desc">${frame.description}</p>
            <div class="frame-actions">
              <button type="button" class="btn btn-outline" data-open-modal="${frame.id}">
                Ampliar
              </button>
              <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                Consultar
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderFrames(btn.dataset.filter);
  });
});

renderFrames();

// Lightbox Modal for Frame Details
const modal = document.getElementById('frame-modal');
const modalClose = document.getElementById('modal-close');
const modalImg = document.getElementById('modal-img');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalRef = document.getElementById('modal-ref');
const modalDesc = document.getElementById('modal-desc');
const modalSpecs = document.getElementById('modal-specs');
const modalWaBtn = document.getElementById('modal-wa-btn');

function openFrameModal(frameId) {
  const frame = FRAMES_CATALOG.find((f) => f.id === frameId);
  if (!frame || !modal) return;

  modalImg.src = frame.image;
  modalImg.alt = `Montura ${frame.title} - Ópticas 374`;
  modalCategory.textContent = frame.categoryLabel;
  modalTitle.textContent = frame.title;
  modalRef.textContent = frame.code;
  modalDesc.textContent = frame.description;
  modalSpecs.innerHTML = frame.specs.map((spec) => `<span>${spec}</span>`).join('');
  modalWaBtn.href = buildWhatsAppUrl(
    `Hola Ópticas 374, quiero consultar precio y disponibilidad de la montura "${frame.title}" (${frame.code}).`
  );

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeFrameModal() {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-open-modal]');
  if (trigger) {
    openFrameModal(trigger.dataset.openModal);
  }
});

modalClose?.addEventListener('click', closeFrameModal);
modal?.addEventListener('click', (event) => {
  if (event.target === modal) closeFrameModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal?.classList.contains('open')) {
    closeFrameModal();
  }
});

// Mobile Navigation Menu
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// Navbar scroll elevation
const navbar = document.getElementById('navbar');
window.addEventListener(
  'scroll',
  () => {
    if (window.scrollY > 24) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  },
  { passive: true }
);

// Quick WhatsApp Message Composer
let selectedTopic = 'Examen Visual y Fórmula';
const topicChips = document.querySelectorAll('#topic-chips .chip');

topicChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    topicChips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    selectedTopic = chip.dataset.topic || 'Asesoría General';
  });
});

const waForm = document.getElementById('wa-form');
waForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('client-name')?.value.trim();
  const note = document.getElementById('client-note')?.value.trim();

  const greeting = name
    ? `Hola Ópticas 374, mi nombre es ${name}.`
    : 'Hola Ópticas 374.';
  const topicLine = `Me gustaría recibir atención sobre: *${selectedTopic}*.`;
  const detailLine = note ? `\nDetalle: ${note}` : '';

  const fullMessage = `${greeting} ${topicLine}${detailLine}`;
  window.open(buildWhatsAppUrl(fullMessage), '_blank', 'noopener,noreferrer');
});

// Copy exact address button
const copyAddressBtn = document.getElementById('copy-address-btn');
copyAddressBtn?.addEventListener('click', async () => {
  const address =
    'Cra. 5 # 14-37, Centro Comercial Punto 14, Local F1-171, Cali, Valle del Cauca';
  try {
    await navigator.clipboard.writeText(address);
    const original = copyAddressBtn.textContent;
    copyAddressBtn.textContent = '¡Dirección copiada!';
    setTimeout(() => {
      copyAddressBtn.textContent = original;
    }, 2200);
  } catch {
    // Fallback ignored if clipboard blocked
  }
});

// Footer dynamic year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// IntersectionObserver for smooth scroll reveal
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('visible'));
}
