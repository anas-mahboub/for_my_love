/* ============================================================
   كل صفحة هنا بترجع HTML جاهز، والكلام كله جاي من data.js
   ============================================================ */

var AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
function arNum(n) {
  return String(n).split('').map(function (d) { return AR_DIGITS[+d] || d; }).join('');
}

var PAGES = {

  /* ---------- البداية ---------- */
  home: function () {
    var h = SITE.home;
    var cards = [
      { href: 'story.html', num: '01', title: SITE.story.title, text: 'شهرين. بس فيهم حاجات لسه فاكرها.' },
      { href: 'reasons.html', num: '02', title: SITE.reasons.title, text: 'عشرة حاجات لاحظتها فيكي.' },
      { href: 'letter.html', num: '03', title: SITE.letter.title, text: 'حاجة كنت عايز أقولها ومش عارف.' },
      { href: 'gifts.html', num: '04', title: SITE.gifts.title, text: 'حاجات صغيرة، افتحيها واحدة واحدة.' },
      { href: 'surprise.html', num: '05', title: 'المفاجأة', text: 'في الآخر خالص. متضغطيهاش.' }
    ];
    return '' +
      '<section class="hero">' +
        '<div class="wrap">' +
          '<span class="eyebrow reveal">' + h.eyebrow + '</span>' +
          '<h1 class="hero-name reveal" style="--d:70ms">' + SITE.her + '</h1>' +
          '<p class="hero-line reveal" style="--d:150ms">' + h.line + '</p>' +
          '<p class="hero-sub reveal" style="--d:220ms">' + h.sub + '</p>' +
          '<button class="heart-btn reveal" type="button" aria-expanded="false" aria-controls="hero-hidden" aria-label="' + h.hint + '" style="--d:300ms">♥</button>' +
          '<p class="heart-hint">' + h.hint + '</p>' +
          '<div class="hero-hidden" id="hero-hidden">' + h.hidden + '</div>' +
          '<div class="reveal" style="margin-top:34px"><a class="btn" href="story.html">' + h.cta + ' ←</a></div>' +
        '</div>' +
      '</section>' +
      '<section class="wrap"><div class="cards">' +
        cards.map(function (c, i) {
          return '<a class="card reveal" href="' + c.href + '" style="--d:' + (i * 80) + 'ms">' +
            '<span class="card-num">' + c.num + '</span>' +
            '<span class="card-title">' + c.title + '</span>' +
            '<span class="card-text">' + c.text + '</span>' +
            '<span class="card-arrow">←</span>' +
          '</a>';
        }).join('') +
      '</div></section>';
  },

  /* ---------- حكايتنا ---------- */
  story: function () {
    var s = SITE.story;
    return '' +
      '<section class="wrap page-head">' +
        '<h1 class="page-title reveal">' + s.title + '</h1>' +
        '<p class="page-intro reveal" style="--d:90ms">' + s.intro + '</p>' +
      '</section>' +
      '<section class="wrap"><div class="timeline">' +
        s.moments.map(function (m, i) {
          return '<article class="moment reveal" style="--d:' + (i * 70) + 'ms">' +
            '<span class="moment-dot" aria-hidden="true"></span>' +
            '<div class="moment-card">' +
              '<span class="moment-date">' + m.date + '</span>' +
              '<h2 class="moment-title">' + m.title + '</h2>' +
              '<p class="moment-text">' + m.text + '</p>' +
            '</div>' +
          '</article>';
        }).join('') +
      '</div>' +
      '<div style="text-align:center;padding-bottom:80px"><a class="btn" href="reasons.html">يلا للأسباب ←</a></div>' +
      '</section>';
  },

  /* ---------- أسباب ---------- */
  reasons: function () {
    var r = SITE.reasons;
    return '' +
      '<section class="wrap page-head">' +
        '<h1 class="page-title reveal">' + r.title + '</h1>' +
        '<p class="page-intro reveal" style="--d:90ms">' + r.intro + '</p>' +
      '</section>' +
      '<section class="wrap">' +
        '<div class="flips">' +
          r.items.map(function (it, i) {
            return '<button class="flip reveal" type="button" aria-pressed="false" aria-label="سبب ' + (i + 1) + ': ' + it.label + '" style="--d:' + (i * 45) + 'ms">' +
              '<span class="flip-inner">' +
                '<span class="flip-face flip-front">' +
                  '<span class="flip-num">' + (i + 1) + '</span>' +
                  '<span class="flip-label">' + it.label + '</span>' +
                '</span>' +
                '<span class="flip-face flip-back"><span class="flip-text">' + it.text + '</span></span>' +
              '</span>' +
            '</button>';
          }).join('') +
        '</div>' +
        '<p class="counter" aria-live="polite">' + r.counter.replace('{n}', '0') + '</p>' +
        '<div class="secret" data-text="1">' + r.done + '</div>' +
        '<div style="text-align:center;padding-bottom:80px"><a class="btn" href="letter.html">في رسالة ليكي ←</a></div>' +
      '</section>';
  },

  /* ---------- الرسالة ---------- */
  letter: function () {
    var l = SITE.letter;
    return '' +
      '<section class="wrap page-head">' +
        '<h1 class="page-title reveal">' + l.title + '</h1>' +
      '</section>' +
      '<section class="wrap letter-wrap">' +
        '<div class="open-envelope">' +
          '<button class="envelope" type="button" aria-label="' + l.openLabel + '">' +
            '<span class="seal-mini" aria-hidden="true">' + l.seal + '</span>' +
          '</button>' +
          '<span class="btn btn-ghost">' + l.openLabel + '</span>' +
        '</div>' +
        '<article class="paper">' +
          '<h2 class="paper-title">' + l.title + '</h2>' +
          l.paragraphs.map(function (p) { return '<p class="letter-p">' + p + '</p>'; }).join('') +
          '<div class="letter-sign">' +
            '<span class="sign">— ' + l.signature + '</span>' +
            '<span class="seal" aria-hidden="true">' + l.seal + '</span>' +
          '</div>' +
        '</article>' +
        '<div style="padding-top:34px"><a class="btn" href="surprise.html">فاضل حاجة واحدة ←</a></div>' +
      '</section>';
  },

  /* ---------- المفاجأة ---------- */
  surprise: function () {
    var s = SITE.surprise;
    return '' +
      '<section class="wrap surprise">' +
        '<div class="surprise-inner">' +
          '<h1 class="page-title reveal">' + s.title + '</h1>' +
          '<p class="page-intro reveal" style="--d:90ms">' + s.sub + '</p>' +
          '<button class="big-btn" type="button">' + s.button + '</button>' +
          '<div class="reveal-box">' +
            s.lines.map(function (l) { return '<p class="reveal-line">' + l + '</p>'; }).join('') +
            '<p class="after-line">' + s.after + '</p>' +
            '<button class="btn again-btn" type="button">' + s.again + ' ♥</button>' +
            ' <a class="btn btn-ghost" href="index.html">' + s.back + '</a>' +
          '</div>' +
        '</div>' +
      '</section>';
  },

  /* ---------- هدايا ---------- */
  gifts: function () {
    var g = SITE.gifts;
    return '' +
      '<section class="wrap page-head">' +
        '<h1 class="page-title reveal">' + g.title + '</h1>' +
        '<p class="page-intro reveal" style="--d:90ms">' + g.intro + '</p>' +
      '</section>' +
      '<section class="wrap">' +
        '<div class="gifts">' +
          g.items.map(function (it, i) {
            return '<button class="gift reveal" type="button" aria-pressed="false" aria-label="هدية: ' + it.label + '" style="--d:' + (i * 60) + 'ms">' +
              '<span class="gift-box" aria-hidden="true">' +
                '<span class="gift-lid"></span>' +
                '<span class="gift-ribbon"></span>' +
              '</span>' +
              '<span class="gift-tag">' + it.label + '</span>' +
              '<span class="gift-card"><span class="gift-text">' + it.text + '</span></span>' +
            '</button>';
          }).join('') +
        '</div>' +
        '<p class="counter" aria-live="polite">' + g.counter.replace('{n}', '0') + '</p>' +
        '<div class="secret" data-text="1">' + g.done + '</div>' +
        '<div style="text-align:center;padding-bottom:70px"><a class="btn" href="surprise.html">فاضل حاجة واحدة ←</a></div>' +
      '</section>';
  },
};
