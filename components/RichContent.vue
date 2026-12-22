<script setup lang="ts">
const props = defineProps<{ html: string, pageId: string }>()
const { app } = useRuntimeConfig()
const router = useRouter()
const container = ref<HTMLElement>()
const query = ref('')
const count = ref<number>()
const body = computed(() => props.html.replace(/(href|src)="(\/[^"]*)"/g, (_, attr, path) => attr + '="' + app.baseURL + path.slice(1) + '"'))
function navigate(event: MouseEvent) {
  const target = (event.target as HTMLElement).closest('a')
  const href = target?.getAttribute('href')
  if (!href?.startsWith('/') || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  router.push('/' + href.slice(app.baseURL.length))
}
function filter() {
  const rows = Array.from(container.value?.querySelectorAll('tr') || []).filter(row => !row.querySelector('th'))
  let visible = 0
  for (const row of rows) {
    const matches = row.textContent?.toLowerCase().includes(query.value.trim().toLowerCase()) ?? false
    ;(row as HTMLElement).hidden = !matches
    if (matches) visible++
  }
  count.value = visible
}
watch(() => props.pageId, () => { query.value=''; count.value=undefined })
watch([body,query], () => nextTick(() => { if(props.pageId==='members') filter() }))
onMounted(() => { if(props.pageId==='members') filter() })
</script>
<template>
  <div v-if="pageId==='members'" class="filter-row"><label for="member-search">搜尋會員名稱</label><input id="member-search" v-model="query" type="search" placeholder="輸入公司名稱"><span v-if="count!==undefined">{{ count }} 筆</span></div>
  <p v-if="pageId==='members' && count===0">沒有符合的會員。</p>
  <div ref="container" :class="['rich-content', 'rich-'+pageId]" v-html="body" @click="navigate"></div>
</template>
