import ControlMaker from "@/lib/ControlMaker";
import { representClassNames, splitCSS } from "@/lib/CSSHelper";
import { DARKMODE_SELECTOR_VALUE } from "@/lib/DarkMode";

const RADIUS = "10px";
const RADIUS_SM = "6px";
const MONO = "'JetBrains Mono', 'Fira Code', 'Cascadia Code', ui-monospace, monospace";
const SANS = "'Inter', system-ui, -apple-system, sans-serif";

export namespace JwtPanel {

// Styles shared by the JwtDecode, JwtEncode and JwtVerify panels
export function template(name: string) {
  const mk = new ControlMaker(name);

  const cls = representClassNames({
    ROOT: name + "-ROOT_CLASS",
    ACTIVE: name + "-ACTIVE_CLASS",
    CARD: name + "-CARD_CLASS",
    GRID: name + "-GRID_CLASS",
    COLUMN: name + "-COLUMN_CLASS",
    FIELD: name + "-FIELD_CLASS",
    LABEL: name + "-LABEL_CLASS",
    HEADER: name + "-HEADER_CLASS",
    PAYLOAD: name + "-PAYLOAD_CLASS",
    SIGNATURE: name + "-SIGNATURE_CLASS",
    DOT: name + "-DOT_CLASS",
    INPUT: name + "-INPUT_CLASS",
    TOKEN: name + "-TOKEN_CLASS",
    SECRET: name + "-SECRET_CLASS",
    BUTTONS: name + "-BUTTONS_CLASS",
    BUTTON: name + "-BUTTON_CLASS",
    SUBMIT: name + "-SUBMIT_CLASS",
    DEMO: name + "-DEMO_CLASS",
    COPY: name + "-COPY_CLASS",
    LOADING: name + "-LOADING_CLASS",
    SPINNER: name + "-SPINNER_CLASS",
    RESULTS: name + "-RESULTS_CLASS",
    OUTPUT: name + "-OUTPUT_CLASS",
    CODE: name + "-CODE_CLASS",
    STATUS: name + "-STATUS_CLASS",
    VALID: name + "-VALID_CLASS",
    INVALID: name + "-INVALID_CLASS",
    WARN: name + "-WARN_CLASS",
    CLAIMS: name + "-CLAIMS_CLASS",
  });

  const spin = mk.newAnimationName("spin");

  const vars = mk.newCSSVariableMap({
    BG: [ "#f5f6fa", "#0f1117" ],
    BG2: [ "#ffffff", "#161b27" ],
    BG3: [ "#eef0f6", "#1e2535" ],
    BORDER: [ "rgba(0,0,0,0.08)", "rgba(255,255,255,0.08)" ],
    BORDER2: [ "rgba(0,0,0,0.14)", "rgba(255,255,255,0.14)" ],
    TEXT: [ "#1a1d2e", "#e8eaf0" ],
    TEXT2: [ "#5a6080", "#8b91a8" ],
    TEXT3: [ "#9099b8", "#555d76" ],
    BLUE: [ "#3d6ef0", "#5b8af5" ],
    AMBER: [ "#c47d0a", "#e8a857" ],
    AMBER_DIM: [ "rgba(196,125,10,0.12)", "rgba(232,168,87,0.15)" ],
    GREEN: [ "#1e9e60", "#56c488" ],
    GREEN_DIM: [ "rgba(30,158,96,0.10)", "rgba(86,196,136,0.12)" ],
    RED: [ "#cc3344", "#e05c6a" ],
    RED_DIM: [ "rgba(204,51,68,0.10)", "rgba(224,92,106,0.12)" ],
  });

  const css = splitCSS(`
  :root { ${vars.toString(0)} }

  ${DARKMODE_SELECTOR_VALUE} { ${vars.toString(1)} }

  .${cls.ROOT} {
    display: none;
    flex-direction: column;
    gap: 16px;
    color: ${vars.TEXT.asVar()};
    font-family: ${SANS};
  }

  .${cls.ROOT}.${cls.ACTIVE} { display: flex; }

  .${cls.CARD} {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 20px;
    background: ${vars.BG2.asVar()};
    border: 1px solid ${vars.BORDER.asVar()};
    border-radius: ${RADIUS};
  }

  .${cls.GRID} { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

  @media (max-width: 700px) {
    .${cls.GRID} { grid-template-columns: 1fr; }
  }

  .${cls.FIELD} { display: flex; flex-direction: column; gap: 6px; min-width: 0; }

  .${cls.LABEL} {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: .07em;
    color: ${vars.TEXT3.asVar()};
  }

  .${cls.DOT} { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; background: currentColor; }
  .${cls.HEADER} { color: ${vars.BLUE.asVar()}; }
  .${cls.PAYLOAD} { color: ${vars.AMBER.asVar()}; }
  .${cls.SIGNATURE} { color: ${vars.GREEN.asVar()}; }

  .${cls.INPUT} {
    width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    font-family: ${MONO};
    font-size: 12px;
    line-height: 1.7;
    color: ${vars.TEXT.asVar()};
    background: ${vars.BG.asVar()};
    border: 1px solid ${vars.BORDER.asVar()};
    border-radius: ${RADIUS_SM};
    outline: none;
    resize: vertical;
    transition: border-color .15s;
  }

  .${cls.INPUT}:focus { border-color: ${vars.BLUE.asVar()}; }

  .${cls.BUTTONS} { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }

  .${cls.BUTTON} {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 8px 18px;
    font-family: ${SANS};
    font-size: 13px;
    font-weight: 500;
    color: ${vars.TEXT2.asVar()};
    background: transparent;
    border: 1px solid ${vars.BORDER2.asVar()};
    border-radius: ${RADIUS_SM};
    cursor: pointer;
    transition: .15s;
  }

  .${cls.BUTTON}:hover { color: ${vars.TEXT.asVar()}; }

  .${cls.BUTTON}.${cls.SUBMIT} { color: #fff; background: ${vars.BLUE.asVar()}; border-color: transparent; }
  .${cls.BUTTON}.${cls.SUBMIT}:hover { filter: brightness(1.1); }
  .${cls.BUTTON}.${cls.SUBMIT}:disabled { opacity: .4; cursor: not-allowed; }

  .${cls.BUTTON}.${cls.COPY} { margin-left: auto; padding: 2px 6px; font-size: 11px; border: none; }

  .${cls.SPINNER} {
    display: none;
    width: 13px;
    height: 13px;
    box-sizing: border-box;
    border: 2px solid rgba(255,255,255,.25);
    border-top-color: #fff;
    border-radius: 50%;
    animation: ${spin} .6s linear infinite;
  }

  .${cls.LOADING} .${cls.SPINNER} { display: block; }

  @keyframes ${spin} { to { transform: rotate(360deg); } }

  .${cls.RESULTS} { display: none; }
  .${cls.RESULTS}.${cls.ACTIVE} { display: block; }

  .${cls.OUTPUT} {
    min-height: 60px;
    max-height: 480px;
    overflow-y: auto;
    box-sizing: border-box;
    padding: 12px 14px;
    font-size: 13px;
    line-height: 1.7;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    color: ${vars.TEXT.asVar()};
    background: ${vars.BG.asVar()};
    border: 1px solid ${vars.BORDER.asVar()};
    border-radius: ${RADIUS_SM};
  }

  .${cls.OUTPUT}.${cls.CODE} { font-family: ${MONO}; font-size: 12px; }

  .${cls.STATUS} {
    padding: 10px 14px;
    font-size: 13px;
    font-weight: 500;
    color: ${vars.TEXT2.asVar()};
    background: ${vars.BG3.asVar()};
    border: 1px solid ${vars.BORDER.asVar()};
    border-radius: ${RADIUS_SM};
  }

  .${cls.STATUS}.${cls.VALID} { color: ${vars.GREEN.asVar()}; background: ${vars.GREEN_DIM.asVar()}; }
  .${cls.STATUS}.${cls.INVALID} { color: ${vars.RED.asVar()}; background: ${vars.RED_DIM.asVar()}; }
  .${cls.STATUS}.${cls.WARN} { color: ${vars.AMBER.asVar()}; background: ${vars.AMBER_DIM.asVar()}; }
  `);

  return { cls, css };
}

} // namespace JwtPanel
