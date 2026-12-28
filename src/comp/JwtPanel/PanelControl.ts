import { BaseControl, NQDOM } from "webnetq-js";

type Status = "idle" | "valid" | "invalid" | "warn";

// Behaviour shared by the JwtDecode, JwtEncode and JwtVerify panels
export abstract class PanelControl extends BaseControl {
  protected abstract get cls(): { [name: string]: string };

  protected find<T extends HTMLElement = HTMLElement>(className: string): T {
    return NQDOM.getElementByClassName(this.element, className) as T;
  }

  protected setText(className: string, text: string) {
    this.find(className).textContent = text;
  }

  protected onClick(className: string, handler: () => void) {
    this.find(className).addEventListener("click", handler);
  }

  public setActive(active: boolean) {
    this.element.classList.toggle(this.cls.ACTIVE, active);
  }

  public setLoading(loading: boolean) {
    const button = this.find<HTMLButtonElement>(this.cls.SUBMIT);
    button.disabled = loading;
    button.classList.toggle(this.cls.LOADING, loading);
  }

  public showResults() {
    this.find(this.cls.RESULTS).classList.add(this.cls.ACTIVE);
  }

  public setStatus(status: Status, text: string) {
    const { VALID, INVALID, WARN } = this.cls;
    const element = this.find(this.cls.STATUS);
    element.classList.toggle(VALID, status === "valid");
    element.classList.toggle(INVALID, status === "invalid");
    element.classList.toggle(WARN, status === "warn");
    element.textContent = text;
  }

  public setReport(text: string) {
    this.setText(this.cls.REPORT, text);
  }
};
