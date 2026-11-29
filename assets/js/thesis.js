/* Thesis page: turns each Markdown list item
     NAME (YYYY.MM[, note]) Title. Affiliation (Chief examiner: X)
   into a row with a date column, name, title, affiliation and chips.
   Edit the Markdown only; this script just changes how it is shown. */
(function () {
  var main = document.getElementById('container');
  if (!main) return;
  var ja = (document.documentElement.lang || '').indexOf('ja') === 0;
  var L = ja
    ? { hu: '北海道大学', ut: '東京大学', sup: '主査', filter: '絞り込み（名前・題目・年）', n: '件', dis: '論文博士', inJa: '日本語', unit: '' }
    : { hu: 'Hokkaido Univ.', ut: 'Univ. of Tokyo', sup: 'Chief', filter: 'Filter by name, title or year', n: '', dis: 'dissertation-only', inJa: 'in Japanese', unit: '' };
  var AFF = /\.? ?(?=(?:Division of|Dept\.|Graduate School|北海道大学|東京大学))/g;
  var items = [];

  function build(li) {
    var h = li.innerHTML.trim();
    var m = h.match(/^([\s\S]*?) \(((?:19|20)\d\d)\.(\d\d)([^)]*)\)\s*([\s\S]*)$/);
    if (!m) return;
    var name = m[1], year = m[2], mon = m[3], note = m[4], rest = m[5];
    var title = rest, aff = '', sup = '';
    var ks = [], r, re = new RegExp(AFF.source, 'g');
    while ((r = re.exec(rest)) !== null) { if (r[0] !== '') ks.push(r); if (r.index === re.lastIndex) re.lastIndex++; }
    if (ks.length) {
      var k = ks[ks.length - 1];
      title = rest.slice(0, k.index).replace(/\.\s*$/, '');
      aff = rest.slice(k.index).replace(/^\.?\s*/, '');
      var sm = aff.match(/\s*[（(](?:Chief examiner|主査)[:：]\s*([^）)]+)[）)]\s*$/);
      if (sm) { sup = sm[1]; aff = aff.slice(0, sm.index); }
    }
    var isJa = /\[in Japanese\]/.test(title);
    title = title.replace(/\s*\[in Japanese\]/, '');
    var hu = /Hokkaido|北海道/.test(aff), ut = /Tokyo|東京/.test(aff);
    var chips = '';
    if (isJa) chips += '<span class="th-chip ja">' + L.inJa + '</span>';
    if (/dissertation-only|論文博士/.test(note)) chips += '<span class="th-chip doc">' + L.dis + '</span>';
    if (sup) chips += '<span class="th-chip sup">' + L.sup + ': ' + sup + '</span>';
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

  if (!items.length) return;
  var box = document.createElement('div');
  box.className = 'thfilter';
  box.innerHTML = '<input type="search" placeholder="' + L.filter + '" aria-label="' + L.filter + '"><small></small>';
  var first = main.querySelector('h2');
  main.insertBefore(box, first);
  var inp = box.querySelector('input'), cnt = box.querySelector('small');
  inp.addEventListener('input', function () {
    var q = inp.value.trim().toLowerCase(), shown = 0;
    items.forEach(function (li) {
      var ok = !q || li.textContent.toLowerCase().indexOf(q) >= 0;
      li.classList.toggle('hide', !ok); if (ok) shown++;
    });
    cnt.textContent = q ? shown + ' / ' + items.length : '';
  });
})();
