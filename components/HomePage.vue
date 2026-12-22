<script setup lang="ts">
const { app } = useRuntimeConfig()
const assetPath = (path: string) => app.baseURL + path.replace(/^\//, '')
import { findPage, externals } from '~/content/site'
</script>
<template>
  <div>
    <section class="hero shell"><div class="hero-text"><h1>中華民國創業投資<br>商業同業公會</h1><p>Taiwan Venture Capital Association</p><SiteLink class="button-link" to="/about">認識創投公會 →</SiteLink></div><img :src="assetPath('/images/source/68a48a7b526e45.jpg')" alt="2026 亞洲創投高峰會活動紀錄"></section>
    <section class="shell about-home"><div><p class="eyebrow">ABOUT TVCA</p><h2>公會簡介</h2></div><div><p>中華民國創業投資商業同業公會成立已逾30年，深耕臺灣創新創業與創投生態系。公會長期扮演政府與產業之間的橋梁，推動政策建言、法規改革及新創與創投的合作。</p><SiteLink class="text-link" to="/about">了解公會 →</SiteLink></div></section>
    <div class="shell home-info">
      <section v-for="item in [{title:'最新消息',path:'/news',id:'news-detail'},{title:'活動訊息',path:'/events',id:'event-detail'}]" :key="item.id"><div class="section-heading"><h2>{{ item.title }}</h2><SiteLink :to="item.path">查看全部 →</SiteLink></div><ArticleCard :article="findPage(item.id)" /></section>
    </div>
    <section class="shell home-programs"><div class="section-heading"><h2>政府計畫</h2><SiteLink to="/programs">查看計畫 →</SiteLink></div><div class="program-grid"><SiteLink v-for="item in externals.filter(x=>x.group==='政府計畫')" :key="item.id" :to="item.path">{{ item.title }} ↗</SiteLink></div></section>
    <div class="shell home-info"><section><div class="section-heading"><h2>創投專欄</h2><SiteLink to="/columns">查看全部 →</SiteLink></div><ArticleCard :article="findPage('column-detail')" /></section><section><div class="section-heading"><h2>Podcast</h2><SiteLink to="/podcast">查看全部 →</SiteLink></div><PodcastCard /></section></div>
    <section class="shell member-entry"><h2>成為會員</h2><div><SiteLink class="button-link" to="/membership">會員權益 →</SiteLink><SiteLink class="button-link secondary" to="/membership/vc">加入創投會員</SiteLink><SiteLink class="button-link secondary" to="/membership/sponsor">加入贊助會員</SiteLink></div></section>
  </div>
</template>
