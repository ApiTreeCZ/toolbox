import type { Rule } from 'eslint';

interface JsxName {
  type: string;
  name?: JsxName | string;
  namespace?: JsxName;
  object?: JsxName;
  property?: JsxName;
}

interface Options {
  exceptions?: string[];
}

function getElementName(node: JsxName): string {
  switch (node.type) {
    case 'JSXIdentifier': {
      return typeof node.name === 'string' ? node.name : '';
    }
    case 'JSXMemberExpression': {
      return node.object && node.property ? `${getElementName(node.object)}.${getElementName(node.property)}` : '';
    }
    case 'JSXNamespacedName': {
      return node.namespace && typeof node.name === 'object'
        ? `${getElementName(node.namespace)}:${getElementName(node.name)}`
        : '';
    }
    default: {
      return '';
    }
  }
}

/**
 * Disallows spreading props in JSX, except on the elements listed in `exceptions`.
 */
export const jsxPropsNoSpreading: Rule.RuleModule = {
  meta: {
    type: 'suggestion',
    docs: { description: 'Disallow spreading props in JSX, except on the listed elements.' },
    messages: { noSpreading: 'Pass the props explicitly instead of spreading them.' },
    schema: [
      {
        type: 'object',
        properties: { exceptions: { type: 'array', items: { type: 'string' }, uniqueItems: true } },
        additionalProperties: false,
      },
    ],
  },
  create(context) {
    const [options = {}] = context.options as [Options?];
    const exceptions = new Set(options.exceptions);
    return {
      JSXSpreadAttribute(node: Rule.Node) {
        const element = node.parent as Rule.Node & { name: JsxName };
        if (!exceptions.has(getElementName(element.name))) {
          context.report({ node, messageId: 'noSpreading' });
        }
      },
    };
  },
};
