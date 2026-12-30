import { visit } from 'unist-util-visit';

const TYPE_MAP = {
  note: 'note',
  abstract: 'abstract',
  summary: 'abstract',
  tldr: 'abstract',
  info: 'info',
  todo: 'info',
  tip: 'tip',
  hint: 'tip',
  important: 'tip',
  success: 'success',
  check: 'success',
  done: 'success',
  question: 'question',
  help: 'question',
  faq: 'question',
  warning: 'warning',
  caution: 'warning',
  attention: 'warning',
  failure: 'danger',
  fail: 'danger',
  missing: 'danger',
  danger: 'danger',
  error: 'danger',
  bug: 'danger',
  example: 'example',
  quote: 'quote',
  cite: 'quote',
};

function normalizeType(raw) {
  const key = (raw || 'note').toLowerCase();
  return TYPE_MAP[key] || 'note';
}

function titleCase(str) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function buildCalloutHeader(type, title, collapsible) {
  const label = title || titleCase(type);
  const tag = collapsible ? 'summary' : 'div';
  return {
    type: 'paragraph',
    data: {
      hName: tag,
      hProperties: { className: ['callout-title'] },
    },
    children: [
      {
        type: 'text',
        value: label,
      },
    ],
  };
}

/**
 * Supports BOTH:
 *  1) Obsidian callouts:   > [!note] Optional Title  (and > [!tip]- / > [!tip]+)
 *  2) MkDocs admonitions:  !!! note "Optional Title" (and !!!note "Title", ??? tip "Title")
 */
export default function remarkCallouts() {
  return (tree) => {
    // 1. Handle Obsidian-style blockquotes: > [!type] Title
    visit(tree, 'blockquote', (node) => {
      const first = node.children?.[0];
      if (!first || first.type !== 'paragraph' || !first.children?.length) return;

      const firstChild = first.children[0];
      if (firstChild.type !== 'text') return;

      const match = firstChild.value.match(/^\[!([a-zA-Z0-9_-]+)\]([+-])?(?:[ \t]+([^\n]*))?(?:\n([\s\S]*))?$/);
      if (!match) return;

      const [, rawType, fold, customTitle, remainder] = match;
      const type = normalizeType(rawType);
      const collapsible = Boolean(fold);
      const open = fold === '+';
      const title = (customTitle || '').trim() || titleCase(rawType);

      if (remainder && remainder.trim().length > 0) {
        firstChild.value = remainder;
      } else if (first.children.length > 1) {
        first.children.shift();
        if (first.children[0]?.type === 'break') {
          first.children.shift();
        }
      } else {
        node.children.shift();
      }

      const bodyChildren = node.children.slice();
      node.children = [
        buildCalloutHeader(type, title, collapsible),
        {
          type: 'blockquote',
          data: {
            hName: 'div',
            hProperties: { className: ['callout-body'] },
          },
          children: bodyChildren,
        },
      ];

      node.data = {
        hName: collapsible ? 'details' : 'aside',
        hProperties: {
          className: ['callout', `callout-${type}`],
          'data-callout': type,
          ...(collapsible && open ? { open: true } : {}),
        },
      };
    });

    // 2. Handle MkDocs-style admonitions: !!! note "Title" or ??? tip "Title"
    visit(tree, 'paragraph', (node, index, parent) => {
      if (!parent || typeof index !== 'number' || !node.children?.length) return;
      const firstChild = node.children[0];
      if (firstChild.type !== 'text') return;

      const match = firstChild.value.match(
        /^(!!!|\?\?\?\+?)[ \t]*([a-zA-Z0-9_-]+)(?:[ \t]+["\u201c]([^"\u201d]*)["\u201d])?[ \t]*(?:\n([\s\S]*))?$/
      );
      if (!match) return;

      const [, marker, rawType, customTitle, remainder] = match;
      const type = normalizeType(rawType);
      const collapsible = marker.startsWith('???');
      const open = marker === '???+';
      const title = customTitle !== undefined ? customTitle : titleCase(rawType);

      const inlineChildren = [];
      if (remainder && remainder.trim().length > 0) {
        inlineChildren.push({
          type: 'text',
          value: remainder.replace(/^[ \t]+/gm, ''),
        });
      }
      if (node.children.length > 1) {
        const rest = node.children.slice(1);
        if (inlineChildren.length === 0 && rest[0]?.type === 'break') {
          rest.shift();
        }
        for (const child of rest) {
          if (child.type === 'text') {
            inlineChildren.push({
              ...child,
              value: child.value.replace(/^[ \t]+/gm, ''),
            });
          } else {
            inlineChildren.push(child);
          }
        }
      }

      const bodyBlocks = [];
      if (inlineChildren.length > 0) {
        bodyBlocks.push({
          type: 'paragraph',
          children: inlineChildren,
        });
      }

      // If MkDocs admonition had a blank line before an indented paragraph, CommonMark parsed it as a code block without lang
      let consumeCount = 0;
      const nextSibling = parent.children[index + 1];
      if (
        bodyBlocks.length === 0 &&
        nextSibling &&
        nextSibling.type === 'code' &&
        !nextSibling.lang
      ) {
        bodyBlocks.push({
          type: 'paragraph',
          children: [{ type: 'text', value: nextSibling.value }],
        });
        consumeCount = 1;
      }

      const calloutNode = {
        type: 'blockquote',
        data: {
          hName: collapsible ? 'details' : 'aside',
          hProperties: {
            className: ['callout', `callout-${type}`],
            'data-callout': type,
            ...(collapsible && open ? { open: true } : {}),
          },
        },
        children: [
          buildCalloutHeader(type, title, collapsible),
          {
            type: 'blockquote',
            data: {
              hName: 'div',
              hProperties: { className: ['callout-body'] },
            },
            children: bodyBlocks,
          },
        ],
      };

      parent.children.splice(index, 1 + consumeCount, calloutNode);
    });
  };
}
