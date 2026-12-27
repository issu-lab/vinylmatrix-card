import { css } from "lit";
export const playlistStyles=css`
  :host { display:block; min-width:0; color:var(--ink); font:inherit; }
  * { box-sizing:border-box; }
  :host(:not([open]):not([starting])) { display:none; }
  button,input,select { font:inherit; color:var(--ink); min-width:0; }
  button { cursor:pointer; border:1px solid var(--line); border-radius:8px; padding:8px 12px; background:transparent; min-height:36px; }
  button:hover:enabled { background:color-mix(in srgb,var(--ink),transparent 92%); }
  button:disabled { opacity:.45; cursor:default; }
  button:focus-visible,input:focus-visible,select:focus-visible { outline:2px solid var(--ink); outline-offset:2px; }
  svg { width:18px; height:18px; flex:none; fill:none; stroke:currentColor; stroke-width:1.7; }
  .panel { margin:0; padding:12px; border:1px solid var(--line); border-radius:10px; background:var(--surface); }
  h3 { margin:0 0 12px; font-size:14px; font-weight:600; }
  label { display:block; font-size:12px; color:var(--muted); margin-bottom:5px; }
  select,input { width:100%; border:1px solid var(--line); background:var(--surface); border-radius:6px; padding:8px; min-height:36px; font-size:13px; }
  form { display:flex; gap:6px; margin-top:10px; }
  form input { flex:1; }
  form button { display:grid; place-items:center; padding:8px; min-width:36px; }
  .hint,.status { font-size:12px; line-height:1.45; color:var(--muted); margin:9px 0; overflow-wrap:anywhere; }
  .error { color:var(--ink); }
  ul { list-style:none; padding:0; margin:10px 0 0; max-height:260px; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:var(--muted) var(--surface); }
  li+li { margin-top:5px; }
  .playlist { display:flex; align-items:center; gap:10px; width:100%; text-align:left; border-radius:6px; padding:7px; }
  .art { display:grid; place-items:center; flex:none; width:34px; height:34px; border-radius:4px; overflow:hidden; background:color-mix(in srgb,var(--ink),transparent 92%); }
  .art img { width:100%; height:100%; object-fit:cover; }
  .name { flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:13px; }
  .play { width:14px; height:14px; }
  .tabs { display:flex; gap:4px; overflow-x:auto; margin:12px 0 0; scrollbar-width:thin; }
  .tabs button { flex:none; border-color:transparent; border-radius:5px; font-size:12px; padding:8px 10px; white-space:nowrap; }
  .tabs button[aria-selected="true"] { border-color:var(--line); background:color-mix(in srgb,var(--ink),transparent 90%); font-weight:600; }
  .scope { display:flex; align-items:center; gap:8px; margin-top:8px; }
  .scope label { flex:none; margin:0; }
  .scope select { flex:1; font-size:12px; }
  .detail { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin:10px 0; }
  .detail h4 { flex:1; min-width:80px; margin:0; font-size:13px; overflow-wrap:anywhere; }
  .detail button { font-size:12px; }
  .text { flex:1; min-width:0; }
  .name,.subtitle { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .subtitle { font-size:11px; color:var(--muted); margin-top:3px; }
  .more,.retry { margin-top:10px; font-size:12px; }
`;
