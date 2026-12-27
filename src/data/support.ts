import { site } from './site';

const {blockSize, blocks} = site.support;
const total = blockSize * blocks;
const session = site.session;
const review = session.extended[0];
const message = (text:string) => site.telegram + '?text=' + encodeURIComponent('Валерий, здравствуйте! ' + text);
const sum = (price:string, currency:string, count = total) =>
  (Number(price.replace(/\D/g,''))*count).toLocaleString('ru-RU') + ' ' + currency;

export const support = {
  blockSize, blocks, total, review,
  blockRub: sum(session.priceRub,'₽',blockSize), blockEur: sum(session.priceEur,'€',blockSize),
  rub: sum(session.priceRub,'₽'), eur: sum(session.priceEur,'€'),
  introBooking: message('Хочу записаться на бесплатное знакомство и обсудить сопровождение в период изменений.'),
  booking: message('Хочу записаться на разовую сессию для разбора моей ситуации. Когда можно встретиться?'),
  regular: message('Хочу обсудить сопровождение в период изменений и договориться о первой сессии.'),
};
