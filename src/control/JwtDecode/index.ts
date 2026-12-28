import { NQDOM } from "webnetq-js";
import { PanelControl } from "@/comp/JwtPanel/PanelControl";
import { CLS, ROOT_HTML, CSS } from "./template.node";

const DECODE_EVENT = 'decode';
const DEMO_EVENT = 'demo';

export namespace JwtDecode {

export const classList = {
  ROOT_CLASS: CLS.ROOT,
};

export function createElement(document: HTMLDocument): HTMLElement {
  return NQDOM.fromHiccup(ROOT_HTML, document) as HTMLElement;
}

export function initRules(styleSheet: CSSStyleSheet): void {
  for (const iter of CSS)
    styleSheet.insertRule(iter, styleSheet.cssRules.length);
}

export class Control extends PanelControl {
  protected get cls() {
    return CLS;
  }

  protected _init() {
    this.registerEvent(DECODE_EVENT, DEMO_EVENT);
    this.initInputs();
    this.onClick(CLS.SUBMIT, () => this.dispatchEvent(DECODE_EVENT, { token: this.token }));
    this.onClick(CLS.DEMO, () => this.dispatchEvent(DEMO_EVENT, {}));
  }

  public get token() {
    return this.find<HTMLTextAreaElement>(CLS.TOKEN).value.trim();
  }

  public set token(value: string) {
    this.setInput(this.find<HTMLTextAreaElement>(CLS.TOKEN), value);
  }

  public setParts(parts: { header: string, payload: string, signature: string }) {
    for (const [name, text] of Object.entries(parts)) {
      const element = this.element.querySelector(`[data-output="${name}"]`);
      if (element)
        element.textContent = text;
    }
  }
};

} // namespace JwtDecode
