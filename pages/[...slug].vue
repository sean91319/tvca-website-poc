<script setup lang="ts">
import { pages } from '~/content/site'
const route = useRoute()
const page = computed(() => pages.find(item => item.path === (route.path.replace(/\/$/,'') || '/')))
if (!page.value) throw createError({statusCode:404,statusMessage:'找不到頁面'})
useHead(() => ({title: page.value?.id==='home'?'中華民國創業投資商業同業公會':page.value?.title+'｜TVCA 創投公會'}))
</script>
<template>
  <div v-if="page">
    <SiteHeader/>
    <main id="main"><HomePage v-if="page.id==='home'"/><ContentPage v-else :key="page.id" :page="page"/></main>
    <SiteFooter/>
  </div>
</template>
