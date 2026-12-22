const ids={
  "crisis-01-kak-vernut-sebe-resurs": "как-вернуть-себе-ресурс-когда-тяжёлый-период-уже-позади",
  "crisis-02-kak-vyderzat-otsutstvie-resultata": "как-выдержать-поиск-работы-или-клиентов-если-результат-не-приходит-сразу",
  "crisis-03-kakie-byvayut-krizisy": "развод-увольнение-иммиграция-кризис-не-в-событии-а-в-том-что-оно-разрушает",
  "geshtalt-00-geshtalt-terapiya": "гештальт-терапия-человеческим-языком",
  "geshtalt-01-vo-chto-verit-geshtalt-terapiya": "что-такое-гештальт-терапия-и-во-что-она-верит",
  "geshtalt-02-chto-znachit-zdes-i-seychas": "что-значит-здесь-и-сейчас",
  "geshtalt-03-azbuka-emotsiy": "азбука-эмоций-как-разобраться-в-своих-чувствах",
  "geshtalt-04-telesnye-zhelaniya": "я-всё-понимаю-но-не-знаю-чего-хочу",
  "geshtalt-05-ot-zhelaniya-k-deystviyu": "цикл-контакта-как-желание-превращается-в-действие",
  "izmeneniya-00-kak-menyayutsya-lyudi": "как-происходят-изменения",
  "izmeneniya-01-lyudi-ne-menyayutsya": "люди-не-меняются-тогда-зачем-терапия",
  "izmeneniya-02-pochemu-borba-s-soboy-ne-pomogaet": "почему-борьба-с-собой-не-помогает-измениться",
  "izmeneniya-03-ya-vse-ponimayu-no-zhizn-ne-menyaetsya": "я-всё-понимаю-но-жизнь-не-меняется",
  "izmeneniya-04-svoboda-bez-peril": "свобода-без-перил",
  "otnosheniya-00-otnosheniya-s-terapevtom": "терапия-в-которой-можно-остаться-собой",
  "otnosheniya-01-kak-prinimat-pomoshch": "принимать-помощь-не-отдавая-другому-жизнь",
  "otnosheniya-02-pochemu-na-terapii-stydno-govorit-o-sebe": "почему-на-терапии-стыдно-говорить-о-себе",
  "otnosheniya-04-mne-nechego-skazat-na-sessii": "мне-нечего-сказать-на-сессии-терапия-закончилась-или-изменилась",
  "otnosheniya-05-ostatsya-pauza-uyti": "остаться-сделать-паузу-или-уйти",
  "terapiya-00-kak-ustroena-terapiya": "как-устроена-хорошая-терапия",
  "terapiya-01-chto-mozhno-delat-na-sessii": "как-использовать-терапию-чем-можно-заниматься-на-сессии",
  "terapiya-02-zachem-terapevt-sprashivaet-o-chuvstvah": "зачем-терапевт-спрашивает-о-чувствах",
  "terapiya-03-otnosheniya-s-terapevtom": "зачем-обсуждать-отношения-с-терапевтом",
  "terapiya-04-chto-delat-mezhdu-sessiyami": "что-делать-между-сессиями",
  "terapiya-05-kak-ponyat-chto-terapiya-rabotaet": "как-понять-что-терапия-работает",
  "terapiya-06-skolko-dlitsya-terapiya": "сколько-длится-терапия",
  "terapiya-pered-sudom-skeptika": "терапия-перед-судом-скептика",
  "uvolnenie-00-perezhit-uvolnenie": "цикл-пережить-увольнение",
  "uvolnenie-01-do-uvolneniya": "когда-кажется-что-вас-собираются-уволить",
  "uvolnenie-02-vnezapnoe-uvolnenie": "внезапное-увольнение-20-минут-которые-меняют-всё",
  "uvolnenie-03-professionalnaya-cennost": "после-увольнения-я-вообще-профессионал-или-дурак",
  "uvolnenie-04-uvolnenie-kak-predatelstvo": "почему-увольнение-может-переживаться-как-предательство",
  "uvolnenie-05-pochemu-trudno-priyti-v-sebya": "почему-после-увольнения-так-трудно-прийти-в-себя",
  "uvolnenie-06-terapiya-posle-uvolneniya": "присвоить-своё-выплюнуть-чужое-терапия-после-увольнения",
  "uvolnenie-07-vybor-posle-uvolneniya": "как-после-увольнения-снова-появляется-воля-и-выбор"
}
export default function oneHeading(){
 return (tree,file)=>{
  const path=file.path||file.history?.[0]||''
  if(!path.includes('/blog/ru/'))return
  const head=tree.children[0]
  if(head?.type!=='heading'||head.depth!==1)return
  const slug=file.data?.astro?.frontmatter?.slug||path.split('/').pop().replace(/\.md$/,'')
  if(!ids[slug])return
  tree.children[0]={type:'html',value:'<span aria-hidden="true" id="'+ids[slug]+'"></span>'}
 }
}
