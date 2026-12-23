const BLOCKED_TAGS = new Set([
  'script',
  'style',
  'iframe',
  'object',
  'embed',
  'form',
  'input',
  'button',
  'textarea',
  'select',
  'meta',
  'link',
  'base',
]);

const URL_ATTRS = new Set(['href', 'src', 'xlink:href', 'action', 'formaction']);

export function sanitizeHtml(dirtyHtml) {
  if (!dirtyHtml || typeof dirtyHtml !== 'string') return '';
  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return dirtyHtml;
  }

  const doc = new DOMParser().parseFromString(dirtyHtml, 'text/html');

  const cleanNode = (node) => {
    const children = Array.from(node.childNodes);
    for (const child of children) {
      if (child.nodeType === 1) {
        const tag = child.tagName.toLowerCase();
        if (BLOCKED_TAGS.has(tag)) {
          child.remove();
          continue;
        }

        const attrs = Array.from(child.attributes);
        for (const attr of attrs) {
          const name = attr.name.toLowerCase();
          const val = (attr.value || '').trim();

          if (name.startsWith('on') || name === 'srcdoc') {
            child.removeAttribute(attr.name);
            continue;
          }

          if (URL_ATTRS.has(name)) {
            const normalized = val.replace(/[\u0000-\u0020]+/g, '').toLowerCase();
            if (
              normalized.startsWith('javascript:') ||
              normalized.startsWith('vbscript:') ||
              (normalized.startsWith('data:') && !normalized.startsWith('data:image/'))
            ) {
              child.removeAttribute(attr.name);
            }
          }
        }

        cleanNode(child);
      } else if (child.nodeType === 8) {
        child.remove();
      }
    }
  };

  cleanNode(doc.body);
  return doc.body.innerHTML;
}
