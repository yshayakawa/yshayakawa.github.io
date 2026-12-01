/* about page: turns the Markdown lists inside the collapsible sections (details.abx) into rows (date column + body).
   Edit the Markdown only; this script just changes how it is shown. */
(function () {
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var NOW = ja ? '現在' : 'present';
  var MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
  var COL = [
    [/北海道大学|Hokkaido University/, 'u-hu'],
    [/東京大学|Univ(?:ersity|\.) (?:of )?Tokyo/, 'u-ut'],
    [/慶應|Keio/, 'u-keio'],
    [/立教|Rikkyo/, 'u-rik'],
    [/共立|Kyoritsu/, 'u-kyr'],
    [/川村|Kawamura/, 'u-kaw'],
    [/カンタベリー|Canterbury/, 'u-can'],
    [/京都大学|Kyoto University/, 'u-kyo']
  ];
  function kids(el, tag) {
    var r = [];
    for (var i = 0; i < el.children.length; i++) if (el.children[i].tagName === tag) r.push(el.children[i]);
    return r;
  }
  function ownHTML(li) {
    var c = li.cloneNode(true);
    Array.prototype.forEach.call(c.querySelectorAll('ul'), function (u) { u.parentNode.removeChild(u); });
    var h = c.innerHTML.replace(/^\s+|\s+$/g, '');
    var m = h.match(/^<p>([\s\S]*)<\/p>$/);
    return m ? m[1].replace(/^\s+|\s+$/g, '') : h;
  }
  function lead(h) {
    var m = h.match(/^((?:[0-9年月\/\-–,，.]+\s+)*[0-9年月\/\-–,，.]+)\s+([\s\S]+)$/);
    return m ? { date: m[1], rest: m[2] } : null;
  }
  function trail(h) {
    var m = h.match(/^([\s\S]*?)\s*[（(]\s*([0-9]{4}[0-9\s\-–—]*|[A-Za-z]{3,9}\.?\s+[0-9]{4})\s*[）)]\s*$/);
    return m ? { rest: m[1], per: m[2].replace(/\s+/g, ' ').replace(/^\s|\s$/g, '') } : null;
  }
  function perCol(per) {
    var m = per.match(/([0-9]{4})(?:\s*[-–—]\s*([0-9]{4})?)?/);
    if (!m) return '<b>&nbsp;</b>';
    var small = /[-–—]/.test(per) ? '– ' + (m[2] || NOW) : '';
    return '<b>' + m[1] + '</b>' + (small ? '<small>' + small + '</small>' : '');
  }
  function colorOf(h) {
    var t = h.replace(/<[^>]*>/g, '');
    for (var i = 0; i < COL.length; i++) if (COL[i][0].test(t)) return COL[i][1];
    return '';
  }
  function build(li, dateHtml, bodyHtml, cls, sub) {
    var d = document.createElement('div');
    d.className = 'vr-date'; d.innerHTML = dateHtml;
    var b = document.createElement('div');
    b.className = 'vr-body'; b.innerHTML = bodyHtml;
    if (sub) b.appendChild(sub);
    li.innerHTML = '';
    li.appendChild(d); li.appendChild(b);
    li.className = 'vr ' + (cls || '') + (sub ? ' hs' : '');
  }

  function exp(root) {
    kids(root, 'UL').forEach(function (ul) {
      ul.classList.add('vlist', 'exp');
      kids(ul, 'LI').forEach(function (li) {
        var h = ownHTML(li), L = lead(h), date = '<span>&nbsp;</span>', body = h, now = false;
        if (L) {
          now = /[-–]\s*$/.test(L.date.replace(/[,，]\s*$/, ''));
          date = L.date.split(/[,，]\s*/).filter(function (s) { return s; }).map(function (s) { return '<span>' + s + '</span>'; }).join('');
          body = L.rest;
        }
        var name = body, place = '', i;
        if ((i = body.indexOf(' @ ')) > 0) { name = body.slice(0, i); place = body.slice(i + 3); }
        else if ((i = body.lastIndexOf('・')) > 0 && body.length - i <= 16 && body.indexOf('<') < 0) { name = body.slice(i + 1); place = body.slice(0, i); }
        var chip = now ? '<span class="vr-chip now">' + NOW + '</span>' : '';
        build(li, date, '<div class="vr-name">' + name + chip + '</div>' + (place ? '<div class="vr-place">' + place + '</div>' : ''), colorOf(body), null);
      });
    });
  }

  function role(li) {
    var h = ownHTML(li), T = trail(h), chip = '';
    if (T) {
      h = T.rest;
      var open = /[-–—]\s*$/.test(T.per);
      var t = T.per.replace(/\s*[-–—]\s*/, '–');
      if (open) t = t.replace(/–$/, '– ' + NOW);
      chip = '<span class="vr-chip' + (open ? ' now' : '') + '">' + t + '</span>';
    }
    li.innerHTML = h + chip;
  }

  function svc(root) {
    kids(root, 'UL').forEach(function (ul) {
      ul.classList.add('vlist', 'svc');
      kids(ul, 'LI').forEach(function (li) {
        var sub = kids(li, 'UL')[0] || null;
        var h = ownHTML(li), date = '<b>&nbsp;</b>', body = h, L = lead(h);
        if (L) { date = perCol(L.date); body = L.rest; }
        else { var T = trail(h); if (T) { date = perCol(T.per); body = T.rest; } }
        if (sub) { sub.className = 'vr-roles'; kids(sub, 'LI').forEach(role); }
        build(li, date, '<div class="vr-name">' + body + '</div>', colorOf(body), sub);
      });
    });
  }

  function awd(root) {
    kids(root, 'UL').forEach(function (ul) {
      ul.classList.add('vlist');
      kids(ul, 'LI').forEach(function (li) {
        var h = ownHTML(li), y = '', mm = '', body = h, L = lead(h), m;
        if (L && (m = L.date.match(/([0-9]{4})\.([0-9]{1,2})/))) { y = m[1]; mm = ('0' + m[2]).slice(-2); body = L.rest; }
        else {
          var T = trail(h);
          if (T && (m = T.per.match(/([A-Za-z]{3})[a-z]*\.?\s+([0-9]{4})/))) { y = m[2]; mm = ('0' + (MON[m[1]] || 0)).slice(-2); body = T.rest; }
        }
        build(li, y ? '<b>' + y + '</b><small>.' + mm + '</small>' : '<b>&nbsp;</b>', '<div class="vr-name">' + body + '</div>', 'ex', null);
      });
    });
  }

  var boxes = document.querySelectorAll('details.abx');
  Array.prototype.forEach.call(boxes, function (d) {
    var k = d.getAttribute('data-kind');
    if (k === 'exp') exp(d); else if (k === 'svc') svc(d); else if (k === 'awd') awd(d);
  });

  /* open the section named in the URL hash (also used by the old per-page URLs, which redirect here) */
  function openHash() {
    var id = (location.hash || '').replace(/^#/, '');
    if (!id) return;
    var d = document.getElementById(id);
    if (d && d.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); }
  }
  openHash();
  window.addEventListener('hashchange', openHash);
})();
