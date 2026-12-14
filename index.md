---
layout: default
title: home
permalink: /
---

<div class="banner" style="margin:0 0 1.2em">
  <img id="banner-img" src="{{ '/assets/legacy/rotate/180805_matterhorn_1900x460.jpg' | relative_url }}" alt="" style="width:100%;height:auto;display:block">
</div>
<script>
(function () {
  var imgs = [
    "{{ '/assets/legacy/rotate/180805_matterhorn_1900x460.jpg' | relative_url }}",
    "{{ '/assets/legacy/rotate/100207_meander_oi_950x230.jpg' | relative_url }}",
    "{{ '/assets/legacy/rotate/111128_aneyoshi_950x230.jpg' | relative_url }}",
    "{{ '/assets/legacy/rotate/08032627_niagara_950x230.jpg' | relative_url }}"
  ];
  var el = document.getElementById('banner-img'), i = 0;
  el.onerror = function () { i = (i + 1) % imgs.length; el.src = imgs[i]; };
  setInterval(function () { i = (i + 1) % imgs.length; el.src = imgs[i]; }, 6000);
})();
</script>

## research interests

Geomorphology, Geoarchaeology and Geospatial Information Analysis &ndash; various fields of study in physical geography, geosciences and geospatial information science (GIS) are of my research interest.

[more &raquo;]({{ '/en/research/' | relative_url }})

<span class="ja">地形学、地考古学、空間情報解析を中心に、自然地理学や地球科学、空間情報科学に関するさまざまな研究を行っています。</span>

[もっと見る &raquo;]({{ '/jp/research/' | relative_url }})

## updates

- note: [https://note.com/yshayakawa](https://note.com/yshayakawa){:target="_blank" rel="noopener"}
- lab blog: [https://envgeo.ees.hokudai.ac.jp/posts/](https://envgeo.ees.hokudai.ac.jp/posts/){:target="_blank" rel="noopener"}
- project blog: [hdtopography.blogspot.com](http://hdtopography.blogspot.com/){:target="_blank" rel="noopener"}
- x/twitter: [hykwaaaa](https://x.com/hykwaaaa){:target="_blank" rel="noopener"}

## contact

060-0810 札幌市北区北10条西5丁目 北海道大学 地球環境科学研究院  [地図を見る &raquo;]({{ '/jp/about/contact/' | relative_url }})<br>
N10W5 Kita-ku, Sapporo, Hokkaido 060-0810, Japan  
[map and contact form &raquo;]({{ '/en/about/contact/' | relative_url }})
