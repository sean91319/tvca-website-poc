import pageData from './pages.json'
import externalData from './external.json'
import episode from './episode.json'

export interface Page {
  id: string
  title: string
  path: string
  group: string
  kind: string
  html?: string
  date?: string
  category?: string
  author?: string
  summary?: string
  image?: string
  location?: string
  detailId?: string
}
export const pages: Page[] = pageData
export const externals: Page[] = externalData
export { episode }
export const groups = ['首頁','公會介紹','創投資訊','政府計畫','最新消息','活動訊息','創投專欄','Podcast','成為會員','聯絡我們']
export const findPage = (id: string) => pages.find(page => page.id === id)!
export const groupPages = (group: string) => pages.filter(page => page.group === group && page.kind !== 'detail')
export const navGroups = groups.slice(1).map(group => ({ name: group, pages: groupPages(group) }))
