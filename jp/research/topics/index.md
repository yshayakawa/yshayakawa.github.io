---
layout: default
title: 研究トピック
permalink: /jp/research/topics/
lang: ja
lang_dir: jp
---

<div class="pgrid pgrid5">
<a class="pcard" href="{{ '/jp/research/topics/bedrock-rivers/' | relative_url }}"><img src="{{ '/assets/img/pict/pict-river.svg' | relative_url }}" alt=""><span><b>岩盤河川</b><small>滝、遷急区間</small></span></a>
<a class="pcard" href="{{ '/jp/research/topics/high-definition-topography/' | relative_url }}"><img src="{{ '/assets/img/pict/pict-terrain.svg' | relative_url }}" alt=""><span><b>高精細</b><small>LIDAR、SfM、UAS</small></span></a>
<a class="pcard" href="{{ '/jp/research/topics/geoarchaeology/' | relative_url }}"><img src="{{ '/assets/img/pict/pict-dig.svg' | relative_url }}" alt=""><span><b>地考古学</b><small>遺跡、古景観</small></span></a>
<a class="pcard" href="{{ '/jp/research/topics/urban-natural-spaces/' | relative_url }}"><img src="{{ '/assets/img/pict/pict-talk.svg' | relative_url }}" alt=""><span><b>都市・自然空間</b><small>登山道、バス、自転車</small></span></a>
<a class="pcard" href="{{ '/jp/research/topics/education-outreach/' | relative_url }}"><img src="{{ '/assets/img/pict/pict-book.svg' | relative_url }}" alt=""><span><b>教育・アウトリーチ</b><small>地形模型、VR</small></span></a>
</div>

<style>
.pgrid.pgrid5{grid-template-columns:repeat(5,1fr);gap:12px}
.pgrid5 .pcard b{display:block}
@media (max-width:760px){.pgrid.pgrid5{grid-template-columns:repeat(2,1fr)}}
@media (max-width:420px){.pgrid.pgrid5{grid-template-columns:1fr}}
</style>

{% include visual-assets.html %}
