/**
 * Query a single DOM element and fail loudly if missing.
 *
 * @param {string} selector
 * @param {ParentNode} [root=document]
 * @returns {Element}
 */
export function $(selector, root = document) {
  if (typeof selector !== "string") {
    throw new TypeError("$ expects a CSS selector string");
  }

  const el = root.querySelector(selector);

  if (!el) {
    throw new Error(`Missing DOM element: ${selector}`);
  }

  return el;
}

/**
 * Query multiple DOM elements.
 *
 * @param {string} selector
 * @param {ParentNode} [root=document]
 * @returns {Element[]}
 */
export function $all(selector, root = document) {
  if (typeof selector !== "string") {
    throw new TypeError("$all expects a CSS selector string");
  }

  return Array.from(root.querySelectorAll(selector));
}
