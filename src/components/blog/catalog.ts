export const perPage = 12;
export const pageUrl = (page:number)=>page===1 ? '/blog/' : '/blog/page/'+page+'/';
export const topicNames:Record<string,string> = {
  meaning:'Кризис смысла', burnout:'Выгорание', career:'Карьера', leadership:'Лидерство',
  divorce:'Расставание', immigration:'Иммиграция', relationships:'Отношения', men:'Мужской опыт'
};
export const topics:Record<string,[string,string]> = {
 'карьера':['career','Когда сложно решить, что делать с работой'],
 'увольнение':['career','Когда сложно решить, что делать с работой'],
 'руководство':['leadership','Как я работаю с руководителями'],
 'выгорание':['burnout','Как я работаю с выгоранием'],
 'иммиграция':['immigration','С чем можно прийти после переезда'],
 'развод':['divorce','Поддержка во время расставания'],
 'отношения':['relationships','Индивидуальная работа с темой отношений'],
 'мужской опыт':['men','С чем ко мне приходят мужчины'],
 'быть собой':['meaning','Когда прежняя жизнь больше не подходит'],
 'терапия':['therapy','Как проходит индивидуальная терапия']
};
