import {getImage} from 'astro:assets';
import type {ImageMetadata} from 'astro';

const originals=import.meta.glob<ImageMetadata>('../../assets/selected/*',{eager:true,import:'default'});
const ready=import.meta.glob<string>('../../assets/layouts/*',{eager:true,query:'?url',import:'default'});

export async function picture(name:string,thumbnail=false){
  const src=originals['../../assets/selected/'+name];
  if(!src) {
    const file=ready['../../assets/layouts/'+name];
    if(!file) throw new Error('Нет кадра '+name);
    return file;
  }
  const portrait=name.includes('second');
  const width=Math.min(src.width,thumbnail?720:portrait||name.includes('sofa')?1536:name.includes('025-007')?1920:1250);
  return (await getImage({src,width,format:'webp',quality:portrait?97:88})).src;
}

const headers=import.meta.glob<ImageMetadata>('../../assets/layouts/*',{eager:true,import:'default'})
export async function shareImage(name:string) {
  if(name.startsWith('/'))return name
  const src=originals['../../assets/selected/'+name]??headers['../../assets/layouts/'+name]
  if(!src) throw new Error('Нет изображения для ссылки '+name)
  return (await getImage({src,width:Math.min(1440,src.width),format:'jpg',quality:90})).src
}
