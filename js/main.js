/* =========================================================
   Julio Blanco · Senior Portfolio — main.js
   - EN/ES language toggle (remembered with localStorage)
   - Mobile menu, active nav link, header shadow
   - Scroll reveal, animated counters, back-to-top ball
   Plain JavaScript, no libraries.

   HOW TRANSLATIONS WORK
   The English text lives in index.html (so the page works even
   without JavaScript). On load, this script reads the English text
   from every element that has data-i18n="key" and stores it in the
   "en" dictionary. The Spanish text is in the "es" dictionary below.
   To change a text: edit English in index.html, Spanish here.
   ========================================================= */
(function () {
  'use strict';

  // Turn on JS-only styles (menu, scroll animations). If this file fails
  // to load, the class is never added and all content stays visible.
  document.documentElement.classList.add('js');

  var STORAGE_KEY = 'jb-lang';

  var dict = {
    en: {
      // Texts that are not inside a data-i18n element
      'meta.title': 'Julio Blanco · Senior Portfolio',
      'meta.description': 'Portfolio of Julio Blanco, a bilingual Business Administration student with a Minor in Marketing at Sterling College (Class of 2027).',
      'ui.menuOpen': 'Open menu',
      'ui.menuClose': 'Close menu'
      // Everything else is read from index.html automatically.
    },
    es: {
      'meta.title': 'Julio Blanco · Portafolio Senior',
      'meta.description': 'Portafolio de Julio Blanco, estudiante bilingüe de Business Administration con Minor en Marketing en Sterling College (Generación 2027).',

      // Interface
      'ui.skip': 'Saltar al contenido',
      'ui.navLabel': 'Navegación principal',
      'ui.langLabel': 'Idioma',
      'ui.menuOpen': 'Abrir menú',
      'ui.menuClose': 'Cerrar menú',
      'ui.statsLabel': 'Datos destacados',
      'ui.toTop': 'Volver arriba',

      // Navigation
      'nav.home': 'Inicio',
      'nav.story': 'Mi historia',
      'nav.resume': 'CV',
      'nav.projects': 'Proyectos',
      'nav.leadership': 'Liderazgo',
      'nav.brand': 'Marca personal',
      'nav.contact': 'Contacto',

      // Hero
      'hero.label': 'Portafolio Senior · Sterling College',
      'hero.subtitle': 'Estudiante de Business Administration · Minor en Marketing · Generación 2027',
      'hero.intro': 'Soy un estudiante de negocios y marketing bilingüe, de Chile. Salí de casa a los 18 años, aprendí a vivir y trabajar en otra cultura, y me gusta ayudar a las personas.',
      'hero.btnResume': 'Ver mi CV',
      'hero.btnContact': 'Contáctame',
      'hero.chips': '<li>Moderno</li><li>Organizado</li><li>Entretenido</li>',
      'hero.photoAlt': 'Julio Blanco, retrato profesional',
      'img.centerBack': 'Julio Blanco jugando como defensa central en Sterling College',
      'img.prayer': 'Julio Blanco orando con sus compañeros antes de un partido',
      'img.lineup': 'Julio Blanco con sus compañeros en la formación de Sterling College antes de un partido',
      'img.ball': 'Julio Blanco con un balón de fútbol y el uniforme de Sterling College',
      'img.family': 'Julio Blanco con su familia y amigos en el aeropuerto de Santiago, Chile',
      'img.showcaseCoaches': 'Julio Blanco hablando con coaches universitarios en la cancha durante el showcase de New Vision Sports',
      'img.showcaseTalk': 'Julio Blanco compartiendo su historia como estudiante internacional en un evento de New Vision Sports',
      'img.showcaseField': 'Julio Blanco en la cancha durante los partidos del showcase',
      'img.sideline': 'Julio Blanco sonriendo al borde de la cancha junto al equipo de Sterling College',

      // Stats
      'stats.families': 'familias internacionales acompañadas',
      'stats.seasons': 'temporadas de fútbol universitario',
      'stats.languages': 'idiomas',
      'stats.gpa': 'GPA en Sterling College',

      // My Story
      'story.intro': 'Soy de Santiago, Chile. En 2023 me fui a la zona de Chicago para estudiar en College of DuPage, y en 2024 me cambié a Sterling College, en Kansas, donde estudio Business Administration y juego fútbol como defensa central. Mi primer año lejos de casa fue el más difícil de mi vida, pero me enseñó a madurar, adaptarme y no rendirme nunca.',
      'story.verseTitle': 'Mi versículo',
      'story.verseQuote': '“No nos cansemos de hacer el bien, porque a su debido tiempo cosecharemos si no nos damos por vencidos.”',
      'story.verseRef': '— Gálatas 6:9 (NVI)',
      'story.verseText': 'Este versículo me recuerda que los momentos difíciles no son permanentes y que el esfuerzo da frutos en el momento correcto.',
      'story.valuesTitle': 'Mis valores',
      'values.familyTitle': 'Familia',
      'values.familyText': 'La familia es primero. Lucho por mis metas por mí y por mi familia.',
      'values.respectTitle': 'Respeto',
      'values.respectText': 'Sin respeto, las personas no pueden vivir ni trabajar juntas.',
      'values.humilityTitle': 'Humildad',
      'values.humilityText': 'Mi papá me enseñó a poner la humildad ante todo.',
      'values.faithTitle': 'Fe',
      'values.faithText': 'Dios me ha dado fuerza en mis momentos más difíciles.',
      'values.funTitle': 'Diversión',
      'values.funText': 'Reír y disfrutar cada día es lo que mantiene a una persona de pie.',
      'story.missionLabel': 'Mi misión',
      'story.mission': '“Siempre poner a la familia primero; la felicidad y la humildad por sobre todo, y dejar que todo lo demás caiga en su lugar.”',
      'story.tattooCaption': 'La frase de mi tatuaje. Me recuerda el dolor de mi primer año fuera de casa y cómo lo superé.',
      'story.leadTitle': 'Cómo lidero',
      'story.leadText': 'Para mí, liderar significa primero ser un ejemplo y después guiar a otros en la dirección correcta. Quiero ser un líder en quien la gente pueda confiar y con quien se sienta cómoda, dentro y fuera del trabajo. Un líder que sirve se equivoca, aprende de sus errores y ayuda a otros a crecer.',
      'story.callingTitle': 'Mi llamado',
      'story.callingText': 'Creo que mi llamado es ayudar a las personas, como ayudar a atletas internacionales a tener la oportunidad de estudiar y jugar el deporte que aman en Estados Unidos.',
      'story.essaysBtn': 'Lee mis ensayos completos (PDF, en inglés)',

      // Résumé
      'cv.marketingLabel': 'CV Marketing',
      'cv.businessLabel': 'CV Negocios',
      'cv.dlEn': 'Descargar en inglés',
      'cv.dlEs': 'Descargar en español',
      'cv.experience': 'Experiencia',
      'cv.job1Title': 'Placement Coordinator y Marketing Digital',
      'cv.job1Meta': 'Sep. 2025 – Actualidad · Panamá, EE.UU. y remoto',
      'cv.job1List': '<li>Gestiono procesos de placement, elegibilidad deportiva, admisión y visa para más de 75 familias internacionales.</li>' +
                     '<li>Coordino reuniones en inglés entre familias y coaches de instituciones NCAA, NAIA y NJCAA.</li>' +
                     '<li>Integré el comité organizador de un showcase internacional de fútbol en República Dominicana.</li>',
      'cv.job2Title': 'Práctica en Marketing',
      'cv.job2Meta': 'Desde enero 2027 · Chile',
      'cv.job2Text': 'Práctica de marketing en una empresa chilena de suplementos naturales.',
      'cv.job3Title': 'Ventas y Atención al Cliente',
      'cv.job3Meta': 'Sep. – Dic. 2021 · Complejo deportivo UC, Santiago',
      'cv.job3Text': 'Atendí a más de 50 clientes por turno en eventos de alta afluencia: ventas, pedidos y control de inventario.',
      'cv.education': 'Formación',
      'cv.edu1Title': 'Bachelor of Business Administration, Minor en Marketing',
      'cv.edu1Org': 'Sterling College, Kansas, EE.UU.',
      'cv.edu1Meta': 'Graduación: mayo 2027 · GPA 3.7/4.0',
      'cv.edu2Title': 'Primer año en Administración de Empresas',
      'cv.edu2Org': 'College of DuPage, Illinois, EE.UU.',
      'cv.edu3Title': 'Enseñanza Básica y Media',
      'cv.honors': 'Honores y certificaciones',
      'cv.honor1': 'Ingresé en College of DuPage y sigo siendo miembro al mantener un GPA sobre 3.5.',
      'cv.honor2': 'Hootsuite Academy (primavera 2024). Desarrollé y lancé un producto digital en redes sociales.',
      'cv.skills': 'Competencias',
      'cv.skillsList': '<li>Marketing digital</li><li>Desarrollo de negocios</li><li>Ventas</li><li>Gestión de clientes</li><li>Investigación de mercado</li><li>Coordinación de proyectos</li><li>CRM y Notion</li><li>Comunicación bilingüe</li>',
      'cv.languages': 'Idiomas',
      'cv.languagesList': '<li><strong>Español</strong> — Nativo</li><li><strong>Inglés</strong> — Avanzado profesional</li>',

      // Projects
      'p1.label': 'BU499 Business Policy · noviembre 2026',
      'p1.tags': '<li>Estrategia</li><li>PESTEL</li><li>FODA y SFAS</li>',
      'p1.text': 'Una auditoría estratégica completa de On, la marca suiza de ropa deportiva premium conocida por sus zapatillas CloudTec. Analicé su situación actual, gobierno corporativo, entorno externo e interno, y sus principales factores estratégicos. Concluí que su estrategia premium funciona en márgenes, pero el crecimiento de ventas se está desacelerando, sobre todo en América. Recomendé enfocarse en el negocio principal a precio completo y tratar los nuevos deportes, como el fútbol y el golf, como apuestas paso a paso.',
      'p2.label': 'BU499 Business Policy · noviembre 2026',
      'p2.tags': '<li>Fusiones</li><li>VRIO</li><li>Sinergias</li>',
      'p2.text': 'Una propuesta de fusión para conectar lo que los atletas usan con cómo entrenan. Identifiqué tres sinergias: distribución global a través de las tiendas Nike, clases dirigidas por atletas Nike y una sola app de entrenamiento que combine los datos de Nike y Peloton. Recomendé aprobar la fusión con dos condiciones: mantener a Peloton como una unidad propia y enfocarse en la app y las membresías.',
      'p3.label': 'Proyecto de IA y carrera · octubre 2026',
      'p3.tags': '<li>Análisis de competencia</li><li>Redes sociales</li><li>IA</li>',
      'p3.text': 'Un sitio web de análisis de competencia para el equipo de marketing de Fisiobiss, una empresa chilena de suplementos naturales. Construido con ayuda de IA, muestra en un solo lugar cómo ocho competidores hacen marketing en redes sociales, usando solo datos públicos para que cualquier persona del equipo pueda actualizarlo. Me enseñó que la IA es una herramienta y no un atajo: igual tuve que darle dirección y revisar su trabajo.',
      'btn.downloadPdf': 'Descargar PDF',
      'btn.viewProject': 'Ver proyecto',
      'btn.viewLetter': 'Ver carta',

      // Leadership
      'lead.l1Title': 'Capitán del equipo de fútbol del colegio',
      'lead.l1Text': 'Fui capitán del equipo de fútbol de mi colegio. Me equivoqué, pero aprendí que un líder tiene que aprender de sus errores y levantarse.',
      'lead.l2Title': 'Student-athlete universitario ⚽',
      'lead.l2Place': '· College of DuPage y Sterling College',
      'lead.l2Text': 'Cuatro temporadas universitarias como defensa central titular, combinando entrenamientos, partidos y viajes con una carga académica completa.',
      'lead.l3Title': 'Showcase internacional de fútbol',
      'lead.l3Place': '· República Dominicana',
      'lead.l3Text': 'Integré el comité organizador con New Vision Sports. En el evento fui el traductor entre los coaches que hablaban inglés y los atletas y el staff dominicano, organicé los partidos y compartí mi historia como estudiante internacional.',
      'lead.l4Text': 'Acompaño a familias internacionales en procesos de placement, elegibilidad, admisión y visa, y dirijo reuniones en inglés con coaches de NCAA, NAIA y NJCAA.',
      'lead.l5Title': 'Ayudando a nuevos estudiantes internacionales',
      'lead.l5Text': 'Les doy tours por Sterling y consejos a los freshmen internacionales para que se sientan en casa en un pueblo pequeño.',
      'lead.l6Title': 'Voluntario',
      'lead.l6Text': 'Participé en más de 10 jornadas de trabajo comunitario.',

      // Brand
      'brand.headline': 'Moderno. <span>Organizado.</span> Entretenido.',
      'brand.text': 'Soy un estudiante de negocios bilingüe, de Chile, que salió de casa a los 18 años, aprendió a vivir y trabajar en otra cultura y al que le gusta ayudar a las personas. Mi meta profesional es ser Digital Marketing Analyst en la industria de bienes de consumo, especialmente en salud y bienestar. Después de graduarme en mayo de 2027, planeo volver a Chile, seguir trabajando, independizarme y pasar más tiempo con mi familia.',
      'brand.bringTitle': 'Lo que aporto',
      'brand.b1Title': 'Bilingüe',
      'brand.b1Text': 'Puedo dirigir reuniones en inglés y español y conectar a personas de distintos países.',
      'brand.b2Title': 'Experiencia internacional',
      'brand.b2Text': 'He trabajado con más de 75 familias internacionales y coaches de tres organizaciones universitarias.',
      'brand.b3Title': 'Madurez e independencia',
      'brand.b3Text': 'Vivo solo desde los 18 años y aprendí a organizar mi tiempo y resolver problemas por mi cuenta.',
      'brand.lettersTitle': 'Cartas de recomendación',

      // Contact
      'contact.title': 'Conectemos',
      'contact.text': 'Estoy abierto a oportunidades en marketing y negocios en Chile y Estados Unidos.',
      'contact.email': 'Correo',
      'contact.phone': 'Teléfono / WhatsApp',
      'contact.location': 'Ubicación',
      'contact.locationText': 'Sterling, Kansas, EE.UU. · Santiago, Chile',

      // Footer
      'footer.text': '© 2026 Julio Blanco · Portafolio Senior, BU499 Business Policy, Sterling College'
    }
  };

  var root = document.documentElement;
  var currentLang = 'en';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function t(key) {
    var d = dict[currentLang] || dict.en;
    return Object.prototype.hasOwnProperty.call(d, key) ? d[key] : dict.en[key];
  }

  /* ---------- Language ---------- */
  function parseAttrSpec(spec) {
    // "aria-label:ui.navLabel; alt:hero.photoAlt" -> [["aria-label","ui.navLabel"], ...]
    return spec.split(';').map(function (s) { return s.trim().split(':'); })
      .filter(function (p) { return p.length === 2 && p[0] && p[1]; });
  }

  function captureEnglish() {
    $all('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!(key in dict.en)) dict.en[key] = el.innerHTML.trim();
    });
    $all('[data-i18n-attr]').forEach(function (el) {
      parseAttrSpec(el.getAttribute('data-i18n-attr')).forEach(function (p) {
        if (!(p[1] in dict.en)) dict.en[p[1]] = el.getAttribute(p[0]);
      });
    });
  }

  function applyLanguage(lang) {
    if (!dict[lang]) lang = 'en';
    currentLang = lang;
    root.setAttribute('lang', lang);

    $all('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'));
      if (typeof val === 'string') el.innerHTML = val;
    });
    $all('[data-i18n-attr]').forEach(function (el) {
      parseAttrSpec(el.getAttribute('data-i18n-attr')).forEach(function (p) {
        var val = t(p[1]);
        if (typeof val === 'string') el.setAttribute(p[0], val);
      });
    });

    document.title = t('meta.title');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));

    $all('.lang-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });

    orderCvButtons(lang);
    updateMenuLabel();
  }

  // In each CV group, show the current language first (as the main red button)
  function orderCvButtons(lang) {
    $all('.cv-buttons').forEach(function (wrap) {
      var first = wrap.querySelector('[data-cv="' + lang + '"]');
      var other = wrap.querySelector('[data-cv]:not([data-cv="' + lang + '"])');
      if (!first || !other) return;
      wrap.insertBefore(first, wrap.firstChild);
      first.classList.add('btn-primary'); first.classList.remove('btn-outline');
      other.classList.add('btn-outline'); other.classList.remove('btn-primary');
    });
  }

  function saveLang(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage blocked: ignore */ }
  }
  function loadLang() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  /* ---------- Mobile menu ---------- */
  var nav = document.getElementById('main-nav');
  var menuBtn = document.querySelector('.menu-toggle');

  function isMenuOpen() { return menuBtn && menuBtn.getAttribute('aria-expanded') === 'true'; }
  function updateMenuLabel() {
    if (menuBtn) menuBtn.setAttribute('aria-label', t(isMenuOpen() ? 'ui.menuClose' : 'ui.menuOpen'));
  }
  function setMenu(open) {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
    updateMenuLabel();
  }

  /* ---------- Counters ---------- */
  function formatNumber(value, decimals) {
    return decimals ? value.toFixed(decimals) : String(Math.round(value));
  }
  function runCounter(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;
    var duration = 1600;
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatNumber(target * eased, decimals) + suffix;
      if (p < 1) window.requestAnimationFrame(step);
      else el.textContent = formatNumber(target, decimals) + suffix;
    }
    el.textContent = formatNumber(0, decimals) + suffix;
    window.requestAnimationFrame(step);
  }

  /* ---------- Init ---------- */
  function init() {
    captureEnglish();

    var saved = loadLang();
    applyLanguage(saved === 'es' ? 'es' : 'en');

    $all('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang');
        applyLanguage(lang);
        saveLang(lang);
      });
    });

    // Menu
    if (menuBtn) {
      menuBtn.addEventListener('click', function () { setMenu(!isMenuOpen()); });
    }
    $all('.nav-list a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && isMenuOpen()) {
        setMenu(false);
        menuBtn.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (isMenuOpen() && !nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1000 && isMenuOpen()) setMenu(false);
    });

    // Header shadow + back-to-top visibility
    var header = document.querySelector('.site-header');
    var toTop = document.querySelector('.to-top');
    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (header) header.classList.toggle('is-scrolled', y > 10);
      if (toTop) toTop.classList.toggle('is-visible', y > 600);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var hasIO = 'IntersectionObserver' in window;

    // Scroll reveal (with a small stagger for items in the same group)
    var reveals = $all('.reveal');
    reveals.forEach(function (el) {
      var siblings = Array.prototype.filter.call(el.parentNode.children, function (c) {
        return c.classList.contains('reveal');
      });
      var i = siblings.indexOf(el);
      if (i > 0) el.style.setProperty('--delay', Math.min(i, 5) * 0.08 + 's');
    });
    if (!hasIO || reduceMotion) {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var revealObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      reveals.forEach(function (el) { revealObs.observe(el); });
    }

    // Counters (final values are already in the HTML; animate only if motion is OK)
    var counters = $all('[data-count]');
    if (hasIO && !reduceMotion) {
      var countObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            countObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { countObs.observe(el); });
    }

    // Highlight the nav link of the section on screen
    if (hasIO) {
      var links = {};
      $all('.nav-list a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
      var sectionObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          Object.keys(links).forEach(function (id) {
            var active = id === entry.target.id;
            links[id].classList.toggle('is-active', active);
            if (active) links[id].setAttribute('aria-current', 'true');
            else links[id].removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      Object.keys(links).forEach(function (id) {
        var sec = document.getElementById(id);
        if (sec) sectionObs.observe(sec);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
