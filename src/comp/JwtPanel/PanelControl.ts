import { BaseControl, NQDOM } from "webnetq-js";

type Status = "idle" | "valid" | "invalid" | "warn";

const MAX_INPUT_HEIGHT = 480; // px, a longer text is scrolled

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

  // Textareas follow the height of their text
  protected initInputs() {
    this.element.addEventListener("input", ({ target }) => {
      if (target instanceof HTMLTextAreaElement)
        this._fitInput(target);
    });
  }

  protected setInput(input: HTMLTextAreaElement, value: string) {
    input.value = value;
    this._fitInput(input);
  }

  private _fitInput(input: HTMLTextAreaElement) {
    // A hidden panel has no layout, setActive fits it later
    if (!input.offsetParent)
      return;

    // Hold the parent height while measuring, otherwise the page may jump
    const parent = input.parentElement!;
    parent.style.minHeight = `${parent.offsetHeight}px`;
    input.style.height = "auto";
    const border = input.offsetHeight - input.clientHeight;
    input.style.height = `${Math.min(input.scrollHeight + border, MAX_INPUT_HEIGHT)}px`;
    parent.style.minHeight = "";
  }

  public setActive(active: boolean) {
    this.element.classList.toggle(this.cls.ACTIVE, active);
    if (active)
      this.element.querySelectorAll("textarea").forEach(input => this._fitInput(input));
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
};
