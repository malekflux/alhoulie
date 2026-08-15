/**
 * ALHOULIE FINE JEWELRY - DIGITAL SIGNAGE ENGINE (V2)
 * Automated Looping, High-End Particle Glitter Canvas, Smooth Transitions
 */

const SLIDES_DATA = [
  {
    id: 1,
    background: 'assets/hero_model.jpg',
    tag: 'مجموعة الحُلى 2026',
    title: 'فخامة الذهب <span>والأناقة الملكية</span>',
    subTitle: 'ROYAL GOLD & GEMSTONES',
    description: 'تشكيلة ساحرة مصاغة بأعلى درجات الإتقان لتبرز حضورك الراقي في كل لحظة.',
    productImg: 'assets/prod_black_clover_bangle.jpg',
    productName: 'أسورة كلوفر أونيكس أسود',
    productSub: 'Black Clover Gold Bangle',
    badge: 'الأكثر طلباً'
  },
  {
    id: 2,
    background: 'assets/banner_clover.jpg',
    tag: 'أساور الملاكيت والكلوفر',
    title: 'تناغم الذهب <span>والأحجار الطبيعية</span>',
    subTitle: 'ICONIC CLOVER COLLECTION',
    description: 'بريق الذهب الإيطالي المقاوم للصدأ مدمجاً بالأونيكس وحجر الملاكيت الأخضر.',
    productImg: 'assets/prod_black_clover_bangle.jpg',
    productName: 'بانجل الكلوفر الكلاسيكي',
    productSub: '316L Medical Steel & Gold Finish',
    badge: 'SIGNATURE'
  },
  {
    id: 3,
    background: 'assets/banner_rings.jpg',
    tag: 'خواتم السهرة والألماس',
    title: 'بريق الفراشة <span>وسحر الصدف</span>',
    subTitle: 'BUTTERFLY HERITAGE RING',
    description: 'خاتم الفراشة المصاغ من عرق اللؤلؤ الطبيعي والزركون السويسري اللامع.',
    productImg: 'assets/prod_butterfly_ring.jpg',
    productName: 'خاتم الفراشة الصدفي ستانلس',
    productSub: 'Mother of Pearl & Zircon Ring',
    badge: 'TRENDING'
  },
  {
    id: 4,
    background: 'assets/banner_earrings.jpg',
    tag: 'أقراط الوردة السوداء الفاخرة',
    title: 'عصرية وجرأة <span>بلمسة أنثوية ناعمة</span>',
    subTitle: 'BLACK FLOWER EARRINGS',
    description: 'تصميم الوردة المخملية السوداء مع قلب ذهبي لامع مطلي ومقاوم لتغير اللون.',
    productImg: 'assets/prod_black_flower_earrings.jpg',
    productName: 'حلق الوردة الأسود الفاخر',
    productSub: 'Matte Black Floral Luxury',
    badge: 'NEW ARRIVAL'
  },
  {
    id: 5,
    background: 'assets/hero_hand_gold.jpg',
    tag: 'سلاسل وقلادات النجوم',
    title: 'قلادة النجمة <span>والفيروز الساحر</span>',
    subTitle: 'STARBURST TURQUOISE PENDANT',
    description: 'إشراقة نجمية مصاغة بحرفية عالية ومرصعة بأحجار التيركواز الفيروزية.',
    productImg: 'assets/prod_starburst_necklace.jpg',
    productName: 'قلادة النجمة الفيروزية',
    productSub: 'Gold Starburst Turquoise Chain',
    badge: 'EXCLUSIVE'
  },
  {
    id: 6,
    background: 'assets/banner_anklet.jpg',
    tag: 'خلاخل الصيف والأحجار الشفافة',
    title: 'إشراقة الصيف <span>بنعومة فائقة</span>',
    subTitle: 'MICROCEMENT ANKLET',
    description: 'خلخال خرز ملون مع أحجار كريستالية براقة مقاوم للماء والعوامل الجوية.',
    productImg: 'assets/prod_microcement_anklet.jpg',
    productName: 'خلخال ميكروسيمنت الملون',
    productSub: 'Waterproof Beaded Gold Anklet',
    badge: 'SUMMER VIBE'
  },
  {
    id: 7,
    background: 'assets/banner_clover.jpg',
    tag: 'سلاسل الكف الهاند تشين',
    title: 'فخامة الكف <span>بتفاصيل البحر الساحرة</span>',
    subTitle: 'NAUTICAL HAND CHAIN',
    description: 'سلسلة يد أنيقة متصلة بأصداف ونجوم البحر المرصعة بالزركون الأزرق الكريستالي.',
    productImg: 'assets/prod_hand_chain.jpg',
    productName: 'سلسلة يد (هاند تشين) موديل 1',
    productSub: 'Artisan Ocean Hand Chain',
    badge: 'BEST SELLER'
  }
];

const SLIDE_INTERVAL = 7000; // 7 seconds
let activeIndex = 0;
let autoTimer = null;
let isPaused = false;

document.addEventListener('DOMContentLoaded', () => {
  initGlitterCanvas();
  renderSlides();
  setupSignageControls();
  startSignageLoop();
});

function renderSlides() {
  const container = document.getElementById('slidesContainer');
  if (!container) return;

  container.innerHTML = '';

  SLIDES_DATA.forEach((slide, idx) => {
    const slideEl = document.createElement('div');
    slideEl.className = `slide-item ${idx === 0 ? 'active' : ''}`;
    slideEl.dataset.index = idx;

    slideEl.innerHTML = `
      <div class="slide-visual-bg" style="background-image: url('${slide.background}')"></div>
      <div class="slide-dimmer-vignette"></div>

      <!-- 1:1 Product Card -->
      <div class="product-hero-card">
        <div class="product-pill-badge">${slide.badge}</div>
        <div class="product-img-box">
          <img src="${slide.productImg}" alt="${slide.productName}" loading="eager" onerror="this.src='assets/logo.png'">
        </div>
        <div class="product-meta-content">
          <h4 class="product-meta-name">${slide.productName}</h4>
          <p class="product-meta-sub">${slide.productSub}</p>
        </div>
      </div>

      <!-- Editorial Bottom Box -->
      <div class="editorial-card">
        <span class="editorial-tag">${slide.tag}</span>
        <h2 class="editorial-title">${slide.title}</h2>
        <div class="editorial-subtitle">${slide.subTitle}</div>
        <p class="editorial-desc">${slide.description}</p>
        <div class="editorial-gold-rule"></div>
      </div>
    `;

    container.appendChild(slideEl);
  });
}

function startSignageLoop() {
  resetProgressBar();
  clearInterval(autoTimer);
  autoTimer = setInterval(() => {
    if (!isPaused) {
      nextSlide();
    }
  }, SLIDE_INTERVAL);
}

function nextSlide() {
  const nextIdx = (activeIndex + 1) % SLIDES_DATA.length;
  goToSlide(nextIdx);
}

function prevSlide() {
  const prevIdx = (activeIndex - 1 + SLIDES_DATA.length) % SLIDES_DATA.length;
  goToSlide(prevIdx);
}

function goToSlide(index) {
  activeIndex = index;
  const allSlides = document.querySelectorAll('.slide-item');
  allSlides.forEach((s, idx) => {
    s.classList.toggle('active', idx === activeIndex);
  });
  resetProgressBar();
}

function resetProgressBar() {
  const bar = document.getElementById('loopProgress');
  if (!bar) return;
  bar.style.transition = 'none';
  bar.style.width = '0%';
  setTimeout(() => {
    bar.style.transition = `width ${SLIDE_INTERVAL}ms linear`;
    bar.style.width = '100%';
  }, 40);
}

function setupSignageControls() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      nextSlide();
      startSignageLoop();
    } else if (e.key === 'ArrowLeft') {
      prevSlide();
      startSignageLoop();
    } else if (e.key.toLowerCase() === 'f') {
      toggleFullscreen();
    } else if (e.key.toLowerCase() === 'p') {
      isPaused = !isPaused;
    }
  });

  const fsBtn = document.getElementById('fsToggle');
  if (fsBtn) {
    fsBtn.addEventListener('click', toggleFullscreen);
  }
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    if (document.exitFullscreen) document.exitFullscreen();
  }
}

// Subtle Gold Dust Canvas
function initGlitterCanvas() {
  const canvas = document.getElementById('gold-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let w, h;
  let particles = [];
  const count = 35;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  class Dust {
    constructor() {
      this.init(true);
    }
    init(initial = false) {
      this.x = Math.random() * w;
      this.y = initial ? Math.random() * h : h + 10;
      this.size = Math.random() * 2.0 + 0.6;
      this.speedY = Math.random() * 0.35 + 0.12;
      this.speedX = (Math.random() - 0.5) * 0.25;
      this.angle = Math.random() * Math.PI * 2;
      this.twinkle = Math.random() * 0.03 + 0.01;
    }
    update() {
      this.y -= this.speedY;
      this.x += Math.sin(this.angle) * 0.25 + this.speedX;
      this.angle += this.twinkle;
      this.alpha = 0.25 + Math.sin(this.angle) * 0.3;
      if (this.y < -10 || this.x < -10 || this.x > w + 10) {
        this.init();
      }
    }
    draw() {
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(247, 216, 106, ${Math.max(0, this.alpha)})`;
      ctx.shadowColor = 'rgba(229, 193, 88, 0.8)';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < count; i++) {
    particles.push(new Dust());
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    for (let p of particles) {
      p.update();
      p.draw();
    }
    requestAnimationFrame(animate);
  }

  animate();
}
