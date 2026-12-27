import fs from 'node:fs/promises'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import sharp from 'sharp'
import {parse} from 'parse5'

// Only the selected, public layouts. Cropping stays in CSS and the original src remains the fallback.
const landings = new Set('meaning burnout career leadership divorce immigration relationships men soprovozhdenie'.split(' '))
const pages = new Set(['','contact','groups','groups/seredina-puti','about','therapy'])
const card = { widths:[256,400,720], sizes:'(max-width:759px) 31vw, 340px' }
const thumb = { widths:[176], sizes:'88px' }
const half = { widths:[480,800,1020], sizes:'(max-width:759px) 90vw, 510px' }
const hero = { widths:[640,960,1440], sizes:'100vw', priority:true }
const line = { widths:[180,360,540], sizes:'(max-width:700px) 32vw, 185px' }
function layout(img, attrs) {
 const has = (name)=>{for(let node=img;node;node=node.parentNode)if(node.attrs?.some(a=>a.name==='class' && a.value.split(/\s+/).includes(name)))return true;return false}
 if(has('human'))return {widths:[360,680,1000],sizes:'(max-width:899px) 96vw, 320px'}
 if(has('hx-photo'))return {widths:[540,800,1000],sizes:'(max-width:899px) 100vw, 440px',priority:true}
 if(has('tp-shot'))return {widths:[480,800,1344,1784],sizes:'(max-width:959px) 96vw, 650px'}
 if(has('write-card')||has('article-signature')||has('tq-thumb'))return thumb
 if(has('tq-img'))return { widths:[360,660],sizes:'(max-width:700px) 52vw, 330px' }
 if(has('piece'))return card
 if(has('letter'))return thumb
 if(has('story-link'))return has('leadStory') ? {...half,priority:true} : line
 if(has('cycle-entry'))return line
 if(has('post-card'))return has('posts3')||has('article-related-card')?{widths:[360,720],sizes:'(max-width:700px) 90vw, 325px'}:half
 if(has('photo-band'))return {widths:[480,840,1280],sizes:'(max-width:780px) 100vw, 760px',priority:true}
 if(has('timeline')||has('city-pair')||has('mp-host-photo'))return {widths:[360,640,1020],sizes:'(max-width:759px) 47vw, 505px'}
 if(has('mp')&&has('d9-shot'))return {widths:[480,800,1280],sizes:'(max-width:959px) 96vw, 650px'}
 if(has('bridge')||has('ab-shot'))return {widths:[600,1080],sizes:'(max-width:1050px) 100vw, 1020px'}
 if(has('sofa')||has('portrait-frame'))return null
 if(has('d9-hero-photo') && img.parentNode?.tagName==='picture')return {widths:[640,960,1120],sizes:'100vw',priority:true}
 if(has('d9-hero-photo')||attrs['data-role']==='hero')return hero
 return null
}

async function make(root){
 const jobs=new Map(),storage=path.join(root,'_astro')
 async function variant(src,width,priority){
  const key=src+'@'+width+'@'+!!priority
  if(jobs.has(key))return jobs.get(key)
  const file=path.resolve(root,'.'+src)
  if(!file.startsWith(root+path.sep))throw new Error('Bad local image')
  const source=await fs.readFile(file)
  const im=sharp(source)
  const meta=await im.metadata()
  if(!meta.width||!meta.height)return null
  const w=Math.min(meta.width,width)
  const quality=priority?87:80
  const hash=createHash('sha256').update(source).update(w+'q'+quality).digest('hex').slice(0,14)
  const name='responsive-'+hash+'.webp'
  const out=await im.rotate().resize({width:w,withoutEnlargement:true}).webp({quality,effort:3}).toBuffer()
  const dest=out.length<source.length*.94?'/_astro/'+name:src
  if(dest!==src)await fs.writeFile(path.join(storage,name),out)
  const answer=[dest,dest===src?meta.width:w]
  jobs.set(key,answer)
  return answer
 }
 async function page(filename){
  const original=await fs.readFile(filename,'utf8')
  const doc=parse(original,{sourceCodeLocationInfo:true})
  const images=[]
  function visit(el){
   // Desktop originals in picture have their own crop. Keep it when selecting a smaller file.
   if(el.tagName==='source' && el.parentNode?.tagName==='picture'){
    const a=Object.fromEntries(el.attrs.map(({name,value})=>[name,value]))
    if(/^\/images\/photo\/(therapy|about)-hero-wide\.jpg$/.test(a.srcset||'')){
     const loc=el.sourceCodeLocation.attrs.srcset
     images.push({type:{widths:[1120,1600,2240],sizes:'100vw',priority:true},at:loc.startOffset,end:loc.endOffset,a:{src:a.srcset}})
    }
   }
   if(el.tagName==='img'){
    const a=Object.fromEntries(el.attrs.map(({name,value})=>[name,value]))
    if(a.src?.startsWith('/')&&!a.srcset&&/\.(?:jpe?g|webp|png)$/i.test(a.src)){
     const type=layout(el,a)
     if(type)images.push({type,at:el.sourceCodeLocation.startOffset+4,a})
    }
   }
   for(const node of el.childNodes||[]) visit(node)
  }
  visit(doc)
  let result=original
  for(const {type,at,end,a}of images.reverse()){
   const variants=new Map()
   for(const width of type.widths){
    const res=await variant(a.src,width,type.priority)
    if(res)variants.set(res[1],res[0])
   }
   if(!variants.size)continue
   const set=[...variants].sort((a,b)=>a[0]-b[0]).map(([width,uri])=>uri+' '+width+'w').join(', ')
   let added=' srcset="'+set+'" sizes="'+type.sizes+'"'
   if(end){
    result=result.slice(0,at)+added.trimStart()+result.slice(end)
    continue
   }
   if(!a.decoding)added+=' decoding="async"'
   if(!type.priority&&!a.loading)added+=' loading="lazy"'
   if(type.priority&&!a.fetchpriority)added+=' fetchpriority="high"'
   result=result.slice(0,at)+added+result.slice(at)
  }
  if(result!==original)await fs.writeFile(filename,result)
 }
 const html=[]
 async function collect(dir){
   for(const f of await fs.readdir(dir,{withFileTypes:true})){
    if(f.isDirectory())await collect(path.join(dir,f.name))
    else if(f.name==='index.html')html.push(path.join(dir,f.name))
   }
 }
 for(const x of [...pages,...landings])html.push(path.join(root,x,'index.html'))
 await collect(path.join(root,'blog'))
 for(const filename of html)await page(filename)
 console.log('Responsive photos',jobs.size,'sizes for',html.length,'pages')
}
export default {name:'responsive-photos',hooks:{'astro:build:done':async({dir})=>make(path.resolve(fileURLToPath(dir)))}}
