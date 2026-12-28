declare module "*.svg" {
  const content: string;
  export default content;
}

declare module "jsdom" {
  export class JSDOM {
    static fragment(html?: string): DocumentFragment;
  }
}

declare module "webnetq-js" {
  export type Hiccup = [tag: string, attrs: Record<string, string>, ...children: (Hiccup | string)[]];

  namespace NQDOM {
    function toHiccup(node: Node): Hiccup | string | undefined;
    // NodeLoader emits templates as plain literals, which are inferred as arrays rather than Hiccup tuples.
    function fromHiccup(obj: Hiccup | readonly unknown[] | string, document?: Document): Node | undefined;
  }
}
