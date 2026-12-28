import { JwtPanel } from "@/comp/JwtPanel/builder";
import { _html, _css } from "@/lib/TemplateHelper";

const { cls, css } = JwtPanel.template("JwtDecode");

export const CLS: { [name: string]: string } = cls;

export const ROOT_HTML = _html(`
<div class="${cls.ROOT} ${cls.ACTIVE}">
  <div class="${cls.CARD}">
    <div class="${cls.FIELD}">
      <div class="${cls.LABEL}">Paste JWT token</div>
      <textarea class="${cls.INPUT} ${cls.TOKEN}" rows="4" placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.signature"></textarea>
    </div>
    <div class="${cls.BUTTONS}">
      <button type="button" class="${cls.BUTTON} ${cls.SUBMIT}"><span class="${cls.SPINNER}"></span>Decode token</button>
      <button type="button" class="${cls.BUTTON} ${cls.DEMO}">Load demo token</button>
    </div>
  </div>
  <div class="${cls.RESULTS}">
    <div class="${cls.GRID}">
      <div class="${cls.CARD}">
        <div class="${cls.FIELD}">
          <div class="${cls.LABEL}"><span class="${cls.DOT} ${cls.HEADER}"></span>Header</div>
          <div class="${cls.OUTPUT} ${cls.CODE}" data-output="header"></div>
        </div>
        <div class="${cls.FIELD}">
          <div class="${cls.LABEL}"><span class="${cls.DOT} ${cls.PAYLOAD}"></span>Payload</div>
          <div class="${cls.OUTPUT} ${cls.CODE}" data-output="payload"></div>
        </div>
        <div class="${cls.FIELD}">
          <div class="${cls.LABEL}"><span class="${cls.DOT} ${cls.SIGNATURE}"></span>Signature (raw)</div>
          <div class="${cls.OUTPUT} ${cls.CODE}" data-output="signature"></div>
        </div>
      </div>
      <div class="${cls.CARD}">
        <div class="${cls.STATUS}"></div>
        <div class="${cls.FIELD}">
          <div class="${cls.LABEL}">AI analysis</div>
          <div class="${cls.OUTPUT} ${cls.REPORT}"></div>
        </div>
      </div>
    </div>
  </div>
</div>
`);

export const CSS = _css(css);
