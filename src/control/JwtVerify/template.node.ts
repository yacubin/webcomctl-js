import { JwtPanel } from "@/comp/JwtPanel/builder";
import { _html, _css } from "@/lib/TemplateHelper";

const { cls, css } = JwtPanel.template("JwtVerify");

export const CLS: { [name: string]: string } = cls;

export const ROOT_HTML = _html(`
<div class="${cls.ROOT}">
  <div class="${cls.CARD}">
    <div class="${cls.FIELD}">
      <div class="${cls.LABEL}">JWT token</div>
      <textarea class="${cls.INPUT} ${cls.TOKEN}" rows="4" placeholder="Paste token to verify…"></textarea>
    </div>
    <div class="${cls.FIELD}">
      <div class="${cls.LABEL}"><span class="${cls.DOT} ${cls.SIGNATURE}"></span>Secret key</div>
      <input type="password" class="${cls.INPUT} ${cls.SECRET}" placeholder="your-256-bit-secret">
    </div>
    <div class="${cls.BUTTONS}">
      <button type="button" class="${cls.BUTTON} ${cls.SUBMIT}"><span class="${cls.SPINNER}"></span>Verify signature</button>
      <button type="button" class="${cls.BUTTON} ${cls.DEMO}">Load demo token</button>
    </div>
  </div>
  <div class="${cls.RESULTS}">
    <div class="${cls.CARD}">
      <div class="${cls.STATUS}"></div>
      <div class="${cls.FIELD}">
        <div class="${cls.LABEL}">Verification report</div>
        <div class="${cls.OUTPUT} ${cls.REPORT}"></div>
      </div>
      <div class="${cls.FIELD}">
        <div class="${cls.LABEL}">Claims breakdown</div>
        <div class="${cls.OUTPUT} ${cls.CODE} ${cls.CLAIMS}"></div>
      </div>
    </div>
  </div>
</div>
`);

export const CSS = _css(css);
