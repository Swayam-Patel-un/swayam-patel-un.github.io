// Paragraphs in content/*.md that start with "TODO" are notes, not copy.
//   npm run dev   → they get class="todo" and show as amber notes.
//   npm run build → they are removed, so notes never reach the public site.
export default function rehypeTodos({ strip = false } = {}) {
  return (tree) => walk(tree);

  function walk(node) {
    if (!Array.isArray(node.children)) return;
    node.children = node.children.filter((child) => {
      if (!isTodoParagraph(child)) return true;
      if (strip) return false;
      child.properties = { ...child.properties, className: ['todo'] };
      return true;
    });
    node.children.forEach(walk);
  }
}

function isTodoParagraph(node) {
  if (node.type !== 'element' || node.tagName !== 'p') return false;
  const first = node.children?.[0];
  return first?.type === 'text' && first.value.trimStart().startsWith('TODO');
}
