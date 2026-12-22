<script setup lang="ts">
const { app } = useRuntimeConfig()
const assetPath = (path: string) => app.baseURL + path.replace(/^\//, '')
import { navGroups } from '~/content/site'
</script>
<template>
  <footer class="site-footer">
    <div class="shell">
      <div class="footer-top">
        <div><img :src="assetPath('/images/old-site-logo.jpg')" alt="TVCA 創投公會" class="footer-logo"><p>105 台北市松山區民生東路四段133號10樓C室</p><p><a href="tel:+886225450075">(02) 2545-0075</a>　<a href="mailto:public@tvca.org.tw">public@tvca.org.tw</a></p></div>
        <div class="footer-nav"><div v-for="group in navGroups" :key="group.name"><strong>{{ group.name }}</strong><SiteLink v-for="page in group.pages" :key="page.id" :to="page.path">{{ page.title }}</SiteLink></div></div>
      </div>
      <p class="copyright">© 中華民國創業投資商業同業公會</p>
    </div>
  </footer>
</template>
