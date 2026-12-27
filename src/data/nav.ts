// Русское меню сайта: единственное место, где записаны пункты строки и бургера.
// Отсюда их берут шапка внутренних страниц (layouts/Page.astro), шапка главной (pages/index.astro)
// и бургер (components/Burger.astro). Решение 12.12.2026, записано в документации сайта («Решения по сайту»).
//
// Правило: строка на компьютере отвечает клиенту (что предлагаю, кто я, чему учился, что пишу, как написать).
// Предложения коллегам («Супервизия», «Библиотека») стоят только в бургере.
// Бургер разбит на группы, между группами разделитель.

import { openGroups } from './site';

export type NavItem = {
  href: string;
  label: string;
  /** С какого начала адреса пункт считается текущим. По умолчанию - сам href. */
  match?: string;
};

const home: NavItem = { href: '/', label: 'Главная' };
const support: NavItem = { href: '/soprovozhdenie/', label: 'Сопровождение' };
const therapy: NavItem = { href: '/therapy/', label: 'Терапия' };
// Пока запись идёт в одну группу, пункт называется «Группа» и ведёт прямо на её страницу.
// Когда набор закрыт или групп с набором несколько: label «Группы», href '/groups/'.
const group: NavItem = openGroups.length === 1
  ? { href: openGroups[0].href, label: 'Группа', match: '/groups/' }
  : { href: '/groups/', label: 'Группы' };
const about: NavItem = { href: '/about/', label: 'Обо мне' };
const credentials: NavItem = { href: '/credentials/', label: 'Образование' };
const blog: NavItem = { href: '/blog/', label: 'Блог' };
const supervision: NavItem = { href: '/supervision/', label: 'Супервизия' };
const library: NavItem = { href: '/library/', label: 'Библиотека' };
const contact: NavItem = { href: '/contact/', label: 'Контакты' };

/** Строка в шапке на компьютере. */
export const navRu: NavItem[] = [therapy, group, about, credentials, blog, contact];

/** Бургер: группы пунктов сверху вниз. */
export const burgerRu: NavItem[][] = [
  [home],
  [therapy, group, support],
  [about, credentials],
  [blog],
  [supervision, library],
  [contact],
];
