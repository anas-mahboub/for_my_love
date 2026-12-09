/* ============================================================
   حركة الموقع: القلوب الطايرة، الظهور بالتمرير، كروت الأسباب،
   فتح الرسالة، والمفاجأة.
   ============================================================ */

var MK = (function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

  function ar(n) {
    return String(n).split('').map(function (d) { return AR_DIGITS[+d] || d; }).join('');
  }

  /* ---------- قلوب تطير من نقطة ---------- */
  function burst(x, y, count) {
    if (reduce) return;
    var chars = ['♥', '❤', '♡', '✦'];
    for (var i = 0; i < count; i++) {
      var s = document.createElement('span');
      s.textContent = chars[i % chars.length];
      s.setAttribute('aria-hidden', 'true');
      s.style.cssText = 'position:fixed;left:' + x + 'px;top:' + y + 'px;z-index:60;pointer-events:none;' +
        'color:' + (i % 3 ? '#ff8fa3' : '#f3c77e') + ';font-size:' + (12 + Math.random() * 16) + 'px;';
      document.body.appendChild(s);
      var dx = (Math.random() - 0.5) * 260;
      var dy = -80 - Math.random() * 220;
      var rot = (Math.random() - 0.5) * 220;
      var anim = s.animate([
        { transform: 'translate(0,0) scale(.6) rotate(0deg)', opacity: 1 },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(1) rotate(' + rot + 'deg)', opacity: 0 }
      ], { duration: 900 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.3,1)' });
      anim.onfinish = (function (el) { return function () { el.remove(); }; })(s);
    }
  }

  function burstFrom(el, count) {
    var r = el.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, count || 18);
  }

  /* ---------- خلفية القلوب ---------- */
  function initSparkles(root) {
    var c = root.querySelector('.sparkles');
    if (!c || !c.getContext) return;
    var ctx = c.getContext('2d');
    var parts = [];
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var raf = null;

    function size() {
      var r = c.getBoundingClientRect();
      w = r.width || window.innerWidth;
      h = r.height || window.innerHeight;
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.max(18, Math.min(60, Math.round(w * h / 26000)));
      parts = [];
      for (var i = 0; i < n; i++) parts.push(newPart(true));
    }

    function newPart(anywhere) {
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + 20,
        r: 1 + Math.random() * 2.4,
        vy: 0.15 + Math.random() * 0.55,
        vx: (Math.random() - 0.5) * 0.25,
        a: 0.12 + Math.random() * 0.45,
        ph: Math.random() * Math.PI * 2,
        heart: Math.random() > 0.78
      };
    }

    function heartPath(x, y, s) {
      ctx.beginPath();
      ctx.moveTo(x, y + s * 0.3);
      ctx.bezierCurveTo(x, y, x - s, y - s * 0.4, x - s, y - s * 0.9);
      ctx.bezierCurveTo(x - s, y - s * 1.6, x, y - s * 1.5, x, y - s * 0.9);
      ctx.bezierCurveTo(x, y - s * 1.5, x + s, y - s * 1.6, x + s, y - s * 0.9);
      ctx.bezierCurveTo(x + s, y - s * 0.4, x, y, x, y + s * 0.3);
      ctx.closePath();
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.y -= p.vy; p.x += p.vx;
        var tw = 0.55 + 0.45 * Math.sin(t / 900 + p.ph);
        if (p.y < -30) { parts[i] = newPart(false); continue; }
        ctx.globalAlpha = p.a * tw;
        ctx.fillStyle = p.heart ? '#ff8fa3' : '#f3c77e';
        if (p.heart) {
          heartPath(p.x, p.y, p.r * 2.6);
          ctx.fill();
        } else {
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    }

    size();
    window.addEventListener('resize', size);
    if (reduce) { ctx.globalAlpha = 0.35; draw(0); cancelAnimationFrame(raf); }
    else { raf = requestAnimationFrame(draw); }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { cancelAnimationFrame(raf); }
      else if (!reduce) { raf = requestAnimationFrame(draw); }
    });
  }

  /* ---------- ظهور العناصر بالتمرير ---------- */
  function initReveal(root) {
    var items = root.querySelectorAll('.reveal');
    if (!items.length) return;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
    setTimeout(function () {
      items.forEach(function (el) {
        if (el.classList.contains('in')) return;
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.1 && r.bottom > -80) el.classList.add('in');
      });
    }, 1200);
  }

  /* ---------- الصفحة الأولى ---------- */
  function initHome(root) {
    var btn = root.querySelector('.heart-btn');
    var box = root.querySelector('.hero-hidden');
    if (!btn || !box) return;
    btn.addEventListener('click', function () {
      box.classList.add('show');
      btn.setAttribute('aria-expanded', 'true');
      burstFrom(btn, 26);
    });
  }

  /* ---------- كروت الأسباب ---------- */
  function initFlips(root) {
    var flips = Array.prototype.slice.call(root.querySelectorAll('.flip'));
    if (!flips.length) return;
    var counter = root.querySelector('.counter');
    var secret = root.querySelector('.secret');
    var template = (window.SITE && SITE.reasons && SITE.reasons.counter) || 'فتحتي {n}';
    var doneText = (window.SITE && SITE.reasons && SITE.reasons.done) || 'خلصتي!';

    function update() {
      var n = flips.filter(function (f) { return f.getAttribute('aria-pressed') === 'true'; }).length;
      if (counter) counter.textContent = template.replace('{n}', String(n));
      if (n === flips.length && secret) {
        secret.classList.add('show');
        if (secret.dataset.text) secret.textContent = doneText;
        if (!secret.dataset.fired) { secret.dataset.fired = '1'; burstFrom(secret, 30); }
      }
    }

    flips.forEach(function (f) {
      f.addEventListener('click', function () {
        var on = f.getAttribute('aria-pressed') === 'true';
        f.setAttribute('aria-pressed', on ? 'false' : 'true');
        if (!on && !reduce) {
          var r = f.getBoundingClientRect();
          burst(r.left + r.width / 2, r.top + r.height / 2, 6);
        }
        update();
      });
    });
    update();
    var q0 = new URLSearchParams(location.search);
    if (q0.has('flip')) flips.forEach(function (f) { f.click(); });

  }

  /* ---------- الرسالة ---------- */
  function initLetter(root) {
    var env = root.querySelector('.envelope');
    var paper = root.querySelector('.paper');
    if (!env || !paper) return;
    if (new URLSearchParams(location.search).has('open')) { setTimeout(function(){ env.click(); }, 60); }
    env.addEventListener('click', function () {
      var wrap = env.closest('.open-envelope');
      if (wrap) wrap.style.display = 'none';
      paper.classList.add('show');
      var ps = paper.querySelectorAll('.letter-p');
      ps.forEach(function (p, i) {
        p.style.opacity = '0';
        p.style.transform = 'translateY(10px)';
        p.style.transition = 'opacity .7s ease, transform .7s ease';
        p.style.transitionDelay = (reduce ? 0 : 90 * i) + 'ms';
        requestAnimationFrame(function () { p.style.opacity = '1'; p.style.transform = 'none'; });
      });
      paper.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  }


  /* ---------- الهدايا ---------- */
  function initGifts(root) {
    var gifts = Array.prototype.slice.call(root.querySelectorAll('.gift'));
    if (!gifts.length) return;
    var counter = root.querySelector('.counter');
    var secret = root.querySelector('.secret');
    var template = (window.SITE && SITE.gifts && SITE.gifts.counter) || 'فتحتي {n}';
    var doneText = (window.SITE && SITE.gifts && SITE.gifts.done) || '';

    function update() {
      var n = gifts.filter(function (g) { return g.getAttribute('aria-pressed') === 'true'; }).length;
      if (counter) counter.textContent = template.replace('{n}', String(n));
      if (n === gifts.length && secret) {
        if (doneText) secret.textContent = doneText;
        secret.classList.add('show');
        if (!secret.dataset.fired) { secret.dataset.fired = '1'; burstFrom(secret, 26); }
      }
    }

    gifts.forEach(function (g) {
      g.addEventListener('click', function () {
        var on = g.getAttribute('aria-pressed') === 'true';
        g.setAttribute('aria-pressed', on ? 'false' : 'true');
        if (!on && !reduce) burstFrom(g, 9);
        update();
      });
    });
    update();
    var q1 = new URLSearchParams(location.search);
    if (q1.has('gifts')) gifts.forEach(function (g) { g.click(); });
  }

  /* ---------- المفاجأة ---------- */
  function initSurprise(root) {
    var btn = root.querySelector('.big-btn');
    var box = root.querySelector('.reveal-box');
    if (!btn || !box) return;
    var again = root.querySelector('.again-btn');

    function confetti(n) {
      if (reduce) return;
      var chars = ['♥', '❤', '✦', '✧', '♡'];
      for (var i = 0; i < n; i++) {
        var s = document.createElement('i');
        s.textContent = chars[i % chars.length];
        s.style.left = Math.random() * 100 + 'vw';
        s.style.color = i % 3 ? '#ff8fa3' : '#f3c77e';
        s.style.fontSize = (14 + Math.random() * 22) + 'px';
        s.style.animationDuration = (2.6 + Math.random() * 2.4) + 's';
        s.style.animationDelay = (Math.random() * 1.2) + 's';
        document.body.appendChild(s);
        s.addEventListener('animationend', function () { this.remove(); });
      }
    }

    btn.addEventListener('click', function () {
      btn.style.display = 'none';
      box.classList.add('show');
      confetti(46);
      var lines = box.querySelectorAll('.reveal-line');
      lines.forEach(function (l, i) {
        setTimeout(function () { l.classList.add('in'); }, 180 + i * 520);
      });
      box.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    });

    if (again) again.addEventListener('click', function () { confetti(40); burstFrom(again, 16); });
    if (new URLSearchParams(location.search).has('boom')) { setTimeout(function () { btn.click(); }, 60); }
  }

  /* ---------- أدوات مساعدة للتصوير والاختبار ---------- */
  function initMeasure() {
    var q = new URLSearchParams(location.search);
    if (q.has('measure')) {
      window.requestAnimationFrame(function () {
        document.title = String(Math.ceil(document.documentElement.scrollHeight));
      });
    }
    if (q.has('y')) {
      window.scrollTo(0, parseInt(q.get('y'), 10) || 0);
    }
  }

  /* ---------- تركيب محتوى الصفحة من data.js ---------- */
  function initRender(root) {
    var page = (document.body && document.body.dataset.page) || 'home';
    var app = root.querySelector('#app');
    if (app && window.PAGES && PAGES[page]) app.innerHTML = PAGES[page]();
    var name = root.querySelector('.brand-name');
    if (name && window.SITE) name.textContent = SITE.her;
  }

  /* ---------- التشغيل ---------- */
  function initSite(root) {
    root = root || document;
    initRender(root);
    initSparkles(root);
    initReveal(root);
    initHome(root);
    initFlips(root);
    initGifts(root);
    initLetter(root);
    initSurprise(root);
    initMeasure();
  }

  return { initSite: initSite, initSparkles: initSparkles, initReveal: initReveal, initHome: initHome, initFlips: initFlips, initGifts: initGifts, initLetter: initLetter, initSurprise: initSurprise, burst: burst, ar: ar };
})();

if (!window.__SITE_MANUAL__) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { MK.initSite(document); });
  } else {
    MK.initSite(document);
  }
}
