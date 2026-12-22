import common from './data/common.json'
import type reference from './data/career.json'
type Direction = Pick<typeof reference,'photos'|'posts'> & {
 articles: {name:string;slug:string;lead?:string;title:string}[]
 series: {name:string; index?:{slug:string}|null;parts:{title:string;slug:string}[]}[]
}
import {picture} from '../layouts/finalPhotos'
import {site} from '../../data/site'
import {typograf} from '../../utils/typograf'
import {getCollection} from 'astro:content'
import {getBlogHref,getBlogSlug} from '../../utils/blog'
const asset=import.meta.glob<string>('../../assets/layouts/card-*',{eager:true,query:'?url',import:'default'})
export const t=typograf
export const shared={...common,terms:[
 ['Сессия',site.session.durationShort+' · '+site.session.priceRub+' / '+site.session.priceEur],
 ['Формат','Онлайн или очно в Москве'],
 ['Знакомство',site.intro.minutes+' минут бесплатно']
]}
export const account=site
export const contact=[['Записаться на сессию',site.telegramSession],['Сначала созвониться',site.telegramFreeCall]]
export const profile=[['Обо мне','/about/'],['Опыт в бизнесе','/business/'],['Образование','/credentials/']]
export const topicLinks=site.channels[0]
export async function plates(x: Direction){
 const letters=await Promise.all(x.posts.map(async p=>({...p,originalThumb:p.originalThumb.startsWith('/')?p.originalThumb:await picture(p.originalThumb)})))
 const plurals=new Intl.PluralRules('ru')
 const count=(n:number)=>{
   const form=plurals.select(n)
   return n+' '+(form==='one'?'статья':form==='few'?'статьи':'статей')
 }
 const photos=Object.fromEntries(await Promise.all(Object.entries(x.photos).map(async([key,v])=>[key,{src:v.name.startsWith('/')?v.name:await picture(v.name),alt:v.alt,'data-role':key}])))
 const pub=await getCollection('blog',({data})=>!data.draft&&data.lang==='ru')
 const posts=new Map(pub.map(p=>[getBlogSlug(p),p]))
 const href=(slug:string)=>posts.has(slug)?getBlogHref(posts.get(slug)!):undefined
 const cards=x.articles.map(a=>({...a,href:href(a.slug),cover:asset['../../assets/layouts/'+a.name]}))
 const cycles=x.series.map((c,i)=>{
    const items=c.parts.filter(part=>posts.has(part.slug)).map(item=>({...item,href:href(item.slug)}))
    return {name:c.name,id:'cycle-'+(i+1),count:count(items.length),href:c.index?href(c.index.slug):undefined,items}
 }).filter(c=>c.items.length>0)
 if(cards.some(c=>c.href&&!c.cover))throw Error('Проверить привязку обложек')
 return {photos,cards:cards.filter(c=>c.href),cycles,letters}
}
