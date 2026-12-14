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

<style>
.iconlist { list-style: none; padding-left: 0; }
.iconlist li { margin: .55em 0; }
.iconlist img.ico { width: 22px; height: 22px; vertical-align: middle; margin-right: .5em; border-radius: 4px; }
.iconlist img.ico.round { border-radius: 50%; }
</style>

- <img class="ico" src="https://www.google.com/s2/favicons?domain=note.com&amp;sz=64" alt="" onerror="this.style.display='none'"> note: [https://note.com/yshayakawa](https://note.com/yshayakawa){:target="_blank" rel="noopener"}
- <img class="ico" src="https://www.google.com/s2/favicons?domain=envgeo.ees.hokudai.ac.jp&amp;sz=64" alt="" onerror="this.style.display='none'"> lab blog: [https://envgeo.ees.hokudai.ac.jp/posts/](https://envgeo.ees.hokudai.ac.jp/posts/){:target="_blank" rel="noopener"}
- <img class="ico" src="https://www.google.com/s2/favicons?domain=hdtopography.blogspot.com&amp;sz=64" alt="" onerror="this.style.display='none'"> project blog: [hdtopography.blogspot.com](http://hdtopography.blogspot.com/){:target="_blank" rel="noopener"}
- <img class="ico round" src="https://unavatar.io/x/hykwaaaa" alt="" onerror="this.style.display='none'"> x/twitter: [hykwaaaa](https://x.com/hykwaaaa){:target="_blank" rel="noopener"}
{: .iconlist}

## contact

060-0810 札幌市北区北10条西5丁目 北海道大学 地球環境科学研究院  [地図を見る &raquo;]({{ '/jp/about/contact/' | relative_url }})<br>
N10W5 Kita-ku, Sapporo, Hokkaido 060-0810, Japan  
[map and contact form &raquo;]({{ '/en/about/contact/' | relative_url }})
