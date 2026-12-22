<script setup lang="ts">
const { app } = useRuntimeConfig()
const assetPath = (path: string) => app.baseURL + path.replace(/^\//, '')
import { headerNavGroups } from '~/content/site'
const route = useRoute()
const mobile = ref(false)
const openGroup = ref('')
watch(() => route.fullPath, () => { mobile.value = false; openGroup.value = '' })
</script>
<template>
  <header class="site-header" @keydown.esc="openGroup=''; mobile=false">
    <div class="shell header-row">
      <SiteLink to="/" class="logo" aria-label="TVCA 創投公會首頁"><img :src="assetPath('/images/old-site-logo.jpg')" alt="中華民國創業投資商業同業公會"></SiteLink>
      <button class="menu-toggle" :aria-expanded="mobile" @click="mobile=!mobile">{{ mobile ? '關閉選單 ×' : '選單 ☰' }}</button>
      <nav :class="['primary-nav', { 'mobile-open': mobile }]" aria-label="主要導覽">
        <div v-for="group in headerNavGroups" :key="group.name" class="nav-group">
          <button v-if="group.pages.length > 1" :aria-expanded="openGroup===group.name" @click="openGroup=openGroup===group.name?'':group.name">{{ group.name }} <span aria-hidden="true">⌄</span></button>
          <SiteLink v-else :to="group.pages[0].path">{{ group.name }}</SiteLink>
          <div v-if="group.pages.length > 1 && openGroup===group.name" class="dropdown">
            <SiteLink v-for="page in group.pages" :key="page.id" :to="page.path">{{ page.title }} <span v-if="page.kind==='external'" aria-hidden="true">↗</span></SiteLink>
          </div>
        </div>
      </nav>
    </div>
  </header>
</template>
