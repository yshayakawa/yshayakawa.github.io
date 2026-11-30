/* Lectures / outreach pages: turns Markdown list items into rows (date column + body).
   Edit the Markdown only; this script just changes how it is shown. */
(function () {
  var main = document.getElementById('container');
  if (!main) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var path = location.pathname;
  var isLec = /\/education\/lectures\/?$/.test(path);
  var isOut = /\/education\/outreach\/?$/.test(path);
  if (!isLec && !isOut) return;

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function kids(el, tag) {
    var r = [];
    for (var i = 0; i < el.children.length; i++) if (el.children[i].tagName === tag) r.push(el.children[i]);
    return r;
  }

  /* ---------- lectures ---------- */
  function lectures() {
    var T = ja ? { JE: '日本語・英語', J: '日本語', E: '英語', now: '担当中' }
               : { JE: 'JP / EN', J: 'Japanese', E: 'English', now: 'current' };
    function row(li, cls) {
      var txt = li.textContent.replace(/\s+/g, ' ').trim();
      var m = txt.match(/^(.*?)\s*\((FY\s*[^)]*)\)\s*(?:\((JE|J|E)\))?$/);
      if (!m) return;
      var fy = m[2].replace(/^FY\s*/, '').trim();
      var now = /[–\-]$/.test(fy);
      var d = document.createElement('div');
      d.className = 'vr-date';
      d.innerHTML = '<b' + (fy.length > 9 ? ' class="sm"' : '') + '>' + esc(fy) + '</b><small>FY</small>';
      var b = document.createElement('div');
      b.className = 'vr-body';
      var chips = '';
      if (m[3]) chips += '<span class="vr-chip">' + T[m[3]] + '</span>';
      if (now) chips += '<span class="vr-chip now">' + T.now + '</span>';
      b.innerHTML = '<div class="vr-name">' + esc(m[1]) + chips + '</div>';
      li.innerHTML = '';
      li.appendChild(d); li.appendChild(b);
      li.className = 'vr ' + cls;
    }
    Array.prototype.forEach.call(main.querySelectorAll('h4'), function (h) {
      var t = h.textContent.trim();
      var cls = /^(北海道大学|Hokkaido University)$/.test(t) ? 'hu' : /(東京大学|The University of Tokyo)$/.test(t) ? 'ut' : 'ot';
      var ul = h.nextElementSibling;
      if (!ul || ul.tagName !== 'UL') return;
      h.classList.add('lc-univ', cls);
      ul.classList.add('lc-facs');
      kids(ul, 'LI').forEach(function (fli) {
        var subs = kids(fli, 'UL');
        if (!subs.length) return;
        var sub = subs[0], label = '';
        var ps = kids(fli, 'P');
        if (ps.length) { label = ps[0].textContent.trim(); fli.removeChild(ps[0]); }
        else {
          var n = fli.firstChild;
          while (n && n !== sub) { var nx = n.nextSibling; label += n.textContent; fli.removeChild(n); n = nx; }
          label = label.trim();
        }
        var f = document.createElement('div');
        f.className = 'lc-fac'; f.textContent = label;
        fli.insertBefore(f, sub);
        sub.classList.add('vlist');
        kids(sub, 'LI').forEach(function (li) { row(li, cls); });
      });
    });
  }

  /* ---------- outreach ---------- */
  function outreach() {
    function row(li, kind) {
      var c = li.cloneNode(true);
      Array.prototype.forEach.call(c.querySelectorAll('ul'), function (u) { u.parentNode.removeChild(u); });
      var t = c.textContent;
      var m = t.match(/((?:19|20)\d\d)\/(\d{1,2})(?:\/(\d{1,2}))?/) || t.match(/((?:19|20)\d\d)年(\d{1,2})月/);
      var d = document.createElement('div');
      d.className = 'vr-date';
      if (m) d.innerHTML = '<b>' + m[1] + '</b><small>.' + ('0' + m[2]).slice(-2) + '</small>';
      else d.innerHTML = '<b>&nbsp;</b>';
      var b = document.createElement('div');
      b.className = 'vr-body';
      b.innerHTML = li.innerHTML;
      var u = b.querySelector('ul');
      if (u) u.classList.add('vr-sub');
      li.innerHTML = '';
      li.appendChild(d); li.appendChild(b);
      li.className = 'vr ' + kind;
      return m ? m[1] : '';
    }
    var h2s = main.querySelectorAll('h2');
    Array.prototype.forEach.call(h2s, function (h2, i) {
      h2.id = 'vs-sec' + (i + 1);
      var tx = h2.textContent;
      var kind = /Exhib|展示/i.test(tx) ? 'ex' : /Workshop|Lecture|講座/i.test(tx) ? 'ws' : 'md';
      var total = 0, n = h2.nextElementSibling;
      while (n && n.tagName !== 'H2') {
        if (n.tagName === 'UL') {
          n.classList.add('vlist');
          var prev = '';
          kids(n, 'LI').forEach(function (li) {
            var y = row(li, kind);
            total++;
            if (y && y === prev) { var bb = li.querySelector('.vr-date b'); if (bb) bb.innerHTML = '&nbsp;'; }
            prev = y;
          });
        }
        n = n.nextElementSibling;
      }
      var s = document.createElement('span');
      s.className = 'vcount'; s.textContent = total + (ja ? '件' : '');
      h2.appendChild(s);
    });
    if (h2s.length > 1) {
      var nav = document.createElement('div');
      nav.className = 'vmenu';
      Array.prototype.forEach.call(h2s, function (h) {
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.firstChild.textContent.trim();
        nav.appendChild(a);
      });
      main.insertBefore(nav, h2s[0]);
    }
    Array.prototype.forEach.call(main.querySelectorAll('li.vr a[href]'), function (a) {
      var h = a.getAttribute('href') || '';
      if (h.charAt(0) === '#') return;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
  }

  if (isLec) lectures(); else outreach();
})();
