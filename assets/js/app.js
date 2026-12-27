/* ==========================================================================
   GLOBAL EMPIRE DREAM TEAM — UI, ROUTER & SCROLL CHOREOGRAPHY
   ========================================================================== */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
  const root = document.documentElement;

  const XS = window.XS = { view: 'home', a: 0, j: 0, day: 0, end: 0 };

  const hideLoader = () => { const el = $('#loader'); if (el) el.classList.add('done'); };
  requestAnimationFrame(() => setTimeout(hideLoader, 160));
  setTimeout(hideLoader, 900);

  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  /* Split-character 3D flip reveal on crisp serif headline (.chars) */
  $$('.chars').forEach(el => {
    const t = el.textContent.trim();
    el.innerHTML = [...t].map((ch, i) => {
      const safe = ch === ' ' ? '&nbsp;' : ch;
      return `<span class="ch" style="transition-delay:${0.1 + i * 0.04}s">${safe}</span>`;
    }).join('');
    requestAnimationFrame(() => el.classList.add('in'));
  });

  /* 5-Chapter Leadership Trajectory */
  const chapters = [
    {
      num: '01',
      era: 'Roots & Service',
      label: 'Foundation',
      items: [
        {
          i: 'fa-flag-usa',
          t: 'Mogadore, Ohio & 8 Years U.S. Marine Corps',
          p: 'Born in Mogadore, Ohio, Brian forged a foundation of discipline, accountability, and unwavering commitment through eight years of service in the United States Marine Corps.',
          tags: [['fa-location-dot', 'Mogadore, Ohio'], ['fa-shield-halved', '8 Years USMC']]
        },
        {
          i: 'fa-landmark',
          t: '20+ Years in Financial Services',
          p: 'More than two decades guiding clients and building practical fluency in capital stewardship, long-term strategy, and responsible decision-making.',
          tags: [['fa-briefcase', '20+ Years Experience']]
        }
      ]
    },
    {
      num: '02',
      era: 'Florida & Family',
      label: 'Florida Home',
      items: [
        {
          i: 'fa-umbrella-beach',
          t: 'Sarasota, Bradenton & Florida Keys',
          p: 'Calling Florida home for 15 years — devoted husband, father of six (Kaila, Lauren, Kyanna, Kaila Jade, Taylor, and Shane), and proud grandfather of three (Jaxon, Jameson, Juniper).',
          tags: [['fa-heart', 'Faith & Family'], ['fa-sun', '15 Years in Florida']]
        },
        {
          i: 'fa-house-chimney',
          t: 'Dream Villa, AMG & Rolex Milestones',
          p: 'Recognized industry earner of a 9-bedroom, 6.5-bath Million Dollar Dream Villa, Mercedes-Benz AMG, and Rolex timepiece.',
          tags: [['fa-house', '9-Bed Villa'], ['fa-car-side', 'Mercedes-Benz AMG'], ['fa-clock', 'Rolex Earner']]
        }
      ]
    },
    {
      num: '03',
      era: 'Global Scale',
      label: 'Global Empire',
      items: [
        {
          i: 'fa-globe',
          t: 'Founder · The Global Empire Dream Team',
          p: 'Over 27 years in the networking industry, training speakers, coaches, and team builders across international markets.',
          tags: [['fa-users', '27 Years Networking'], ['fa-microphone', 'International Speaker']]
        },
        {
          i: 'fa-chart-line',
          t: '$158 Million Team Volume Sales (2023)',
          p: 'Seven-figure earner and 10X Crown Ambassador guiding massive team production built on people-first mentorship.',
          tags: [['fa-crown', '10X Crown Ambassador'], ['fa-chart-bar', '$158M Volume 2023']]
        }
      ]
    },
    {
      num: '04',
      era: 'Digital Frontier',
      label: 'XAB & Innovation',
      yacht: true,
      items: [
        {
          i: 'fa-microchip',
          t: 'XAB Club & Vortex Capital AI',
          p: 'Partnering around XRP-focused digital-asset education, automated exchange-price awareness, and transparent community onboarding.',
          tags: [['fa-coins', 'XRP Awareness'], ['fa-shield', 'Wallet Safety First']]
        },
        {
          i: 'fa-qrcode',
          t: 'Direct Team Onboarding · User ID Rockstar',
          p: 'Providing clear educational roadmaps, wallet security fundamentals, and verified registration access through User ID Rockstar.',
          tags: [['fa-qrcode', 'xabclub.com · Rockstar']]
        }
      ]
    },
    {
      num: '05',
      era: 'Historic Crown',
      label: 'Worldwide First',
      yacht: true,
      items: [
        {
          i: 'fa-gem',
          t: '10X Diamond & 2X Blue Diamond Executive',
          p: 'Achieving 10X Diamond Executive and becoming the Worldwide First 2X Blue Diamond Executive across the global XAB Club community.',
          tags: [['fa-gem', '10X Diamond'], ['fa-diamond', 'Worldwide First · 2X Blue']]
        }
      ]
    }
  ];

  const stopsEl = $('#stops');
  const dotsEl = $('#dayDots');
  if (stopsEl && dotsEl) {
    stopsEl.innerHTML = chapters.map((ch, ci) =>
      `<div class="dayhead" data-di="${ci}"><b>Chapter ${ch.num}</b><span>${ch.label}</span><span class="ln"></span>${ch.yacht ? '<span class="yc">WORLDWIDE FIRST</span>' : ''}</div>` +
      ch.items.map(it =>
        `<article class="card stop reveal${it.yacht ? ' y' : ''}">
          <div class="ic"><i class="fa-solid ${it.i}"></i></div>
          <div>
            <h3>${it.t}</h3>
            <p>${it.p}</p>
            <div class="tags">
              ${it.tags.map(([ic, t]) => `<span class="tag"><i class="fa-solid ${ic}"></i>${t}</span>`).join('')}
              ${it.yacht ? '<span class="badge blue"><i class="fa-solid fa-gem"></i> Crown Era</span>' : ''}
            </div>
          </div>
        </article>`
      ).join('')
    ).join('');

    dotsEl.innerHTML = chapters.map((c, i) =>
      `<button class="${c.yacht ? 'y' : ''}${i === 0 ? ' on' : ''}" data-di="${i}" aria-label="Chapter ${c.num}: ${c.label}">
        <small>ERA</small>${c.num}
      </button>`
    ).join('');

    dotsEl.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      const h = $(`.dayhead[data-di="${b.dataset.di}"]`);
      if (h) scrollTo({ top: h.getBoundingClientRect().top + scrollY - innerHeight * 0.28, behavior: 'smooth' });
    });
  }
  const dayHeads = $$('.dayhead');
  let curDay = -1;

  /* Video showcase cards (clean vector icon crests, zero duplicate images) */
  const videos = [
    {
      badge: 'Executive Intro',
      date: '04:36 · Welcome Brief',
      title: 'Welcome to Global Empire Dream Team',
      desc: 'Official leadership welcome message from Brian Cromley — vision, discipline, and global community standards.'
    },
    {
      badge: 'Global Events',
      date: '06:12 · Highlights',
      title: 'Global Leadership & Summit Highlights',
      desc: 'International conventions, executive recognition stages, and milestone celebrations from top leaders.'
    },
    {
      badge: 'Digital Education',
      date: '08:20 · Overview',
      title: 'XRP & Digital Wallet Essentials',
      desc: 'Executive educational walkthrough on XRP network basics, private-key care, and informed participation.'
    }
  ];

  const renderVideos = el => {
    if (!el) return;
    el.innerHTML = videos.map((v, i) => `
      <article class="card post reveal" data-d="${i}">
        <div class="thumb" data-vidx="${i}" role="button" tabindex="0" aria-label="Preview ${v.title}">
          <span class="badge${i === 1 ? ' blue' : ''}"><i class="fa-solid fa-play"></i> ${v.badge}</span>
          <span class="play"><i class="fa-solid fa-play"></i></span>
        </div>
        <div class="body">
          <span class="date"><i class="fa-regular fa-clock"></i>${v.date}</span>
          <h3>${v.title}</h3>
          <p>${v.desc}</p>
        </div>
      </article>`).join('');
  };
  renderVideos($('#videoFeed'));
  renderVideos($('#storiesVideoFeed'));

  /* Video Showcase Modal */
  const vmodal = $('#vmodal'), vTitle = $('#vmodalTitle'), vDesc = $('#vmodalDesc');
  const closeVM = () => { if (vmodal) { vmodal.classList.remove('open'); document.body.style.overflow = ''; } };
  if (vmodal) {
    $('#vmodalClose').onclick = closeVM;
    vmodal.addEventListener('click', e => { if (e.target === vmodal) closeVM(); });
    document.addEventListener('click', e => {
      const card = e.target.closest('[data-vidx]');
      if (!card) return;
      const v = videos[+card.dataset.vidx];
      if (!v) return;
      vTitle.textContent = v.title;
      vDesc.textContent = v.desc;
      vmodal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }
  addEventListener('keydown', e => { if (e.key === 'Escape' && vmodal?.classList.contains('open')) closeVM(); });

  /* Copy Referral Link buttons */
  ['#copyRefBtn', '#copyRefBtnJoin'].forEach(sel => {
    const btn = $(sel);
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const url = btn.dataset.ref;
      try {
        await navigator.clipboard.writeText(url);
        const orig = btn.innerHTML;
        btn.innerHTML = 'Copied Rockstar Link <span class="arr"><i class="fa-solid fa-check"></i></span>';
        setTimeout(() => { btn.innerHTML = orig; }, 2200);
      } catch {
        window.open(url, '_blank', 'noopener');
      }
    });
  });

  /* Website Assistant Drawer */
  const chatPanel = $('#chatPanel'), chatToggle = $('#chatToggle'), chatClose = $('#chatClose'), chatAns = $('#chatAnswer');
  const setChat = open => {
    if (!chatPanel) return;
    chatPanel.classList.toggle('open', open);
    chatPanel.setAttribute('aria-hidden', String(!open));
  };
  if (chatToggle) chatToggle.addEventListener('click', () => setChat(!chatPanel.classList.contains('open')));
  if (chatClose) chatClose.addEventListener('click', () => setChat(false));
  $$('.open-chat').forEach(b => b.addEventListener('click', () => setChat(true)));
  if (chatPanel) {
    chatPanel.querySelectorAll('[data-ans]').forEach(btn => {
      btn.addEventListener('click', () => { chatAns.textContent = btn.dataset.ans; });
    });
  }

  /* Preview Inquiry Form */
  const contactForm = $('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      if (!contactForm.reportValidity()) return;
      $('#formStatus').textContent = 'Thank you — this Black-Label layout preview is ready for live backend email integration.';
      contactForm.reset();
    });
  }

  /* Bidirectional Reveal + Count-Up Observers (headings stay visible once revealed) */
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
      } else if (e.boundingClientRect.top > innerHeight * 0.5 && !e.target.closest('.head, .head-row')) {
        e.target.classList.remove('in');
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

  const observeAll = () => { $$('.view.active .reveal').forEach(el => io.observe(el)); };

  const cio = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      const to = +e.target.dataset.count;
      const pre = e.target.dataset.prefix || '';
      const suf = e.target.dataset.suffix || '';
      const t0 = performance.now();
      const step = t => {
        const q = Math.min((t - t0) / 1400, 1);
        e.target.textContent = pre + Math.round(to * (1 - Math.pow(1 - q, 3))) + suf;
        if (q < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* Router (preserves WebGL 3D scene seamlessly across views) */
  const nav = $('#nav'), menu = $('#mobileMenu'), burger = $('#burger');
  const setBurger = () => {
    if (burger) burger.innerHTML = menu.classList.contains('open') ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  };
  if (burger) burger.addEventListener('click', () => { menu.classList.toggle('open'); setBurger(); });
  $$('a', menu).forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); setBurger(); }));

  const pageMap = {
    about: 'About Brian Cromley · Global Empire Dream Team',
    business: 'Our Business · XAB Club & Vortex Capital AI',
    'how-it-works': 'How It Works · Educational Roadmap & Wallet Safety',
    stories: 'Success Stories & Media · Brian Cromley',
    join: 'Join My Team · User ID Rockstar',
    support: 'Contact & Support · Brian Cromley',
    legal: 'Legal & Risk Disclosure · Global Empire Dream Team',
    home: 'Global Empire Dream Team · Brian Cromley — The Golden Rockstar'
  };

  let current = '';
  const route = () => {
    const h = location.hash || '#/';
    const page = h.startsWith('#/about') ? 'about'
      : h.startsWith('#/business') ? 'business'
      : h.startsWith('#/how-it-works') ? 'how-it-works'
      : h.startsWith('#/stories') ? 'stories'
      : h.startsWith('#/join') ? 'join'
      : h.startsWith('#/support') ? 'support'
      : h.startsWith('#/legal') ? 'legal'
      : 'home';

    const changed = page !== current;
    if (changed) {
      $$('.view').forEach(v => v.classList.toggle('active', v.dataset.view === page));
      current = XS.view = page;
      document.title = pageMap[page] || pageMap.home;
      $$('.nav-links a[data-page]').forEach(a => a.classList.toggle('active', a.dataset.page === page));
      observeAll();
    }
    if (page === 'home' && h && !h.startsWith('#/')) {
      const targetEl = document.getElementById(h.slice(1));
      if (targetEl) requestAnimationFrame(() => targetEl.scrollIntoView({ behavior: changed ? 'instant' : 'smooth' }));
    } else if (changed) {
      scrollTo({ top: 0, behavior: 'instant' });
    }
    requestAnimationFrame(onScroll);
  };
  addEventListener('hashchange', route);

  /* Custom Cursor (stays hidden until first mousemove) + Magnetic + 3D Tilt */
  if (!reduce && matchMedia('(hover: hover)').matches) {
    const cur = $('#cursor');
    let cx = 0, cy = 0, mx = 0, my = 0, movedOnce = false;
    addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      if (!movedOnce && cur) { movedOnce = true; cx = mx; cy = my; cur.classList.add('ready'); }
    }, { passive: true });
    (function loopCursor() {
      cx += (mx - cx) * 0.2;
      cy += (my - cy) * 0.2;
      if (cur && movedOnce) { cur.style.left = cx + 'px'; cur.style.top = cy + 'px'; }
      requestAnimationFrame(loopCursor);
    })();
    document.addEventListener('mouseover', e => {
      if (cur) cur.classList.toggle('big', !!e.target.closest('a,button,[data-vidx],summary'));
    });

    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.16}px, ${(e.clientY - r.top - r.height / 2) * 0.26}px)`;
      });
      b.addEventListener('mouseleave', () => { b.style.transform = ''; });
    });

    $$('.tilt').forEach(t => {
      t.addEventListener('mousemove', e => {
        const r = t.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        t.style.transform = `perspective(950px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-5px)`;
      });
      t.addEventListener('mouseleave', () => { t.style.transform = ''; });
    });
  } else {
    const cur = $('#cursor');
    if (cur) cur.style.display = 'none';
  }

  /* Scroll-Driven Choreography Engine */
  const prog = $('#progress');
  const journey = $('#journey');
  const cr = $('#legacy');
  const crStage = $('#crStage');
  const crCopy = $('#crCopy');
  const crPre = $('.cr-pre');
  const crBg = $('.cr-bg');
  const dpWd = $('#dpWd'), dpBig = $('#dpBig'), dpName = $('#dpName'), dotBtns = $$('#dayDots button');

  let ticking = false;
  function onScroll() {
    const y = scrollY, vh = innerHeight, max = root.scrollHeight - vh;
    if (prog) prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (nav) nav.classList.toggle('scrolled', y > 40);

    $$('.view.active .reveal:not(.in)').forEach(el => {
      if (el.getBoundingClientRect().top < vh * 0.96) el.classList.add('in');
    });

    if (current !== 'home') {
      root.style.setProperty('--veil', '.72');
      ticking = false;
      return;
    }

    XS.a = clamp(y / vh);
    if (journey && dayHeads.length) {
      const jr = journey.getBoundingClientRect();
      XS.j = clamp((vh * 0.85 - jr.top) / (vh * 0.5)) * clamp((jr.bottom - vh * 0.15) / (vh * 0.5));
      const ref = vh * 0.45;
      let di = 0;
      dayHeads.forEach((h, i) => { if (h.getBoundingClientRect().top < ref) di = i; });
      const top0 = dayHeads[di].getBoundingClientRect().top;
      const next = di < dayHeads.length - 1 ? dayHeads[di + 1].getBoundingClientRect().top : jr.bottom - vh * 0.2;
      XS.day = top0 > ref ? 0 : di + clamp((ref - top0) / Math.max(next - top0, 1));
      XS.end = clamp((y - (max - vh * 1.4)) / (vh * 1.1));

      if (di !== curDay) {
        curDay = di;
        const ch = chapters[di];
        if (dpBig) dpBig.innerHTML = `${ch.num}<small>ERA</small>`;
        if (dpWd) dpWd.textContent = `NOW TRACKING · ${ch.era.toUpperCase()}`;
        if (dpName) dpName.textContent = ch.label;
        dotBtns.forEach((b, i) => b.classList.toggle('on', i === di));
      }
    }

    const veil = Math.max(0, clamp((y - vh * 0.42) / (vh * 0.5)) * 0.7 - XS.j * 0.7);
    root.style.setProperty('--veil', veil.toFixed(3));

    /* Sticky Expanding Circle Portal Reveal (#legacy) */
    if (cr && crStage && crCopy && crPre) {
      const crr = cr.getBoundingClientRect(), ct = cr.offsetHeight - vh;
      if (ct > 0) {
        const p = clamp(-crr.top / ct);
        crStage.style.clipPath = `circle(${14 + p * 102}% at 50% 50%)`;
        if (!reduce && crBg) crBg.style.transform = `scale(${1.22 - p * 0.22}) rotate(${p * 12}deg)`;
        crPre.style.opacity = 1 - clamp(p * 3);
        const c = clamp((p - 0.42) * 3);
        crCopy.style.opacity = c;
        crCopy.style.transform = `translateY(${(1 - c) * 30}px)`;
      }
    }

    ticking = false;
  }

  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  route();
})();
