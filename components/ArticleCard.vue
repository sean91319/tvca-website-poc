<script setup lang="ts">
const { app } = useRuntimeConfig()
const assetPath = (path: string) => app.baseURL + path.replace(/^\//, '')
import type { Page } from '~/content/site'
defineProps<{ article: Page }>()
</script>
<template>
  <article class="article-card">
    <SiteLink :to="article.path" class="card-image">
      <img v-if="article.image" :src="assetPath(article.image)" :alt="article.title">
      <div v-else class="image-placeholder" aria-hidden="true"></div>
    </SiteLink>
    <div class="card-content">
      <div class="meta"><time :datetime="article.date">{{ article.date }}</time><span>{{ article.category }}</span><span v-if="article.id==='event-detail'">已結束</span></div>
      <h3><SiteLink :to="article.path">{{ article.title }}</SiteLink></h3>
      <p v-if="article.author">{{ article.author }}</p>
      <p v-if="article.location">{{ article.location }}</p>
      <p>{{ article.summary }}</p>
      <SiteLink class="text-link" :to="article.path">閱讀更多 <span aria-hidden="true">→</span></SiteLink>
    </div>
  </article>
</template>
