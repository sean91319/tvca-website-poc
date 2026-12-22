<script setup lang="ts">
const { app } = useRuntimeConfig()
const assetPath = (path: string) => app.baseURL + path.replace(/^\//, '')
import { externals, findPage, groupPages, type Page } from '~/content/site'
const props = defineProps<{page:Page}>()
const siblings = computed(() => groupPages(props.page.group))
const statusFilter = ref('all')
const article = computed(() => props.page.detailId ? findPage(props.page.detailId) : undefined)
</script>
<template>
  <div class="shell internal-page">
    <nav class="breadcrumbs" aria-label="麵包屑"><SiteLink to="/">首頁</SiteLink><span> / </span><template v-if="page.kind==='detail'"><SiteLink :to="siblings[0].path">{{ page.group }}</SiteLink><span> / </span></template><template v-else-if="siblings.length>1"><span>{{ page.group }}</span><span> / </span></template><span aria-current="page">{{ page.title }}</span></nav>
    <div class="page-heading"><h1>{{ page.title }}</h1><p v-if="page.date" class="meta"><time :datetime="page.date">{{ page.date }}</time>　{{ page.category }} <span v-if="page.author">　文／{{ page.author }}</span></p></div>
    <div :class="['page-layout', {'with-local-nav':siblings.length>1}]">
      <nav v-if="siblings.length>1" class="local-nav" :aria-label="page.group"><h2>{{ page.group }}</h2><SiteLink v-for="item in siblings" :key="item.id" :to="item.path" :class="{selected:item.path===page.path}" :aria-current="item.path===page.path?'page':undefined">{{ item.title }} <span>›</span></SiteLink></nav>
      <div class="page-body">
        <template v-if="page.kind==='list'">
          <div v-if="page.id==='events'" class="filter-row"><label for="event-status">活動狀態</label><select id="event-status" v-model="statusFilter"><option value="all">全部</option><option value="past">已結束</option><option value="upcoming">即將舉行</option></select></div>
          <PodcastCard v-if="page.id==='podcast'"/>
          <ArticleCard v-else-if="article && statusFilter!=='upcoming'" :article="article"/>
          <p v-else class="empty-state">目前沒有符合條件的活動。</p>
        </template>
        <template v-else>
          <img v-if="page.id==='event-detail' && page.image" class="event-hero" :src="assetPath(page.image)" :alt="page.title">
          <RichContent v-if="page.html" :html="page.html" :page-id="page.id"/>
          <div v-if="page.id==='programs'" class="related"><h2>其他政府計畫</h2><SiteLink v-for="item in externals.filter(x=>x.group==='政府計畫' && x.id!=='angel-site')" :key="item.id" :to="item.path">{{ item.title }} ↗</SiteLink></div>
          <div v-if="page.id==='membership'" class="related"><h2>申請入會</h2><SiteLink to="/membership/vc">加入創投會員 →</SiteLink><SiteLink to="/membership/sponsor">加入贊助會員 →</SiteLink></div>
          <div v-if="page.id==='about'" class="related"><h2>相關資訊</h2><SiteLink to="/programs">政府計畫 →</SiteLink><SiteLink to="/membership">會員權益 →</SiteLink></div>
          <SiteLink v-if="page.kind==='detail'" :to="siblings[0].path" class="button-link secondary return-link">← 返回{{page.group}}</SiteLink>
        </template>
      </div>
    </div>
  </div>
</template>
