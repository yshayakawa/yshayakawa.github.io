/* Adds a per-university class to each university block on the lectures page. */
(function () {
  if (!/\/education\/lectures\/?$/.test(location.pathname)) return;
  var map = [
    [/^(北海道教育大学|Hokkaido University of Education)/, 'u-hue'],
    [/^(北海道大学|Hokkaido University)/, 'u-hu'],
    [/^(京都大学|Kyoto University)/, 'u-kyo'],
    [/^(東京大学|The University of Tokyo)/, 'u-ut'],
    [/^(立教大学|Rikkyo University)/, 'u-rik'],
    [/^(共立女子大学|Kyoritsu Women)/, 'u-kyr'],
    [/^(慶應義塾大学|Keio University)/, 'u-keio'],
    [/^(川村学園女子大学|Kawamura Gakuen)/, 'u-kaw']
  ];
  Array.prototype.forEach.call(document.querySelectorAll('h4.lc-univ'), function (h) {
    var t = h.textContent.trim(), c = '';
    for (var i = 0; i < map.length; i++) if (map[i][0].test(t)) { c = map[i][1]; break; }
    if (!c) return;
    h.classList.add(c);
    var ul = h.nextElementSibling;
    if (!ul) return;
    Array.prototype.forEach.call(ul.querySelectorAll('li.vr'), function (li) { li.classList.add(c); });
  });
})();
