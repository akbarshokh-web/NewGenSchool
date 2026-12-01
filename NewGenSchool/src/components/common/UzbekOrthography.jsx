import { useEffect } from 'react';
import { convertVisibleText } from '../../utils/uzbekText.js';

function updateTextNode(node) {
  if (!node?.nodeValue || node.parentElement?.closest('script, style, textarea, code, pre')) return;
  const converted = convertVisibleText(node.nodeValue);
  if (converted !== node.nodeValue) node.nodeValue = converted;
}

function updateAttributes(element) {
  if (element.nodeType !== Node.ELEMENT_NODE) return;
  ['aria-label', 'title', 'placeholder', 'alt'].forEach((attribute) => {
    if (!element.hasAttribute(attribute)) return;
    const original = element.getAttribute(attribute);
    const converted = convertVisibleText(original);
    if (converted !== original) element.setAttribute(attribute, converted);
  });
}

function updateElement(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    updateTextNode(root);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return;

  updateAttributes(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let child = walker.nextNode();
  while (child) {
    if (child.nodeType === Node.TEXT_NODE) updateTextNode(child);
    else updateAttributes(child);
    child = walker.nextNode();
  }
}

export default function UzbekOrthography({ children }) {
  useEffect(() => {
    const page = document.body;
    if (!page) return undefined;

    updateElement(page);
    document.title = convertVisibleText(document.title);

    const observer = new MutationObserver((records) => {
      records.forEach((record) => {
        if (record.type === 'characterData') updateTextNode(record.target);
        if (record.type === 'attributes') updateAttributes(record.target);
        record.addedNodes?.forEach((node) => updateElement(node));
      });
    });
    observer.observe(page, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['aria-label', 'title', 'placeholder', 'alt']
    });

    return () => observer.disconnect();
  }, []);

  return children;
}
