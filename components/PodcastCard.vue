<script setup lang="ts">
const { app } = useRuntimeConfig()
const assetPath = (path: string) => app.baseURL + path.replace(/^\//, '')
import { episode } from '~/content/site'
</script>
<template>
  <article class="article-card podcast-card">
    <div class="card-image"><img v-if="episode.image" :src="assetPath(episode.image)" :alt="episode.title"></div>
    <div class="card-content"><p class="meta">創創燒</p><h3>{{ episode.title }}</h3><p>{{ episode.summary }}</p><SiteLink :to="episode.href" class="text-link">前往收聽平台 ↗</SiteLink></div>
  </article>
</template>
