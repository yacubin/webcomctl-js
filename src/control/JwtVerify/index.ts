import { NQDOM } from "webnetq-js";
import { PanelControl } from "@/comp/JwtPanel/PanelControl";
import { CLS, ROOT_HTML, CSS } from "./template.node";

const VERIFY_EVENT = 'verify';
const DEMO_EVENT = 'demo';

export namespace JwtVerify {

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
    this.registerEvent(VERIFY_EVENT, DEMO_EVENT);
    this.initInputs();
    this.onClick(CLS.SUBMIT, () => this.dispatchEvent(VERIFY_EVENT, { token: this.token, secret: this.secret }));
    this.onClick(CLS.DEMO, () => this.dispatchEvent(DEMO_EVENT, {}));
  }

  public get token() {
    return this.find<HTMLTextAreaElement>(CLS.TOKEN).value.trim();
  }

  public set token(value: string) {
    this.setInput(this.find<HTMLTextAreaElement>(CLS.TOKEN), value);
  }

  public get secret() {
    return this.find<HTMLInputElement>(CLS.SECRET).value;
  }

  public set secret(value: string) {
    this.find<HTMLInputElement>(CLS.SECRET).value = value;
  }

  public setClaims(text: string) {
    this.setText(CLS.CLAIMS, text);
  }
};

} // namespace JwtVerify
