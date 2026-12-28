import { NQDOM } from "webnetq-js";
import { PanelControl } from "@/comp/JwtPanel/PanelControl";
import { CLS, ROOT_HTML, CSS } from "./template.node";

const ENCODE_EVENT = 'encode';
const DEMO_EVENT = 'demo';

export namespace JwtEncode {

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
    this.registerEvent(ENCODE_EVENT, DEMO_EVENT);
    this.initInputs();
    this.onClick(CLS.SUBMIT, () => this.dispatchEvent(ENCODE_EVENT, this.values));
    this.onClick(CLS.DEMO, () => this.dispatchEvent(DEMO_EVENT, {}));
    this.onClick(CLS.COPY, () => this._copy());
  }

  private _input(name: string) {
    return this.element.querySelector(`[data-input="${name}"]`) as HTMLTextAreaElement;
  }

  public get values() {
    return {
      header: this._input("header").value,
      payload: this._input("payload").value,
      secret: this.find<HTMLInputElement>(CLS.SECRET).value,
    };
  }

  public set values({ header, payload, secret }: { header: string, payload: string, secret: string }) {
    this.setInput(this._input("header"), header);
    this.setInput(this._input("payload"), payload);
    this.find<HTMLInputElement>(CLS.SECRET).value = secret;
  }

  public get token() {
    return this.find(CLS.TOKEN).textContent || '';
  }

  public set token(value: string) {
    const [header, payload, signature] = value.split('.');
    const [headerElm, payloadElm, signatureElm] = Array.from(this.find(CLS.TOKEN).children);
    headerElm.textContent = header;
    payloadElm.textContent = payload === undefined ? '' : '.' + payload;
    signatureElm.textContent = signature === undefined ? '' : '.' + signature;
  }

  private _copy() {
    navigator.clipboard.writeText(this.token).then(() => {
      this.setText(CLS.COPY, 'Copied!');
      setTimeout(() => this.setText(CLS.COPY, 'Copy'), 1500);
    });
  }
};

} // namespace JwtEncode
