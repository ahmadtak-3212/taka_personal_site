/* Project write-up layout: a dark opening band with the title, summary and key numbers,
   a contents list pinned beside the text, and each section in its own card.
   Runs only on pages that have the long-form .project-docs block; without it the page is left as it was. */
(function () {
  function build() {
    var docs = document.querySelector('.project-docs'), main = document.getElementById('main');
    if (!docs || !main || document.documentElement.classList.contains('pl')) return;
    var toc = docs.querySelector('.toc');
    var side = document.querySelector('.portfolio-details .col-lg-4');
    var h2 = side && side.querySelector('.portfolio-description h2');
    var leadP = side && side.querySelector('.portfolio-description p');
    var title = (h2 ? h2.textContent : document.title.split(/[|\u2013\u2014-]/)[0]).replace(/\s+/g, ' ').replace(/\s*Project Details$/i, '').trim();
    var infos = side ? [].slice.call(side.querySelectorAll('.portfolio-info li')) : [];
    var slider = document.querySelector('.portfolio-details-slider');

    /* opening band */
    var hero = document.createElement('header'); hero.className = 'pl-hero';
    var inner = document.createElement('div'); inner.className = 'pl-in';
    var text = document.createElement('div'); text.className = 'pl-text';
    var back = document.createElement('a'); back.className = 'pl-back'; back.href = '/'; back.textContent = '\u2190 Back';
    back.addEventListener('click', function (e) {
      var from = document.referrer;
      try { if (from && new URL(from).origin === location.origin && history.length > 1) { e.preventDefault(); history.back(); } } catch (err) {}
    });
    text.appendChild(back);
    var kick = document.createElement('div'); kick.className = 'pl-kick';
    var longInfo = [];
    infos.forEach(function (li) {
      var strong = li.querySelector('strong'), label = strong ? strong.textContent.trim() : '';
      var c = li.cloneNode(true); var s = c.querySelector('strong'); if (s) s.remove();
      var val = c.innerHTML.replace(/^\s*:\s*/, '').trim();
      if (!val) return;
      if (c.textContent.length < 48 && !c.querySelector('a')) { var sp = document.createElement('span'); sp.innerHTML = val; kick.appendChild(sp); }
      else longInfo.push('<b>' + label + ':</b> ' + val);
    });
    if (kick.children.length) text.appendChild(kick);
    var h1 = document.createElement('h1'); h1.textContent = title; text.appendChild(h1);
    if (leadP) { var p = document.createElement('p'); p.className = 'pl-lead'; p.innerHTML = leadP.innerHTML; text.appendChild(p); }
    longInfo.forEach(function (h) { var d = document.createElement('p'); d.className = 'pl-info'; d.innerHTML = h; text.appendChild(d); });
    var stats = [].slice.call(docs.querySelectorAll('.stat')).slice(0, 4);
    if (stats.length) { var sg = document.createElement('div'); sg.className = 'pl-stats'; stats.forEach(function (s) { sg.appendChild(s.cloneNode(true)); }); text.appendChild(sg); }
    inner.appendChild(text);
    if (slider) { var media = document.createElement('div'); media.className = 'pl-media'; media.appendChild(slider); inner.appendChild(media); }
    else inner.classList.add('pl-nomedia');
    hero.appendChild(inner);
    main.insertBefore(hero, main.firstChild);
    var oldTop = document.querySelector('.portfolio-details .row.gy-4'); if (oldTop) oldTop.style.display = 'none';

    /* sections as cards: a new card starts at each heading the contents list can point to */
    var kids = [].slice.call(docs.children).filter(function (k) { return k !== toc; });
    var useIds = !!docs.querySelector(':scope > h3[id]');
    var body = document.createElement('div'); body.className = 'pl-body';
    var cur = null, n = 0, secs = [];
    kids.forEach(function (k) {
      if (k.tagName === 'H3' && (!useIds || k.id)) { cur = document.createElement('section'); cur.className = 'pl-sec'; k.setAttribute('data-n', ('0' + (++n)).slice(-2)); k.classList.add('pl-h'); body.appendChild(cur); secs.push(cur); }
      if (!cur) { cur = document.createElement('section'); cur.className = 'pl-sec pl-intro'; body.appendChild(cur); }
      cur.appendChild(k);
    });
    docs.appendChild(body);
    document.documentElement.classList.add('pl');

    /* contents list: mark the section being read */
    if (toc && 'IntersectionObserver' in window) {
      var links = {}; [].slice.call(toc.querySelectorAll('a[href^="#"]')).forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return; var h = e.target.querySelector('h3[id]'); if (!h || !links[h.id]) return;
          for (var k in links) links[k].classList.remove('pl-on'); links[h.id].classList.add('pl-on');
        });
      }, { rootMargin: '-15% 0px -70% 0px' });
      secs.forEach(function (s) { io.observe(s); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
