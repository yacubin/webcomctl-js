import { JwtPanel } from "@/comp/JwtPanel/builder";
import { _html, _css } from "@/lib/TemplateHelper";

const { cls, css } = JwtPanel.template("JwtEncode");

export const CLS: { [name: string]: string } = cls;

export const ROOT_HTML = _html(`
<div class="${cls.ROOT}">
  <div class="${cls.CARD}">
    <div class="${cls.GRID}">
      <div class="${cls.FIELD}">
        <div class="${cls.LABEL}"><span class="${cls.DOT} ${cls.HEADER}"></span>Header JSON</div>
        <textarea class="${cls.INPUT}" data-input="header" rows="5">{"alg": "HS256", "typ": "JWT"}</textarea>
      </div>
      <div class="${cls.FIELD}">
        <div class="${cls.LABEL}"><span class="${cls.DOT} ${cls.PAYLOAD}"></span>Payload JSON</div>
        <textarea class="${cls.INPUT}" data-input="payload" rows="5">{"sub": "1234567890", "name": "Jane Doe", "role": "admin", "iat": 1716239022, "exp": 1748461022}</textarea>
      </div>
    </div>
    <div class="${cls.FIELD}">
      <div class="${cls.LABEL}"><span class="${cls.DOT} ${cls.SIGNATURE}"></span>Secret key</div>
      <input type="password" class="${cls.INPUT} ${cls.SECRET}" placeholder="your-256-bit-secret" value="my-secret-key">
    </div>
    <div class="${cls.BUTTONS}">
      <button type="button" class="${cls.BUTTON} ${cls.SUBMIT}"><span class="${cls.SPINNER}"></span>Encode &amp; sign</button>
      <button type="button" class="${cls.BUTTON} ${cls.DEMO}">Load demo</button>
    </div>
  </div>
  <div class="${cls.RESULTS}">
    <div class="${cls.CARD}">
      <div class="${cls.FIELD}">
        <div class="${cls.LABEL}">Signed token<button type="button" class="${cls.BUTTON} ${cls.COPY}">Copy</button></div>
        <div class="${cls.OUTPUT} ${cls.CODE} ${cls.TOKEN}"><span class="${cls.HEADER}"></span><span class="${cls.PAYLOAD}"></span><span class="${cls.SIGNATURE}"></span></div>
      </div>
      <div class="${cls.STATUS}"></div>
      <div class="${cls.FIELD}">
        <div class="${cls.LABEL}">AI summary</div>
        <div class="${cls.OUTPUT} ${cls.REPORT}"></div>
      </div>
    </div>
  </div>
</div>
`);

export const CSS = _css(css);
