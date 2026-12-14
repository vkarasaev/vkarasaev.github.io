// Слова с дефисом («из-за», «по-прежнему») в тексте статей не рвутся на переносе строки:
// то же правило, что typograf() даёт заголовкам и подписям. Класс .nw задан в стилях библиотеки.
const word = /([А-Яа-яЁё]+(?:-[А-Яа-яЁё]+)+)/;
const skip = new Set(['code', 'pre', 'script', 'style']);

function walk(node) {
  if (!Array.isArray(node.children) || skip.has(node.tagName)) return;
  node.children = node.children.flatMap((child) => {
    if (child.type !== 'text' || !word.test(child.value)) return (walk(child), [child]);
    return child.value.split(word).filter(Boolean).map((part) =>
      word.test(part)
        ? { type: 'element', tagName: 'span', properties: { className: ['nw'] }, children: [{ type: 'text', value: part }] }
        : { type: 'text', value: part });
  });
}

export default function rehypeNowrapHyphen() {
  return (tree) => walk(tree);
}
