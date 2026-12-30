import { visit } from 'unist-util-visit';

/**
 * Supports inline ==highlighted text== syntax (MkDocs pymdownx.mark / Obsidian highlight).
 */
export default function remarkHighlight() {
  return (tree) => {
    visit(tree, 'text', (node, index, parent) => {
      if (!parent || typeof index !== 'number' || !node.value.includes('==')) {
        return;
      }

      const regex = /==([^=\n]+)==/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = regex.exec(node.value)) !== null) {
        if (match.index > lastIndex) {
          parts.push({ type: 'text', value: node.value.slice(lastIndex, match.index) });
        }
        parts.push({ type: 'html', value: '<mark>' });
        parts.push({ type: 'text', value: match[1] });
        parts.push({ type: 'html', value: '</mark>' });
        lastIndex = regex.lastIndex;
      }

      if (parts.length === 0) return;

      if (lastIndex < node.value.length) {
        parts.push({ type: 'text', value: node.value.slice(lastIndex) });
      }

      parent.children.splice(index, 1, ...parts);
      return index + parts.length;
    });
  };
}
