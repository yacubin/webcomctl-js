import { JSDOM } from "jsdom";
import { NQDOM, type Hiccup } from "webnetq-js";

// Build-time only: use it from *.node.ts templates, jsdom must not get into the browser bundle.
export function _html(html: string): Hiccup {
  const element = JSDOM.fragment(html).firstElementChild;
  if (!element)
    throw new Error("The HTML template has no root element");
  return NQDOM.toHiccup(element) as Hiccup;
}

export function _css<T>(css: T): T {
  return css;
}
