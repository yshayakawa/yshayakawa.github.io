/* Thesis page: turns each Markdown list item
     NAME (YYYY.MM[, note]) Title. Affiliation (Chief examiner: X)
   into a row with a date column, name, title, affiliation and chips,
   and adds a one-line menu that jumps to each H2 section.
   Edit the Markdown only; this script just changes how it is shown. */
(function () {
  var main = document.getElementById('container');
  if (!main) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var L = ja
    ? { sup: '主査', n: '件', dis: '論文博士', inJa: '日本語' }
    : { sup: 'Chief', n: '', dis: 'dissertation-only', inJa: 'in Japanese' };
  var AFF = /\.\s+(?=(?:Division of|Dept\.|Graduate School|北海道大学|東京大学))/;
  var items = [];

  function build(li) {
    var h = li.innerHTML.trim();
    var m = h.match(/^([\s\S]*?) \(((?:19|20)\d\d)\.(\d\d)([^)]*)\)\s*([\s\S]*)$/);
    if (!m) return;
    var name = m[1], year = m[2], mon = m[3], note = m[4], rest = m[5];
    var title = rest, aff = '', sup = '';
    var k = rest.match(AFF);
    if (k) {
      title = rest.slice(0, k.index);
      aff = rest.slice(k.index + k[0].length);
      var sm = aff.match(/\s*[（(](?:Chief examiner|主査)[:：]\s*([^）)]+)[）)]\s*$/);
      if (sm) { sup = sm[1]; aff = aff.slice(0, sm.index); }
    } else {
      title = rest.replace(/\.\s*$/, '');
    }
    var isJa = /\[in Japanese\]/.test(title);
    title = title.replace(/\s*\[in Japanese\]/, '');
    var hu = /Hokkaido|北海道/.test(aff), ut = /Tokyo|東京/.test(aff);
    var chips = '';
    if (isJa) chips += '<span class="th-chip">' + L.inJa + '</span>';
    if (/dissertation-only|論文博士/.test(note)) chips += '<span class="th-chip">' + L.dis + '</span>';
    if (sup) chips += '<span class="th-chip">' + L.sup + ': ' + sup + '</span>';
    var meta = aff ? '<div class="th-meta">' + aff + '</div>' : '';
    var d = document.createElement('div');
    d.className = 'th-date'; d.innerHTML = '<b>' + year + '</b><small>.' + mon + '</small>';
    var b = document.createElement('div');
    b.className = 'th-body';
    b.innerHTML = '<div class="th-top"><span class="th-name">' + name + '</span>' + chips + '</div>' +
      (title ? '<div class="th-title">' + title + '</div>' : '') + meta;
    li.innerHTML = ''; li.appendChild(d); li.appendChild(b);
    li.className = 'th' + (hu ? ' hu' : ut ? ' ut' : '');
    li.setAttribute('data-year', year);
    items.push(li);
  }

  var uls = main.querySelectorAll('ul');
  Array.prototype.forEach.call(uls, function (ul) {
    if (ul.closest('.thlist')) return;
    var any = false, prev = '';
    Array.prototype.forEach.call(ul.children, function (li) {
      if (li.tagName !== 'LI') return;
      build(li); any = true;
      var y = li.getAttribute('data-year');
      if (y === prev) { var b = li.querySelector('.th-date b'); if (b) b.innerHTML = '&nbsp;'; }
      prev = y;
    });
    if (!any) return;
    ul.classList.add('thlist');
    var n = ul.children.length, h = ul.previousElementSibling;
    while (h && !/^H[23]$/.test(h.tagName)) h = h.previousElementSibling;
    if (h) { var s = document.createElement('span'); s.className = 'thcount'; s.textContent = n + L.n; h.appendChild(s); }
  });

  var h2s = main.querySelectorAll('h2');
  if (h2s.length > 1) {
    var nav = document.createElement('div');
    nav.className = 'thmenu';
    Array.prototype.forEach.call(h2s, function (h, i) {
      h.id = 'th-sec' + (i + 1);
      var a = document.createElement('a');
      a.href = '#' + h.id; a.textContent = h.textContent.trim();
      nav.appendChild(a);
    });
    main.insertBefore(nav, h2s[0]);
  }
})();


/* open all thesis links in a new tab */
(function(){
  document.querySelectorAll('ul.thlist a[href], li.th a[href]').forEach(function(a){
    var h=a.getAttribute('href')||'';
    if(h.charAt(0)==='#')return;
    a.target='_blank';
    a.rel='noopener noreferrer';
  });
})();
