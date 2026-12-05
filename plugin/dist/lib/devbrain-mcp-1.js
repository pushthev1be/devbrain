'use strict';

const devbrainMcp2 = require('./devbrain-mcp-2.js');
const devbrainCore1 = require('./devbrain-core-1.js');
const crypto = require('crypto');

var distExports = devbrainCore1.requireDist();

const ICON_PATHS = {
  "search": '<path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" />',
  "plus": '<path d="M5 12h14" /> <path d="M12 5v14" />',
  "list": '<path d="M3 5h.01" /> <path d="M3 12h.01" /> <path d="M3 19h.01" /> <path d="M8 5h13" /> <path d="M8 12h13" /> <path d="M8 19h13" />',
  "flask": '<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" /> <path d="M6.453 15h11.094" /> <path d="M8.5 2h7" />',
  "file": '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M10 9H8" /> <path d="M16 13H8" /> <path d="M16 17H8" />',
  "eye-off": '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" /> <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /> <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /> <path d="m2 2 20 20" />',
  "globe": '<circle cx="12" cy="12" r="10" /> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /> <path d="M2 12h20" />',
  "pencil": '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> <path d="m15 5 4 4" />',
  "archive": '<rect width="20" height="5" x="2" y="3" rx="1" /> <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /> <path d="M10 12h4" />',
  "network": '<rect x="16" y="16" width="6" height="6" rx="1" /> <rect x="2" y="16" width="6" height="6" rx="1" /> <rect x="9" y="2" width="6" height="6" rx="1" /> <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" /> <path d="M12 12V8" />',
  "folder": '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />',
  "panel": '<rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M9 3v18" />',
  "chevron": '<path d="m6 9 6 6 6-6" />',
  "clock": '<circle cx="12" cy="12" r="10" /> <path d="M12 6v6l4 2" />',
  "alert": '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /> <path d="M12 9v4" /> <path d="M12 17h.01" />',
  "check": '<path d="M20 6 9 17l-5-5" />'
};

const LOGO_MARK = '<path d="M7 16.4 12.6 6.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M12.6 6.2 18 15.8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M7 16.4 18 15.8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="6.8" cy="16.6" r="3.2" fill="currentColor"/><circle cx="12.7" cy="6" r="2.2" fill="currentColor"/><circle cx="18.2" cy="15.8" r="2.2" fill="currentColor"/>';
const BRAND_COLOR = "#d4a053";
function logoSvg(color = BRAND_COLOR, size = 24) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" color="${color}">${LOGO_MARK}</svg>`;
}
function faviconDataUri(color = BRAND_COLOR) {
  const svg = logoSvg(color, 32).replace(/#/g, "%23").replace(/"/g, "'").replace(/</g, "%3C").replace(/>/g, "%3E");
  return `data:image/svg+xml,${svg}`;
}

const HTML_DASHBOARD = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DevBrain &mdash; Developer Memory</title>
  <link rel="icon" href="${faviconDataUri()}">
  <style>
    :root {
      /* \u2500\u2500 neutrals \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
         Nine steps, and nothing outside them. Most interfaces that read as
         amateur are not badly designed so much as inconsistent: eleven nearly
         identical greys, each chosen in the moment. */
      --bg: #0f0f11; --surface: #161618; --surface2: #1d1d20;
      --border: #26262b; --border2: #33333a;
      --text: #ececf0; --text2: #9f9fa9; --text3: #6a6a74;

      /* \u2500\u2500 colour with a job \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
         Each of these means exactly one thing, which is the only way colour
         carries meaning at all. Previously one amber did six jobs \u2014 brand,
         primary action, active tab, focus ring, warning, and a graph edge
         kind \u2014 so it had stopped signalling any of them.

         --accent  interactive: focus, selection, the active tab
         --warn    needs attention, and nothing else
         --brand   the logo mark, and nothing else */
      --accent: #6d7cf0;
      --accent-soft: rgba(109, 124, 240, .14);
      --warn: #d4a053;
      --warn-dim: rgba(212, 160, 83, .10);
      --brand: #d4a053;

      /* Entry types. Desaturated on purpose: these are a data encoding read
         forty rows at a time, not highlights. */
      --t-red: #c97070; --t-green: #5aa37e; --t-blue: #6f93c9;
      --t-purple: #8d85c4; --t-cyan: #5d96a8; --t-amber: #b99a5c;
      /* Older names, still referenced by the graph and badges. */
      --green: var(--t-green); --red: var(--t-red); --yellow: var(--t-amber);
      --purple: var(--t-purple); --cyan: var(--t-cyan); --blue: var(--t-blue);

      /* \u2500\u2500 type \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
         System stacks, deliberately. A webfont on a locally served tool buys
         a little character and costs a network round trip, a flash of
         unstyled text, and working offline. Segoe UI Variable is picked up on
         Windows 11 and Cascadia ships with the terminal. */
      --ui: ui-sans-serif, system-ui, -apple-system, 'Segoe UI Variable Text',
            'Segoe UI', Inter, Roboto, 'Helvetica Neue', Arial, sans-serif;
      --mono: ui-monospace, 'Cascadia Code', 'Cascadia Mono', 'SF Mono',
              'JetBrains Mono', Consolas, monospace;

      --t-xs: 10.5px; --t-sm: 11.5px; --t-base: 12.5px;
      --t-md: 13.5px; --t-lg: 16px;   --t-xl: 21px;

      /* \u2500\u2500 space \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
         A 4px grid. Every margin and padding below is one of these. */
      --s1: 4px; --s2: 8px; --s3: 12px; --s4: 16px; --s5: 24px; --s6: 32px;

      --r1: 5px; --r2: 7px; --r3: 10px;
      /* Short and eased out. Longer reads as sluggish, linear as mechanical. */
      --fast: 120ms cubic-bezier(.4, 0, .2, 1);
      --med: 200ms cubic-bezier(.4, 0, .2, 1);

      --sidebar: #141416;
      --sidebar-foreground: #c4c4cc;
      --sidebar-accent: #1f1f23;
      --sidebar-accent-foreground: #f0f0f4;
      --sidebar-border: #26262b;
      --sidebar-ring: var(--accent);
      --sidebar-width: 13.5rem;
      --sidebar-width-icon: 3.25rem;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0; background: var(--bg); color: var(--text);
      font-family: var(--ui); font-size: var(--t-md); line-height: 1.5;
      -webkit-font-smoothing: antialiased;
      /* Digits of equal width, so the shown-and-caught column and the stat
         cards line up instead of shuffling as the numbers change. */
      font-variant-numeric: tabular-nums;
    }
    ::selection { background: var(--accent-soft); }
    :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

    .topbar { display: flex; align-items: center; gap: 10px; padding: 8px 14px; background: var(--surface); border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 20; }
    .brand { font-family: var(--mono); font-size: 13px; color: var(--text2); }
    .spacer { flex: 1; }
    .badge { font-family: var(--mono); font-size: 11px; padding: 2px 8px; border: 1px solid var(--border2); border-radius: 3px; color: var(--text3); }
    .badge.ok { color: var(--green); border-color: var(--green); }
    .badge.bad { color: var(--red); border-color: var(--red); }

    /* \u2500\u2500 sidebar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
       Ported from shadcn/ui's Sidebar: the same composition (header, content,
       group with a label, menu, menu button, badge, footer, rail), the same
       --sidebar-* theming contract, collapse-to-icon, and Ctrl/Cmd+B.
       Written in plain CSS because this dashboard is one served string with no
       React, Tailwind or build step \u2014 so the component itself cannot be
       installed, only its structure and behaviour.
       The open/collapsed state lives in a data attribute on <body>, which is
       what shadcn's SidebarProvider does with a wrapper div, so these rules
       read the way its group-data-[state=...] selectors do. */
    .layout { display: grid; grid-template-columns: var(--sidebar-width) 1fr; min-height: 100vh; }

    /* Sticky and exactly one viewport tall, as shadcn's panel is, so the header
       and footer stay put and only .sidebar-content scrolls. Left to stretch,
       the panel grows with the page and its footer ends up far below the fold. */
    .sidebar { position: sticky; top: 0; height: 100vh; display: flex; flex-direction: column; background: var(--sidebar); color: var(--sidebar-foreground); border-right: 1px solid var(--sidebar-border); overflow: hidden; }
    .sidebar-header { flex: 0 0 auto; padding: 9px 12px; border-bottom: 1px solid var(--sidebar-border); }
    .sidebar-content { flex: 1 1 auto; overflow-y: auto; overflow-x: hidden; padding: 4px 0; }
    .sidebar-footer { flex: 0 0 auto; padding: 9px 12px; border-top: 1px solid var(--sidebar-border); }

    .sidebar-group { display: flex; flex-direction: column; padding: 4px 0; }
    .sidebar-group-label { font-size: 10px; text-transform: uppercase; letter-spacing: .1em; color: var(--text3); padding: 7px 14px 4px; white-space: nowrap; }
    .sidebar-menu { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
    .sidebar-menu-item { position: relative; }
    .sidebar-menu-button { display: flex; align-items: center; gap: 9px; width: 100%; text-align: left; background: none; border: none; border-left: 2px solid transparent; color: var(--sidebar-foreground); padding: 7px 12px; cursor: pointer; font-size: 13px; font-family: var(--ui); }
    .sidebar-menu-button:hover { background: var(--sidebar-accent); color: var(--sidebar-accent-foreground); }
    .sidebar-menu-button:focus-visible { outline: 2px solid var(--sidebar-ring); outline-offset: -2px; }
    .sidebar-menu-button[data-active="true"] { background: var(--sidebar-accent); color: var(--sidebar-accent-foreground); border-left-color: var(--accent); }
    .sidebar-menu-label { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .sidebar-menu-badge { font-family: var(--mono); font-size: 11px; color: var(--text3); }

    /* Every row carries an icon, because that is all a collapsed panel can
       show. A project has no icon of its own, so it gets a monogram. */
    .sidebar-icon { flex: 0 0 20px; width: 20px; height: 20px; display: grid; place-items: center; font-family: var(--mono); font-size: 10px; text-transform: uppercase; color: var(--text2); border: 1px solid var(--border2); border-radius: 3px; }
    .sidebar-icon svg { width: 13px; height: 13px; }
    .sidebar-menu-button[data-active="true"] .sidebar-icon { color: var(--sidebar-accent-foreground); border-color: var(--accent); }
    .sidebar-brand { display: flex; align-items: center; gap: 9px; font-family: var(--mono); font-size: 12px; color: var(--text2); }

    /* The rail: the thin strip on the panel's edge that toggles it. */
    .sidebar-rail { position: absolute; top: 0; bottom: 0; right: 0; width: 8px; padding: 0; border: none; background: transparent; cursor: ew-resize; }
    .sidebar-rail:hover { background: var(--sidebar-border); }
    .sidebar-rail:focus-visible { outline: 2px solid var(--sidebar-ring); outline-offset: -2px; }

    .sidebar-trigger { display: inline-grid; place-items: center; width: 28px; height: 28px; padding: 0; background: none; border: 1px solid transparent; border-radius: 4px; color: var(--text2); cursor: pointer; }
    .sidebar-trigger:hover { background: var(--surface2); color: var(--text); border-color: var(--border2); }
    .sidebar-trigger svg { width: 15px; height: 15px; }

    .sidebar-backdrop { display: none; position: fixed; inset: 41px 0 0 0; padding: 0; border: none; background: rgba(0, 0, 0, .5); z-index: 30; }

    /* Collapsed to icons. Desktop only: an overlay the user opened on purpose
       should show its labels, so these rules never apply on a narrow screen. */
    @media (min-width: 861px) {
      body[data-sidebar="collapsed"] .layout { grid-template-columns: var(--sidebar-width-icon) 1fr; }
      body[data-sidebar="collapsed"] .sidebar-menu-label,
      body[data-sidebar="collapsed"] .sidebar-menu-badge,
      body[data-sidebar="collapsed"] .sidebar-group-label,
      body[data-sidebar="collapsed"] .sidebar-collapse-hide { display: none; }
      body[data-sidebar="collapsed"] .sidebar-menu-button { justify-content: center; gap: 0; padding: 7px 0; }
      /* Collapsed, a project is just its folder. The stack row and the count
         have nowhere to go in a 52px rail and were spilling past its edge. */
      body[data-sidebar="collapsed"] .pstack-row,
      body[data-sidebar="collapsed"] .sidebar-menu-badge { display: none; }
      /* The toggle stays. A control that collapses the panel and then vanishes
         makes the action one-way, leaving only the hairline rail to undo it. */
      body[data-sidebar="collapsed"] .sidebar-toggle { position: static; margin: 0 auto; }
      body[data-sidebar="collapsed"] .sidebar-menu-button.proj { align-items: center; }
      body[data-sidebar="collapsed"] .proj-main { flex: 0 0 auto; }
      body[data-sidebar="collapsed"] .sidebar-brand,
      body[data-sidebar="collapsed"] .sidebar-footer { justify-content: center; }
      body[data-sidebar="collapsed"] .sidebar-header,
      body[data-sidebar="collapsed"] .sidebar-footer { padding-left: 0; padding-right: 0; text-align: center; }
    }

    .main { padding: 18px 22px 60px; overflow-x: hidden; }
    .phead h1 { margin: 0 0 4px; font-size: 20px; }
    .pmeta { color: var(--text2); font-size: 12px; font-family: var(--mono); margin-bottom: 14px; word-break: break-all; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
    .btn { background: var(--accent); border: none; color: #fff; padding: 7px 14px; border-radius: 4px; cursor: pointer; font-size: 13px; }
    .btn.ghost { background: transparent; border: 1px solid var(--border2); color: var(--text2); }
    .btn.ghost:hover { border-color: var(--accent); color: var(--text); }
    .btn.ghost.active { border-color: var(--accent); color: var(--text); background: var(--surface2); }
    .btn:disabled { opacity: .5; cursor: default; }

    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
    .toolbar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 18px; padding-bottom: 14px; border-bottom: 1px solid var(--border); }
    .tb-q { flex: 1 1 220px; min-width: 160px; padding: 6px 10px; font-size: 13px; }
    .tb-sel { flex: 0 0 auto; width: auto; padding: 6px 8px; font-size: 12px; }
    .tb-check { display: flex; align-items: center; gap: 5px; font-size: 12px; color: var(--text2); cursor: pointer; white-space: nowrap; }
    .tb-count { margin-left: auto; font-family: var(--mono); font-size: 11px; color: var(--text3); white-space: nowrap; }
    .chip { background: var(--surface2); border: 1px solid var(--border); color: var(--text2); padding: 4px 10px; border-radius: 12px; cursor: pointer; font-size: 12px; }
    .chip.active { border-color: var(--accent); color: var(--text); }
    .chip .n { font-family: var(--mono); color: var(--text3); margin-left: 5px; }

    .sec { margin-bottom: 26px; }
    .sec h2 { font-size: 14px; margin: 0 0 2px; }
    .sec .blurb { color: var(--text3); font-size: 12px; margin-bottom: 10px; }
    /* An entry is a closed row until you ask for it. Titles are written to be
       the symptom, so the title is the thing worth scanning; the detail is for
       the one entry you stopped on. Thirty-six entries opened at once is a wall
       nobody reads, which is the state this replaces. */
    .card { background: var(--surface); border: 1px solid var(--border); border-left: 2px solid var(--border2); border-radius: 4px; margin-bottom: 6px; }
    .card.superseded { opacity: .5; }
    .card > summary, .card > .chead { display: flex; align-items: baseline; gap: 9px; padding: 9px 12px; }
    .card > summary { cursor: pointer; list-style: none; }
    .card > summary::-webkit-details-marker { display: none; }
    .card > summary:hover { background: var(--surface2); }
    .card > summary:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
    .card[open] > summary { border-bottom: 1px solid var(--border); }
    .ctitle { flex: 1; font-size: 13px; font-weight: 600; line-height: 1.4; color: var(--text); }
    .cmark { font-family: var(--mono); font-size: 13px; color: var(--text3); }
    .card > summary .cmark::after { content: '+'; }
    .card[open] > summary .cmark::after { content: '-'; }
    .cdetail { padding: 10px 12px 11px; }

    /* The spine carries the type, so a section's shape is visible before
       reading a word of it. */
    .card.k-bug, .card.k-anti-pattern { border-left-color: var(--red); }
    .card.k-fix { border-left-color: var(--green); }
    .card.k-decision { border-left-color: var(--purple); }
    .card.k-architecture, .card.k-stack { border-left-color: var(--cyan); }
    .card.k-pattern, .card.k-lesson { border-left-color: var(--yellow); }

    .cmeta { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; font-family: var(--mono); font-size: 11px; color: var(--text3); }
    /* A fixed-width column on the right, so the eye can run down it rather
       than hunting for the number in a different place on every row. */
    .cstat { flex: 0 0 auto; min-width: 128px; text-align: right; font-family: var(--mono); font-size: 11px; color: var(--text3); }
    .caught { color: var(--green); }
    .caught.zero { color: var(--text3); }
    .cstat .shown, .cstat .sep { color: var(--text3); }
    .use { font-family: var(--mono); font-size: 11px; color: var(--text3); margin-top: 4px; }
    .use.none { color: var(--yellow); }
    .cbody { color: var(--text2); font-size: 13px; line-height: 1.5; white-space: pre-wrap; word-break: break-word; }
    .err { font-family: var(--mono); font-size: 11px; background: var(--surface2); border: 1px solid var(--border); padding: 6px 9px; border-radius: 3px; color: var(--yellow); margin-top: 7px; overflow-x: auto; }
    .arch { font-size: 12px; color: var(--purple); margin-top: 6px; }
    .tags { margin-top: 7px; display: flex; flex-wrap: wrap; gap: 5px; }
    .tag { font-family: var(--mono); font-size: 10px; background: var(--surface2); border: 1px solid var(--border); padding: 1px 6px; border-radius: 2px; color: var(--text3); }
    .t { font-family: var(--mono); font-size: 10px; padding: 1px 6px; border-radius: 2px; }
    .t-bug { background: rgba(212,95,95,.16); color: var(--red); }
    .t-fix { background: rgba(76,175,125,.16); color: var(--green); }
    .t-decision { background: rgba(155,127,212,.16); color: var(--purple); }
    .t-architecture { background: rgba(74,168,192,.16); color: var(--cyan); }
    .t-pattern, .t-lesson { background: rgba(212,167,47,.16); color: var(--yellow); }
    .t-anti-pattern { background: rgba(212,95,95,.22); color: var(--red); }
    .t-stack { background: rgba(74,168,192,.14); color: var(--cyan); }
    .t-note, .t-image { background: var(--surface2); color: var(--text3); }
    .conf-confirmed { color: var(--green); }
    .conf-corroborated { color: var(--yellow); }

    /* \u2500\u2500 the graph \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
       Time runs left to right and each entry type gets a lane, so a bug and the
       fix that closed it sit in different rows with a line between them: the
       point where it was fixed is a place on the picture rather than a date to
       compare. A force layout was tried first and read as a hairball \u2014 it
       showed that things connect, but never when, which is the whole question. */
    .gwrap { border: 1px solid var(--border); border-radius: 4px; background: var(--surface); overflow-x: auto; overflow-y: hidden; }
    .gwrap svg { display: block; }
    .glane { fill: var(--text3); font-family: var(--mono); font-size: 10px; text-transform: uppercase; }
    .gtick { stroke: var(--border); stroke-width: 1; }
    .gdate { fill: var(--text3); font-family: var(--mono); font-size: 9px; }
    .glanebg { fill: var(--surface2); opacity: .35; }
    .gedge { fill: none; stroke: var(--border2); stroke-width: 1.2; }
    /* Recorded edges are facts and drawn solid; inferred ones are DevBrain's
       guess and drawn dashed, so the picture never overstates what it knows. */
    .gedge.e-fixes { stroke: var(--green); stroke-width: 1.8; }
    .gedge.e-supersedes { stroke: var(--red); stroke-width: 1.6; }
    .gedge.e-sequence { stroke: var(--border2); stroke-dasharray: 2 3; }
    .gedge.e-same-error { stroke: var(--yellow); stroke-dasharray: 4 3; opacity: .75; }
    .gedge.e-same-cause { stroke: var(--purple); stroke-dasharray: 4 3; opacity: .75; }
    /* Weaker than a recorded edge, but still a line. Drawn in border grey at
       low opacity it was invisible against the surface, which is the same as
       not drawing it: the picture read as loose dots when nearly every entry
       in fact had a connection. */
    .gedge.e-related { stroke: var(--t-blue); stroke-dasharray: 3 3; opacity: .45; }
    .gedge.dim { opacity: .12; }
    .gnode { cursor: pointer; }
    .gnode circle { stroke: var(--bg); stroke-width: 1.5; }
    .gnode.n-bug circle, .gnode.n-anti-pattern circle { fill: var(--red); }
    .gnode.n-fix circle { fill: var(--green); }
    .gnode.n-decision circle { fill: var(--purple); }
    .gnode.n-architecture circle, .gnode.n-stack circle { fill: var(--cyan); }
    .gnode.n-pattern circle, .gnode.n-lesson circle { fill: var(--yellow); }
    .gnode.n-note circle, .gnode.n-image circle { fill: var(--text3); }
    /* A retracted entry stays on the picture: a correction is only readable
       next to the thing it corrected. */
    .gnode.retracted circle { opacity: .3; stroke-dasharray: 2 2; }
    .gnode.dim { opacity: .2; }
    .gnode[data-sel="true"] circle { stroke: var(--text); stroke-width: 2.5; }
    /* The travelling light, and the type badge it lights on arrival. */
    /* The light takes its line's colour, so it reads as the legend while it
       moves. Same tokens as .gedge below, so the two can never drift. */
    /* Coloured by its line but glowing, so it stays findable against a line of
       the same colour. One is visible at a time, so the filter costs nothing. */
    .gspark { fill: currentColor; color: var(--text2); filter: drop-shadow(0 0 4px currentColor); }
    .gspark.e-fixes { color: var(--green); }
    .gspark.e-supersedes { color: var(--red); }
    .gspark.e-sequence { color: var(--text2); }
    .gspark.e-same-error { color: var(--yellow); }
    .gspark.e-same-cause { color: var(--purple); }
    .gspark.e-related { color: var(--t-blue); }
    /* Brighter than the ambient light: these were asked for, not stumbled on. */
    .gspark.gfocus { filter: drop-shadow(0 0 7px currentColor); }
    .gbadge { font-family: var(--mono); font-size: 9px; font-weight: 700; text-anchor: middle; pointer-events: none; }
    .gbadge.dim { opacity: .12; }
    .gbadge.n-bug, .gbadge.n-anti-pattern { fill: var(--red); }
    .gbadge.n-fix { fill: var(--green); }
    .gbadge.n-decision { fill: var(--purple); }
    .gbadge.n-architecture, .gbadge.n-stack { fill: var(--cyan); }
    .gbadge.n-pattern, .gbadge.n-lesson { fill: var(--yellow); }
    .gbadge.n-note, .gbadge.n-image { fill: var(--text2); }
    /* Motion is the whole effect, so for a reader who has asked for less of it
       there is nothing to tone down \u2014 the pulses and their badges just go. */
    @media (prefers-reduced-motion: reduce) {
      .gspark, .gbadge { display: none; }
    }

    .glegend { display: flex; flex-wrap: wrap; gap: 12px; margin: 10px 0 0; font-family: var(--mono); font-size: 11px; color: var(--text3); }
    .glegend b { font-weight: normal; color: var(--text2); }
    .gkey { display: inline-flex; align-items: center; gap: 5px; }
    .gkey i { width: 16px; height: 0; border-top-width: 2px; border-top-style: solid; display: inline-block; }
    .gsel { margin-top: 12px; border: 1px solid var(--border); border-left: 2px solid var(--accent); border-radius: 4px; background: var(--surface); padding: 11px 13px; }
    .gsel h3 { margin: 0 0 6px; font-size: 14px; font-weight: 600; }
    .glinks { margin-top: 9px; display: grid; gap: 4px; }
    .glink { font-family: var(--mono); font-size: 11px; color: var(--text3); cursor: pointer; }
    .glink:hover { color: var(--text); }
    .glink b { color: var(--text2); font-weight: normal; }

    /* == sidebar brand, search and footer =================================== */
    .sidebar-brand { display: flex; align-items: center; gap: 9px; }
    /* Three nodes and the links between them \u2014 the graph view in miniature,
       so the mark says what the product is for. A monogram in a coloured
       square says only that someone needed a logo. */
    .sidebar-mark { flex: 0 0 24px; width: 24px; height: 24px; color: var(--brand); }
    .sidebar-mark svg { width: 24px; height: 24px; display: block; }
    .sidebar-brand-name { display: block; font-size: var(--t-md); font-weight: 600; letter-spacing: -.01em; color: var(--sidebar-accent-foreground); line-height: 1.25; }
    .sidebar-brand-sub { display: block; font-size: var(--t-xs); letter-spacing: .04em; color: var(--text3); line-height: 1.35; }
    /* One line, always. Wrapped onto two it stopped reading as a control and
       started reading as a paragraph with a border. */
    .sidebar-search { display: flex; align-items: center; gap: var(--s2); width: 100%; margin-top: var(--s3); padding: var(--s2) var(--s2); background: var(--surface2); border: 1px solid var(--border); border-radius: var(--r1); color: var(--text3); font-size: var(--t-base); font-family: inherit; cursor: pointer; text-align: left; white-space: nowrap; transition: border-color var(--fast), color var(--fast); }
    .sidebar-search > span:not(.sidebar-sicon) { flex: 1; overflow: hidden; text-overflow: ellipsis; }
    .sidebar-search:hover { border-color: var(--border2); color: var(--text2); }
    .sidebar-sicon { display: inline-flex; flex: 0 0 13px; }
    .sidebar-search svg { width: 13px; height: 13px; flex: 0 0 13px; }
    .sidebar-icon svg { width: 13px; height: 13px; }
    .sidebar-search span { flex: 1; }
    .sidebar-search kbd { font-family: var(--mono); font-size: 10px; color: var(--text3); border: 1px solid var(--border2); border-radius: 3px; padding: 0 4px; }
    /* The toggle sits above the brand: removing the topbar took the old
       trigger with it and left only the hairline rail, which nobody finds. A
       keyboard shortcut is not an affordance. */
    .sidebar-toggle { position: absolute; top: var(--s3); right: var(--s3); width: 24px; height: 24px; display: grid; place-items: center; padding: 0; background: none; border: 1px solid transparent; border-radius: var(--r1); color: var(--text3); cursor: pointer; }
    .sidebar-toggle:hover { color: var(--text); background: var(--surface2); border-color: var(--border); }
    .sidebar-toggle svg { width: 15px; height: 15px; }
    .sidebar-header { position: relative; }

    /* A project is two lines: what it is called, and what it is made of. */
    .sidebar-menu-button.proj { align-items: flex-start; }
    .proj-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
    .proj-top { display: flex; align-items: center; gap: var(--s2); min-width: 0; }
    .proj-top .sidebar-menu-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
    .pstack-row { display: flex; align-items: center; gap: 5px; }
    /* Dimmed until the project is the one being read: at full strength, five
       brand colours per row turn the panel into a sticker album. */
    .smark { display: inline-flex; width: 12px; height: 12px; opacity: .55; transition: opacity var(--fast); }
    .smark svg { width: 12px; height: 12px; display: block; }
    .sidebar-menu-button:hover .smark,
    .sidebar-menu-button[data-active="true"] .smark { opacity: 1; }

    .sfoot { display: flex; align-items: center; gap: 7px; font-family: var(--mono); font-size: 10px; color: var(--text3); line-height: 1.7; }
    .sfoot .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--text3); flex: 0 0 6px; }
    .sfoot.ok .dot { background: var(--green); }
    .sfoot.bad .dot { background: var(--red); }

    /* == project header ===================================================== */
    .phead2 { display: flex; align-items: flex-start; gap: 14px; flex-wrap: wrap; margin-bottom: 14px; }
    .phead2 h1 { margin: 0 0 var(--s2); font-size: var(--t-xl); font-weight: 600; letter-spacing: -.02em; }
    .pstack { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; font-family: var(--mono); font-size: 11px; color: var(--text3); }
    .pchip { border: 1px solid var(--border2); border-radius: 4px; padding: 1px 7px; color: var(--text2); }
    .pactions { margin-left: auto; display: flex; gap: 8px; flex-wrap: wrap; }
    .btn2 { display: inline-flex; align-items: center; gap: 6px; background: var(--surface2); border: 1px solid var(--border2); color: var(--text2); padding: 6px 12px; border-radius: 6px; font-size: 12px; font-family: inherit; cursor: pointer; }
    .btn2 { transition: background var(--fast), border-color var(--fast), color var(--fast); }
    .btn2:hover { border-color: var(--text3); color: var(--text); }
    .btn2 svg { width: 13px; height: 13px; }
    /* Near-white rather than coloured. A primary button earns its emphasis from
       contrast and from being the only one on screen, not from hue \u2014 and a
       brand colour spent here is a brand colour that cannot mean anything
       else. */
    .btn2.primary { background: var(--text); border-color: var(--text); color: var(--bg); font-weight: 550; }
    .btn2.primary:hover { background: #fff; border-color: #fff; color: var(--bg); }

    /* == the four cards ======================================================
       Side by side on purpose. "39 entries" is only good news next to "1 has
       ever caught a failure", and apart they read as four unrelated numbers. */
    .cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--s3); margin-bottom: var(--s5); }
    .card2 { border: 1px solid var(--border); border-radius: var(--r2); background: var(--surface); padding: var(--s3) var(--s4); }
    /* The one that should bother you if it is large. */
    .card2.warn { border-color: rgba(212, 160, 83, .3); background: var(--warn-dim); }
    .card2 .k { font-size: var(--t-sm); color: var(--text3); margin-bottom: var(--s2); letter-spacing: .01em; }
    .card2.warn .k { color: var(--warn); }
    .card2 .v { font-size: var(--t-xl); font-weight: 600; line-height: 1.15; letter-spacing: -.02em; }
    .card2 .v small { font-size: 11px; font-weight: 400; color: var(--text3); margin-left: 6px; }
    .card2.warn .v { color: var(--warn); }

    /* == tabs ================================================================ */
    .tabs { display: flex; gap: 2px; border-bottom: 1px solid var(--border); margin-bottom: 14px; overflow-x: auto; }
    .tab { background: none; border: none; border-bottom: 2px solid transparent; color: var(--text3); padding: 8px 11px; font-size: 13px; font-family: inherit; cursor: pointer; white-space: nowrap; margin-bottom: -1px; }
    .tab:hover { color: var(--text2); }
    .tab.active { color: var(--text); border-bottom-color: var(--accent); }
    .tab .n { font-family: var(--mono); font-size: 11px; color: var(--text3); margin-left: 5px; }

    /* == filter toolbar ====================================================== */
    .tb2 { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-bottom: 10px; }
    .fwrap { position: relative; flex: 1 1 260px; min-width: 190px; display: flex; align-items: center; }
    .fwrap > svg { position: absolute; left: 10px; width: 13px; height: 13px; color: var(--text3); pointer-events: none; }
    .fin { width: 100%; background: var(--surface2); border: 1px solid var(--border); color: var(--text); padding: 7px 30px 7px 29px; border-radius: 6px; font-size: 12.5px; font-family: inherit; }
    .fin:focus { outline: none; border-color: var(--accent); }
    .fwrap kbd { position: absolute; right: 8px; font-family: var(--mono); font-size: 10px; color: var(--text3); border: 1px solid var(--border2); border-radius: 3px; padding: 0 4px; pointer-events: none; }
    .seg { display: inline-flex; border: 1px solid var(--border); border-radius: 6px; overflow: hidden; }
    .seg button { background: var(--surface2); border: none; border-right: 1px solid var(--border); color: var(--text3); padding: 6px 13px; font-size: 12px; font-family: inherit; cursor: pointer; }
    .seg button:last-child { border-right: none; }
    .seg button.on { background: var(--border); color: var(--text); }
    .tgl { display: inline-flex; align-items: center; gap: 6px; background: var(--surface2); border: 1px solid var(--border); color: var(--text3); padding: 6px 12px; border-radius: 6px; font-size: 12px; font-family: inherit; cursor: pointer; }
    .tgl:hover { border-color: var(--border2); }
    .tgl.on { border-color: var(--accent); color: var(--accent); }
    .tgl svg { width: 12px; height: 12px; }
    .sel2 { background: var(--surface2); border: 1px solid var(--border); color: var(--text2); padding: 6px 10px; border-radius: 6px; font-size: 12px; font-family: inherit; cursor: pointer; }
    .sel2:focus { outline: none; border-color: var(--accent); }

    /* == master-detail =======================================================
       The list stays on screen while an entry is read. Collapsible cards made
       that impossible: opening one pushed every other row down the page, so
       comparing two entries meant losing your place in the list. */
    .md { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 0; border-top: 1px solid var(--border); }
    .mdlist { min-width: 0; padding-right: 14px; }
    .lhead { display: flex; align-items: center; gap: 10px; padding: 8px 2px; font-family: var(--mono); font-size: 10.5px; color: var(--text3); border-bottom: 1px solid var(--border); text-transform: lowercase; }
    .lhead .lh-t { flex: 1; }
    .lhead .lh-s { flex: 0 0 118px; }
    .lhead .lh-a { flex: 0 0 42px; text-align: right; }
    .lhead .lh-c { flex: 0 0 56px; text-align: right; }

    .erow { display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 8px 8px 7px; background: none; border: none; border-left: 2px solid transparent; border-radius: 5px; color: inherit; font-family: inherit; font-size: 13px; text-align: left; cursor: pointer; }
    .erow { transition: background var(--fast), border-color var(--fast); }
    .erow:hover { background: var(--surface); }
    .erow[data-sel="true"] { background: var(--surface2); border-left-color: var(--accent); }
    .erow .et { flex: 0 0 38px; font-family: var(--mono); font-size: 9.5px; font-weight: 700; letter-spacing: .05em; }
    .erow .eti { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--text); }
    .erow[data-retracted="true"] .eti { color: var(--text3); text-decoration: line-through; }
    .erow .esrc { flex: 0 0 118px; display: flex; gap: 7px; font-family: var(--mono); font-size: 10.5px; color: var(--text3); }
    .erow .eage { flex: 0 0 42px; white-space: nowrap; text-align: right; font-family: var(--mono); font-size: 10.5px; color: var(--text3); }
    .erow .ecnt { flex: 0 0 56px; text-align: right; font-family: var(--mono); font-size: 10.5px; color: var(--text3); }
    .erow .ecnt b { font-weight: 400; }
    .erow .ecnt .hit { color: var(--green); }
    .et-bug, .et-anti-pattern { color: var(--red); }
    .et-fix { color: var(--blue); }
    .et-decision { color: var(--purple); }
    .et-architecture, .et-stack { color: var(--cyan); }
    .et-pattern, .et-lesson { color: var(--yellow); }
    .et-note, .et-image { color: var(--text3); }

    .keys { display: flex; gap: 14px; flex-wrap: wrap; padding: 11px 2px 0; margin-top: 8px; border-top: 1px solid var(--border); font-family: var(--mono); font-size: 10.5px; color: var(--text3); }
    .keys b { color: var(--text2); font-weight: 400; border: 1px solid var(--border2); border-radius: 3px; padding: 0 4px; margin-right: 4px; }

    /* == detail pane ========================================================= */
    .mddet { border-left: 1px solid var(--border); padding: 0 0 0 16px; min-width: 0; }
    .mdsticky { position: sticky; top: 14px; display: flex; flex-direction: column; max-height: calc(100vh - 40px); }
    .dbadges { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-family: var(--mono); font-size: 10.5px; color: var(--text3); padding-top: 10px; }
    .dpill { border-radius: 3px; padding: 1px 6px; font-weight: 700; letter-spacing: .05em; }
    .dvia { border: 1px solid var(--border2); border-radius: 3px; padding: 1px 6px; color: var(--text2); }
    .dtitle { margin: var(--s3) 0 0; font-size: var(--t-lg); font-weight: 600; line-height: 1.35; letter-spacing: -.01em; }
    .dtabs { display: flex; gap: 2px; border-bottom: 1px solid var(--border); margin: 12px 0 0; }
    .dtab { background: none; border: none; border-bottom: 2px solid transparent; color: var(--text3); padding: 7px 9px; font-size: 12px; font-family: inherit; cursor: pointer; margin-bottom: -1px; white-space: nowrap; }
    .dtab:hover { color: var(--text2); }
    .dtab.active { color: var(--text); border-bottom-color: var(--accent); }
    .dbody { flex: 1; overflow-y: auto; padding: 14px 2px 14px 0; }
    .dsec { font-family: var(--mono); font-size: 10px; text-transform: uppercase; letter-spacing: .09em; color: var(--text3); margin: 0 0 6px; }
    .dsec + .dtext { margin: 0 0 15px; }
    /* Capped for reading. Past about 70 characters the eye loses the start of
       the next line, and entry bodies are the only real prose here. */
    .dtext { color: var(--text2); font-size: var(--t-md); line-height: 1.65; max-width: 68ch; white-space: pre-wrap; word-break: break-word; }
    .derr { font-family: var(--mono); font-size: 11px; background: #0f0f0f; border: 1px solid var(--border); border-radius: 5px; padding: 8px 10px; color: var(--yellow); margin: 0 0 15px; overflow-x: auto; white-space: pre-wrap; word-break: break-word; }
    .dtags { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 4px; }
    .dtag { font-family: var(--mono); font-size: 10px; color: var(--text3); }
    .dfoot { flex: 0 0 auto; display: flex; gap: 7px; flex-wrap: wrap; padding: 11px 0 2px; border-top: 1px solid var(--border); }
    .dfoot .btn2 { padding: 5px 11px; font-size: 11.5px; }
    .dfoot .danger:hover { border-color: var(--red); color: var(--red); }
    .dnone { color: var(--text3); font-family: var(--mono); font-size: 12px; padding: 40px 0; text-align: center; }

    /* == recall log ========================================================== */
    .rlog { display: grid; gap: 8px; }
    .rrow { border: 1px solid var(--border); border-left: 2px solid var(--green); border-radius: 5px; padding: 7px 9px; background: var(--surface); }
    .rrow .rwhen { font-family: var(--mono); font-size: 10px; color: var(--text3); margin-bottom: 3px; }
    .rrow .rq { font-family: var(--mono); font-size: 11px; color: var(--text2); word-break: break-word; }

    /* == recall tester ======================================================= */
    .rt { max-width: 720px; }
    .rt textarea.in { width: 100%; min-height: 96px; }
    .rthits { display: grid; gap: 8px; margin-top: 14px; }
    .rthit { border: 1px solid var(--border); border-left: 2px solid var(--accent); border-radius: 6px; background: var(--surface); padding: 10px 12px; }
    .rthit .rth { display: flex; align-items: baseline; gap: 8px; font-family: var(--mono); font-size: 10.5px; color: var(--text3); margin-bottom: 4px; }
    .rthit .rtt { font-size: 13px; color: var(--text); }

    .empty { color: var(--text3); font-family: var(--mono); font-size: 12px; padding: 22px 0; }
    .fail { color: var(--red); font-family: var(--mono); font-size: 12px; padding: 12px 0; }
    .row { display: flex; gap: 8px; margin-bottom: 14px; flex-wrap: wrap; }
    .in { flex: 1; min-width: 180px; background: var(--surface2); border: 1px solid var(--border2); color: var(--text); padding: 8px 11px; border-radius: 4px; font-size: 13px; font-family: inherit; }
    .in:focus { outline: none; border-color: var(--accent); }
    textarea.in { min-height: 110px; resize: vertical; }
    label.fl { display: block; font-size: 11px; color: var(--text3); margin-bottom: 4px; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
    .full { grid-column: 1 / -1; }
    pre.ctx { background: var(--surface); border: 1px solid var(--border); padding: 12px; border-radius: 4px; font-family: var(--mono); font-size: 12px; white-space: pre-wrap; word-break: break-word; max-height: 60vh; overflow-y: auto; }
    .supersede-btn { margin-top: 8px; background: transparent; border: 1px solid var(--border); color: var(--text3); padding: 3px 10px; font-size: 11px; font-family: var(--mono); cursor: pointer; border-radius: 3px; }
    .supersede-btn:hover { border-color: var(--red); color: var(--red); }
    .toast { position: fixed; bottom: 18px; left: 50%; transform: translateX(-50%); background: var(--surface2); border: 1px solid var(--border2); padding: 9px 16px; border-radius: 4px; font-size: 13px; opacity: 0; pointer-events: none; transition: opacity .2s; z-index: 50; }
    .toast.show { opacity: 1; }

    /* Offcanvas below this width: the panel slides over the page instead of
       taking a column from it, and a backdrop closes it. */
    @media (max-width: 860px) {
      .layout { grid-template-columns: 1fr; }
      .sidebar { position: fixed; top: 0; bottom: 0; left: 0; width: var(--sidebar-width); z-index: 40; transform: translateX(-100%); transition: transform .18s ease; }
      .sidebar.open { transform: translateX(0); }
      .sidebar-rail { display: none; }
      .sidebar-backdrop.open { display: block; }
      .main { padding: 14px 14px 60px; }
      .grid2 { grid-template-columns: 1fr; }
      .cards { grid-template-columns: 1fr 1fr; }
      /* Stacked, with the detail above the list: a pane 360px wide has nowhere
         to go on a phone, and the entry just chosen is what you want to read. */
      .md { grid-template-columns: 1fr; }
      .mdlist { padding-right: 0; }
      .mddet { border-left: none; border-bottom: 1px solid var(--border); padding: 0 0 14px; margin-bottom: 14px; order: -1; }
      .mdsticky { position: static; max-height: none; }
    }
  </style>
</head>
<body>
  <div class="layout">
    <aside class="sidebar" id="sidebar" data-collapsible="icon">
      <div class="sidebar-header">
        <button class="sidebar-toggle" data-act="toggle-sidebar" title="Toggle sidebar (Ctrl+B)" aria-label="Toggle sidebar" data-icon="panel"></button>
        <div class="sidebar-brand">
          <span class="sidebar-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">${LOGO_MARK}</svg>
          </span>
          <span class="sidebar-collapse-hide">
            <span class="sidebar-brand-name">devbrain</span>
            <span class="sidebar-brand-sub">developer memory</span>
          </span>
        </div>
        <button class="sidebar-search" data-view="search" title="Search all projects">
          <span class="sidebar-sicon"></span>
          <span class="sidebar-collapse-hide">Search</span>
          <kbd class="sidebar-collapse-hide">&#8984;K</kbd>
        </button>
      </div>

      <div class="sidebar-content">
        <div class="sidebar-group">
          <div class="sidebar-group-label">Workspace</div>
          <ul class="sidebar-menu">
            <li class="sidebar-menu-item">
              <button class="sidebar-menu-button" data-view="entries" data-active="true" title="Entries">
                <span class="sidebar-icon" data-icon="list"></span>
                <span class="sidebar-menu-label">Entries</span>
              </button>
            </li>
            <li class="sidebar-menu-item">
              <button class="sidebar-menu-button" data-view="recall" title="Test what memory answers for a failure">
                <span class="sidebar-icon" data-icon="flask"></span>
                <span class="sidebar-menu-label">Recall tester</span>
              </button>
            </li>
          </ul>
        </div>

        <div class="sidebar-group">
          <div class="sidebar-group-label">Projects</div>
          <ul class="sidebar-menu" id="project-list">
            <li class="sidebar-menu-item"><div class="empty sidebar-collapse-hide" style="padding:8px 14px">loading&hellip;</div></li>
          </ul>
        </div>
      </div>

      <div class="sidebar-footer">
        <div class="sfoot" id="storage-badge"><i class="dot"></i><span>checking&hellip;</span></div>
        <div class="sfoot" id="search-badge"><i class="dot"></i><span>search</span></div>
      </div>

      <button class="sidebar-rail" data-act="toggle-sidebar" title="Toggle sidebar (Ctrl+B)" aria-label="Toggle sidebar"></button>
    </aside>

    <main class="main" id="main">
      <div class="empty">loading&hellip;</div>
    </main>
  </div>

  <button class="sidebar-backdrop" id="sidebar-backdrop" data-act="close-sidebar" aria-label="Close sidebar"></button>

  <div class="toast" id="toast"></div>

  <script>
    var STATE = {
      projects: [], projectId: null, view: 'project', section: 'all', dossier: null,
      // Filters apply to the loaded project, client side \u2014 the whole record is
      // already here, so narrowing it should not cost a round trip.
      q: '', sort: 'newest', origin: 'all', kind: 'all', neverOnly: false,
      // The row open in the detail pane, and which of its tabs is showing.
      sel: null, dtab: 'entry',
    };
    var TYPES = ${JSON.stringify(distExports.ENTRY_TYPES.map((t) => ({ type: t.type, hint: t.hint })))};

    function esc(s) {
      return String(s == null ? '' : s)
        .split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;')
        .split('"').join('&quot;');
    }
    function el(id) { return document.getElementById(id); }
    function toast(msg) {
      var t = el('toast'); t.textContent = msg; t.classList.add('show');
      setTimeout(function () { t.classList.remove('show'); }, 2600);
    }
    function fail(msg, detail) {
      return '<div class="fail">' + esc(msg) + (detail ? ' &mdash; ' + esc(detail) : '') + '</div>';
    }

    // When the server runs with DEVBRAIN_TOKEN, open the dashboard as
    // /#token=<value>. The fragment never reaches the server or its logs; it is
    // moved into sessionStorage and cleared from the address bar at once.
    var apiToken = (function () {
      var m = /[#&]token=([^&]+)/.exec(location.hash);
      try {
        if (m) {
          sessionStorage.setItem('devbrain-token', decodeURIComponent(m[1]));
          history.replaceState(null, '', location.pathname + location.search);
        }
        return sessionStorage.getItem('devbrain-token') || '';
      } catch (e) { return m ? decodeURIComponent(m[1]) : ''; }
    })();

    async function getJSON(url, opts) {
      opts = opts || {};
      if (apiToken) {
        var h = opts.headers || {};
        h['Authorization'] = 'Bearer ' + apiToken;
        opts.headers = h;
      }
      var r = await fetch(url, opts);
      var body = await r.json().catch(function () { return {}; });
      if (!r.ok) throw new Error(body.error || ('HTTP ' + r.status));
      return body;
    }

    // \u2500\u2500 storage badge: report what is really configured, not a fixed label \u2500\u2500
    function setFoot(id, cls, text) {
      var n = el(id);
      if (!n) return;
      n.className = 'sfoot ' + cls;
      n.lastChild.textContent = text;
    }

    // The shell's icons are declared by name in the markup and filled here, so
    // the HTML stays legible instead of carrying path data inline.
    function paintShellIcons() {
      document.querySelectorAll('[data-icon]').forEach(function (n) {
        n.innerHTML = icon(n.getAttribute('data-icon'));
      });
      var si = document.querySelector('.sidebar-sicon');
      if (si) si.innerHTML = icon('search');
    }

    async function loadStorage() {
      try {
        var d = await getJSON('/api/health');
        setFoot('storage-badge', 'ok', (d.storage === 'local' ? 'local' : 'mongodb') + ' \xB7 connected');
        // Which retrieval is actually running. Keyword-only still works, but it
        // answers differently, and that belongs on screen rather than in a doc.
        setFoot('search-badge', d.gemini === false ? '' : 'ok',
          d.gemini === false ? 'search \xB7 keyword only' : 'search \xB7 semantic (gemini)');
      } catch (e) {
        setFoot('storage-badge', 'bad', 'disconnected');
        setFoot('search-badge', 'bad', 'search \xB7 unavailable');
      }
    }

    // A collapsed panel shows icons only, and a project has no icon, so it gets
    // the first two letters of its name \u2014 enough to tell projects apart.
    // Stack marks are fill-based on a 24x24 box, unlike Lucide's stroked
    // icons, so they get their own wrapper rather than sharing icon().
    var STACKS = ${JSON.stringify(devbrainMcp2.STACK_ICONS)};
    var STACK_ORDER = { lang: 0, frontend: 1, backend: 2, data: 3, build: 4 };

    /**
     * The stack as a row of marks, ordered language first.
     *
     * Capped at five. A project with nine dependencies worth naming would
     * otherwise push the row wider than the panel, and the first few are the
     * ones that say what kind of thing it is.
     */
    function stackRow(stack) {
      var known = (stack || [])
        .filter(function (n) { return STACKS[n]; })
        .sort(function (a, b) { return STACK_ORDER[STACKS[a].role] - STACK_ORDER[STACKS[b].role]; })
        .slice(0, 5);
      if (!known.length) return '';
      return '<span class="pstack-row">' + known.map(function (n) {
        var ic = STACKS[n];
        return '<span class="smark" style="color:' + esc(ic.color) + '" title="' + esc(n) + '">' +
          '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + ic.d + '</svg></span>';
      }).join('') + '</span>';
    }

    async function loadProjects() {
      var box = el('project-list');
      try {
        var d = await getJSON('/api/projects');
        STATE.projects = d.projects || [];
        if (!STATE.projects.length) {
          box.innerHTML = '<div class="empty" style="padding:10px 14px">no projects yet &mdash; run devbrain init</div>';
          return;
        }
        box.innerHTML = STATE.projects.map(function (p) {
          // A folder reads as "a project" instantly; two letters of its name
          // read as nothing until you have learnt them.
          return '<li class="sidebar-menu-item">' +
                 '<button class="sidebar-menu-button proj" data-project="' + esc(p.id) + '"' +
                 (p.id === STATE.projectId ? ' data-active="true"' : '') +
                 ' title="' + esc(p.name) + ' &mdash; ' + esc(p.path) + '">' +
                 '<span class="sidebar-icon" data-icon="folder"></span>' +
                 '<span class="proj-main">' +
                   '<span class="proj-top">' +
                     '<span class="sidebar-menu-label">' + esc(p.name) + '</span>' +
                     '<span class="sidebar-menu-badge">' + p.total + '</span>' +
                   '</span>' +
                   stackRow(p.stack) +
                 '</span>' +
                 '</button></li>';
        }).join('');
        paintShellIcons();
        if (!STATE.projectId) selectProject(STATE.projects[0].id);
      } catch (e) {
        box.innerHTML = fail('could not load projects', e.message);
      }
    }

    function selectProject(id) {
      STATE.projectId = id;
      STATE.view = 'project';
      STATE.section = 'all';
      document.querySelectorAll('[data-project]').forEach(function (n) {
        if (n.getAttribute('data-project') === id) n.setAttribute('data-active', 'true');
        else n.removeAttribute('data-active');
      });
      document.querySelectorAll('[data-view]').forEach(function (n) { n.removeAttribute('data-active'); });
      closeSidebarOverlay();
      renderProject();
    }

    // == the project record ====================================================
    //
    // Master-detail: the list stays put while an entry is read beside it.
    // Collapsible cards could not do that \u2014 opening one pushed every row below
    // it down the page, so comparing two entries meant losing your place.

    // Lucide's real paths, generated into icons.ts rather than drawn by hand.
    // The wrapper lives here and only here, so stroke weight, cap and optical
    // size cannot drift between one icon and the next.
    var ICONS = ${JSON.stringify(ICON_PATHS)};
    function icon(name) {
      var d = ICONS[name];
      if (!d) return '';
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" ' +
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
    }

    /** Every entry of the project in one list, section tagged onto each. */
    function allEntries() {
      var d = STATE.dossier;
      if (!d) return [];
      var out = [];
      d.sections.forEach(function (s) {
        s.entries.forEach(function (e) { out.push(Object.assign({ section: s.section }, e)); });
      });
      return out;
    }

    /** The entries the current tab and filters leave. */
    function visibleEntries() {
      var tab = STATE.section;
      return sortEntries(allEntries().filter(function (e) {
        if (tab === 'retracted') return !!e.supersededBy && keepEntry(e, true);
        if (e.supersededBy) return false;
        if (tab !== 'all' && e.section !== tab) return false;
        return keepEntry(e);
      }));
    }

    function statCards(d) {
      var entries = allEntries();
      var active = entries.filter(function (e) { return !e.supersededBy; });
      var caught = active.filter(function (e) { return e.recallCount > 0; }).length;
      var never = active.filter(function (e) { return !e.retrievalCount; }).length;
      var pct = active.length ? Math.round((caught / active.length) * 100) : 0;
      // "Never surfaced" is the card that should bother you, so it is the one
      // drawn as a warning: an entry nothing has ever read back is a write to
      // a file nobody opens.
      return '<div class="cards">' +
        '<div class="card2"><div class="k">Active entries</div><div class="v">' + active.length + '</div></div>' +
        '<div class="card2"><div class="k">Caught a failure</div><div class="v">' + caught +
          '<small>&middot; ' + pct + '%</small></div></div>' +
        '<div class="card2' + (never ? ' warn' : '') + '"><div class="k">Never surfaced</div>' +
          '<div class="v">' + never + '</div></div>' +
        '<div class="card2"><div class="k">Retracted</div><div class="v">' + (d.supersededCount || 0) + '</div></div>' +
        '</div>';
    }

    function tabsFor(d) {
      var entries = allEntries();
      var active = entries.filter(function (e) { return !e.supersededBy; });
      var tabs = [['all', 'Everything', active.length]];
      d.sections.forEach(function (s) {
        var n = s.entries.filter(function (e) { return !e.supersededBy; }).length;
        if (n) tabs.push([s.section, s.heading, n]);
      });
      if (d.supersededCount) tabs.push(['retracted', 'Retracted', d.supersededCount]);
      tabs.push(['graph', 'Graph', null]);
      return '<div class="tabs">' + tabs.map(function (t) {
        return '<button class="tab' + (STATE.section === t[0] ? ' active' : '') + '" data-section="' + esc(t[0]) + '">' +
          esc(t[1]) + (t[2] === null ? '' : '<span class="n">' + t[2] + '</span>') + '</button>';
      }).join('') + '</div>';
    }

    function filterBar() {
      var kinds = [['all', 'All'], ['bug', 'Bugs'], ['fix', 'Fixes']];
      return '<div class="tb2">' +
        '<span class="fwrap">' +
          icon('search') +
          '<input class="fin" id="f-q" placeholder="Filter by title, tag, error pattern&hellip;" value="' + esc(STATE.q) + '">' +
          '<kbd>/</kbd>' +
        '</span>' +
        '<span class="seg">' + kinds.map(function (k) {
          return '<button data-kind="' + k[0] + '" class="' + (STATE.kind === k[0] ? 'on' : '') + '">' + k[1] + '</button>';
        }).join('') + '</span>' +
        '<button class="tgl' + (STATE.neverOnly ? ' on' : '') + '" data-act="toggle-never">' +
          icon('eye-off') + 'Never surfaced</button>' +
        '<select class="sel2" id="f-origin">' +
          opts([['all', 'All sources'], ['hook', 'Via hook'], ['agent', 'By the agent'],
                ['manual', 'Typed by hand'], ['indexed', 'From a file']], STATE.origin) +
        '</select>' +
        '<select class="sel2" id="f-sort">' + opts(SORTS, STATE.sort) + '</select>' +
        '</div>';
    }

    var TYPE_ABBR = {
      'bug': 'BUG', 'fix': 'FIX', 'solution': 'FIX', 'decision': 'DEC',
      'architecture': 'ARCH', 'pattern': 'PAT', 'lesson': 'LESS',
      'anti-pattern': 'ANTI', 'stack': 'ENV', 'note': 'NOTE', 'image': 'IMG'
    };

    function entryRow(e) {
      var caught = e.recallCount > 0;
      return '<button class="erow" data-entry="' + esc(e.id) + '"' +
        (STATE.sel === e.id ? ' data-sel="true"' : '') +
        (e.supersededBy ? ' data-retracted="true"' : '') + '>' +
        '<span class="et et-' + esc(e.type) + '">' + esc(TYPE_ABBR[e.type] || 'NOTE') + '</span>' +
        '<span class="eti">' + esc(e.title) + '</span>' +
        '<span class="esrc"><span>' + esc(e.category || 'general') + '</span>' +
          '<span>' + esc(originOf(e)) + '</span></span>' +
        '<span class="eage">' + esc(shortAge(e.timeAgo)) + '</span>' +
        '<span class="ecnt"><b>' + (e.retrievalCount || 0) + '</b> &middot; ' +
          '<b class="' + (caught ? 'hit' : '') + '">' + (e.recallCount || 0) + '</b></span>' +
        '</button>';
    }

    /** An entry written before the field existed still has a knowable origin. */
    function originOf(e) {
      if (e.origin) return e.origin;
      return e.sourceFile ? 'indexed' : 'agent';
    }

    /** "34m ago" is twice the column's width; "34m" is not. */
    function shortAge(t) {
      return String(t || '').replace(' ago', '').replace('just now', 'now');
    }

    async function renderProject() {
      var main = el('main');
      main.innerHTML = '<div class="empty">loading project&hellip;</div>';
      try {
        var d = await getJSON('/api/project?id=' + encodeURIComponent(STATE.projectId));
        STATE.dossier = d;
        var p = d.project;

        var head = '<div class="phead2"><div>' +
          '<h1>' + esc(p.name) + '</h1>' +
          '<div class="pstack">' +
          (p.stack || []).map(function (x) { return '<span class="pchip">' + esc(x) + '</span>'; }).join('') +
          '<span>' + esc(p.path) + '</span></div></div>' +
          '<div class="pactions">' +
          '<button class="btn2" data-view="recall">' + icon('flask') + 'Test recall</button>' +
          '<button class="btn2" data-act="context">' + icon('file') + 'agent.md</button>' +
          '<button class="btn2 primary" data-act="save-here">' + icon('plus') + 'Save entry</button>' +
          '</div></div>';

        if (!d.total) {
          main.innerHTML = head + '<div class="empty">Nothing recorded for this project yet.<br><br>' +
            'Run <b>devbrain backfill</b> to read past commits, or save an entry above.</div>';
          return;
        }

        if (STATE.section === 'graph') {
          await renderGraph(head + statCards(d) + tabsFor(d));
          return;
        }

        var list = visibleEntries();
        // The selection must survive a filter change, but not point at a row
        // that is no longer on screen.
        if (STATE.sel && !list.some(function (e) { return e.id === STATE.sel; })) STATE.sel = null;
        if (!STATE.sel && list.length) STATE.sel = list[0].id;

        main.innerHTML = head + statCards(d) + tabsFor(d) + filterBar() +
          '<div class="md"><div class="mdlist" id="mdlist">' + listBody(list) + '</div>' +
          '<div class="mddet" id="mddet">' + detailPane() + '</div></div>';
        restoreFilterFocus();
      } catch (e) {
        main.innerHTML = fail('could not load this project', e.message);
      }
    }

    function listBody(list) {
      if (!list.length) {
        return '<div class="empty">Nothing matches these filters &mdash; ' +
          '<a href="#" data-act="clear-filters" style="color:var(--accent)">clear them</a></div>';
      }
      return '<div class="lhead"><span class="lh-t">' + list.length + ' entries</span>' +
        '<span class="lh-s">source</span><span class="lh-a">age</span>' +
        '<span class="lh-c">shown&middot;caught</span></div>' +
        list.map(entryRow).join('') +
        '<div class="keys"><span><b>j</b><b>k</b>move</span><span><b>e</b>edit</span>' +
        '<span><b>r</b>retract</span><span><b>t</b>test recall</span><span><b>/</b>filter</span></div>';
    }

    /** Repaint only the two panes, so filtering does not scroll the page. */
    function paintList() {
      var list = visibleEntries();
      if (STATE.sel && !list.some(function (e) { return e.id === STATE.sel; })) STATE.sel = null;
      if (!STATE.sel && list.length) STATE.sel = list[0].id;
      var host = el('mdlist');
      if (host) host.innerHTML = listBody(list);
      paintDetail();
    }

    function paintDetail() {
      var host = el('mddet');
      if (host) host.innerHTML = detailPane();
    }

    function selectedEntry() {
      if (!STATE.sel) return null;
      var hit = allEntries().filter(function (e) { return e.id === STATE.sel; });
      return hit.length ? hit[0] : null;
    }

    // \u2500\u2500 the detail pane \u2500\u2500
    //
    // Headed WHAT BROKE / WHAT FIXED IT rather than just printing the content,
    // because that is the question the entry was written to answer and a wall
    // of prose makes the reader find it themselves.
    function detailPane() {
      var e = selectedEntry();
      if (!e) return '<div class="mdsticky"><div class="dnone">Select an entry.</div></div>';

      var tab = STATE.dtab || 'entry';
      var body = tab === 'recalls' ? recallLog(e) : tab === 'agent' ? agentView(e) : entryView(e);

      return '<div class="mdsticky">' +
        '<div class="dbadges">' +
        '<span class="dpill et-' + esc(e.type) + '" style="background:var(--surface2)">' +
          esc(e.type.toUpperCase()) + '</span>' +
        '<span class="dvia">via ' + esc(originOf(e)) + '</span>' +
        '<span>' + esc(e.category || 'general') + ' &middot; saved ' + esc(e.timeAgo) + '</span>' +
        (e.supersededBy ? '<span style="color:var(--red)">retracted</span>' : '') +
        '</div>' +
        '<h2 class="dtitle">' + esc(e.title) + '</h2>' +
        '<div class="dtabs">' +
        '<button class="dtab' + (tab === 'entry' ? ' active' : '') + '" data-dtab="entry">Entry</button>' +
        '<button class="dtab' + (tab === 'recalls' ? ' active' : '') + '" data-dtab="recalls">Recall log' +
          '<span class="n"> &middot; ' + (e.recallCount || 0) + '</span></button>' +
        '<button class="dtab' + (tab === 'agent' ? ' active' : '') + '" data-dtab="agent">agent.md</button>' +
        '</div>' +
        '<div class="dbody">' + body + '</div>' +
        '<div class="dfoot">' +
        '<button class="btn2" data-act="edit-entry">' + icon('pencil') + 'Edit</button>' +
        '<button class="btn2" data-act="promote">' + icon('globe') + 'Promote to all projects</button>' +
        (e.supersededBy ? '' : '<button class="btn2 danger" data-act="retract">' + icon('archive') + 'Retract</button>') +
        '</div></div>';
    }

    function entryView(e) {
      var out = '';
      if (e.errorPattern) {
        out += '<div class="dsec">Error pattern</div><div class="derr">' + esc(e.errorPattern) + '</div>';
      }
      var body = bodyOf(e);
      // A bug says what broke; a fix says what fixed it. The same field, named
      // for what the reader is actually looking for.
      var isFix = e.type === 'fix' || e.type === 'solution';
      out += '<div class="dsec">' + (isFix ? 'What fixed it' : 'What broke') + '</div>' +
        '<div class="dtext">' + (body ? esc(body) : '<span style="color:var(--text3)">no detail recorded</span>') + '</div>';
      if (e.causeArchetype) {
        out += '<div class="dsec">Root-cause pattern</div><div class="dtext">' + esc(e.causeArchetype) + '</div>';
      }
      if (e.tags && e.tags.length) {
        out += '<div class="dtags">' + e.tags.map(function (t) {
          return '<span class="dtag">#' + esc(t) + '</span>';
        }).join('') + '</div>';
      }
      return out;
    }

    // The log is the honest answer to "has this ever helped". An entry with a
    // high count and no rows matched before the log existed; one with no count
    // has simply never fired.
    function recallLog(e) {
      var rows = (e.recalls || []).slice().reverse();
      if (!rows.length) {
        return '<div class="dtext" style="color:var(--text3)">' +
          (e.recallCount
            ? 'Recalled ' + e.recallCount + ' times, but before DevBrain kept the matching text. New recalls will be listed here.'
            : 'Never recalled. This entry has not yet matched a real failure.') +
          '</div>';
      }
      return '<div class="rlog">' + rows.map(function (r) {
        return '<div class="rrow"><div class="rwhen">' + esc(new Date(r.at).toLocaleString()) +
          (r.sessionId ? ' &middot; ' + esc(String(r.sessionId).slice(0, 8)) : '') + '</div>' +
          '<div class="rq">' + esc(r.query) + '</div></div>';
      }).join('') + '</div>';
    }

    /** Exactly what an agent is handed for this one entry. */
    function agentView(e) {
      var lines = ['## [' + e.type + '] ' + e.title, ''];
      if (e.errorPattern) lines.push('error: ' + e.errorPattern, '');
      lines.push(bodyOf(e) || e.content || '');
      if (e.causeArchetype) lines.push('', 'root cause: ' + e.causeArchetype);
      if (e.tags && e.tags.length) lines.push('', 'tags: ' + e.tags.join(', '));
      return '<pre class="ctx" style="max-height:none">' + esc(lines.join('\\n')) + '</pre>';
    }

    // == the graph ==============================================================
    //
    // Lanes by type, time left to right. The question it answers is "where did
    // this get fixed", and that is a position on the picture: the bug sits in
    // the bug lane, the fix in the fix lane, and the line between them lands at
    // the moment it closed.

    var LANES = ['bug', 'fix', 'decision', 'architecture', 'pattern', 'lesson', 'anti-pattern', 'stack', 'note', 'image'];
    var EDGE_LABEL = {
      'fixes': 'closed this bug',
      'supersedes': 'corrects this',
      'sequence': 'same session',
      'same-error': 'same error',
      'same-cause': 'same cause',
      'related': 'closest in meaning'
    };
    var LANE_X = 104, STEP = 42, LANE_H = 46, TOP = 34;
    var MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    var GSTATE = { graph: null, sel: null };
    /** Roughly how long the light takes to walk the whole graph once. */
    var LAP_SECONDS = 50;
    /** How long a clicked node's own lights take to run one of its lines. */
    var FOCUS_SECONDS = 1.8;

    function entryById(id) {
      var d = STATE.dossier;
      if (!d) return null;
      for (var i = 0; i < d.sections.length; i++) {
        var es = d.sections[i].entries;
        for (var j = 0; j < es.length; j++) if (es[j].id === id) return es[j];
      }
      return null;
    }

    function layoutGraph(g) {
      // Only the lanes in use. An empty row for every type the project has
      // never recorded would be most of the picture.
      var used = LANES.filter(function (t) {
        return g.nodes.some(function (n) { return n.type === t; });
      });
      var pos = {};
      g.nodes.forEach(function (n, i) {
        var lane = used.indexOf(n.type);
        pos[n.id] = { x: LANE_X + 20 + i * STEP, y: TOP + lane * LANE_H + LANE_H / 2 };
      });
      return {
        used: used, pos: pos,
        width: LANE_X + 40 + g.nodes.length * STEP,
        height: TOP + used.length * LANE_H + 14
      };
    }

    function edgePath(a, b) {
      var dx = b.x - a.x;
      // Two entries in the same lane would be a straight line drawn through
      // every node between them, so bow it over the top where it can be followed.
      if (Math.abs(b.y - a.y) < 1) {
        var lift = Math.min(26, 8 + Math.abs(dx) / 6);
        return 'M' + a.x + ' ' + a.y + ' Q' + ((a.x + b.x) / 2) + ' ' + (a.y - lift) + ' ' + b.x + ' ' + b.y;
      }
      var c = Math.max(14, Math.abs(dx) * 0.4);
      return 'M' + a.x + ' ' + a.y + ' C' + (a.x + c) + ' ' + a.y + ' ' + (b.x - c) + ' ' + b.y + ' ' + b.x + ' ' + b.y;
    }

    function graphSvg(g) {
      var L = layoutGraph(g);
      var sel = GSTATE.sel;
      var near = {};
      if (sel) {
        near[sel] = true;
        g.edges.forEach(function (e) {
          if (e.from === sel) near[e.to] = true;
          if (e.to === sel) near[e.from] = true;
        });
      }

      var out = '<svg width="' + L.width + '" height="' + L.height + '" viewBox="0 0 ' + L.width + ' ' + L.height + '">';

      // Spacing is one step per entry, not per day: a week of nothing would
      // otherwise be a week of blank picture. So the dates have to be written
      // on, or the horizontal axis means nothing at all.
      var lastDay = '', lastLabelX = -999;
      g.nodes.forEach(function (n) {
        var pt = L.pos[n.id], d = new Date(n.createdAt);
        var day = d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate();
        if (day === lastDay) return;
        lastDay = day;
        out += '<line class="gtick" x1="' + pt.x + '" y1="' + (TOP - 8) + '" x2="' + pt.x + '" y2="' + (L.height - 6) + '"></line>';
        // Only when there is room, or close days overprint each other.
        if (pt.x - lastLabelX > 56) {
          lastLabelX = pt.x;
          out += '<text class="gdate" x="' + (pt.x + 3) + '" y="' + (TOP - 13) + '">' +
            MONTHS[d.getMonth()] + ' ' + d.getDate() + '</text>';
        }
      });
      L.used.forEach(function (t, i) {
        var y = TOP + i * LANE_H;
        if (i % 2 === 0) out += '<rect class="glanebg" x="0" y="' + y + '" width="' + L.width + '" height="' + LANE_H + '"></rect>';
        out += '<text class="glane" x="10" y="' + (y + LANE_H / 2 + 3) + '">' + esc(t) + '</text>';
      });

      // Each edge is given an id so a pulse can be told to follow it.
      g.edges.forEach(function (e, idx) {
        var a = L.pos[e.from], b = L.pos[e.to];
        if (!a || !b) return;
        var dim = sel && e.from !== sel && e.to !== sel ? ' dim' : '';
        out += '<path id="ge' + idx + '" class="gedge e-' + esc(e.kind) + dim + '" d="' + edgePath(a, b) + '">' +
          '<title>' + esc(e.because || EDGE_LABEL[e.kind] || e.kind) + '</title></path>';
      });

      g.nodes.forEach(function (n) {
        var pt = L.pos[n.id];
        // Size carries the one count that means the entry earned its place:
        // times it was handed to an agent on a real failure.
        var r = 5 + Math.min(4, n.recalls);
        var dim = sel && !near[n.id] ? ' dim' : '';
        out += '<g class="gnode n-' + esc(n.type) + (n.superseded ? ' retracted' : '') + dim + '"' +
          ' data-node="' + esc(n.id) + '"' + (sel === n.id ? ' data-sel="true"' : '') + '>' +
          '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="' + r + '"></circle>' +
          '<title>' + esc('[' + n.type + '] ' + n.title) + '</title></g>';
      });

      out += pulses(g, L, sel, near);
      return out + '</svg>';
    }

    /**
     * One light, walking the graph edge by edge.
     *
     * Every edge lit at once was 79 dots moving, and a picture with 79 moving
     * things in it has no focus at all. A single light can be followed, and
     * following it is what makes the connections legible: you see where it came
     * from and where it goes next.
     *
     * It takes the colour of the line it is on, so the light doubles as the
     * legend \u2014 amber means it is crossing an inferred likeness, red a
     * correction, green a fix closing a bug.
     *
     * The node it reaches flashes its type, abbreviated. Fifty titles printed
     * on the canvas would bury the graph under them.
     */
    function pulses(g, L, sel, near) {
      var hops = [];
      g.edges.forEach(function (e, idx) {
        if (L.pos[e.from] && L.pos[e.to]) hops.push({ e: e, path: idx });
      });
      if (!hops.length) return '';

      // Left to right, so the walk reads as a pass over the history rather than
      // as a random tour of the canvas.
      hops.sort(function (a, b) {
        return Math.min(L.pos[a.e.from].x, L.pos[a.e.to].x) -
               Math.min(L.pos[b.e.from].x, L.pos[b.e.to].x);
      });

      // One lap stays about the same length whatever the project's size: a
      // fixed hop would make a 188-edge graph take three minutes to come round.
      var hop = Math.max(0.3, Math.min(1.1, LAP_SECONDS / hops.length));
      var last = 'm' + (hops.length - 1);

      // Each hop is its own circle, shown only while the light is on that edge.
      // That is what lets CSS colour it by the kind of line, which animating a
      // single circle's fill could not do.
      var out = '';
      var arrivals = {};
      hops.forEach(function (h, i) {
        var begin = i === 0 ? ('0s;' + last + '.end') : ('m' + (i - 1) + '.end');
        var dim = sel && h.e.from !== sel && h.e.to !== sel ? ' dim' : '';
        out += '<circle class="gspark e-' + esc(h.e.kind) + dim + '" r="3.6" opacity="0">' +
          '<animateMotion id="m' + i + '" dur="' + hop + 's" begin="' + begin + '">' +
          '<mpath href="#ge' + h.path + '"></mpath></animateMotion>' +
          '<set attributeName="opacity" to="1" begin="m' + i + '.begin" end="m' + i + '.end"></set>' +
          '</circle>';
        arrivals[h.e.to] = (arrivals[h.e.to] || []).concat('m' + i + '.end');
      });

      // Only nodes the light actually reaches. A badge over a node nothing
      // arrives at would announce an event that never happens.
      g.nodes.forEach(function (n) {
        var when = arrivals[n.id];
        if (!when) return;
        var pt = L.pos[n.id];
        var dim = sel && !near[n.id] ? ' dim' : '';
        // keyTimes must span the full 0 to 1 or the animation is discarded as
        // invalid, and silently: the badge simply never lights.
        out += '<text class="gbadge n-' + esc(n.type) + dim + '" x="' + pt.x + '" y="' + (pt.y - 12) + '" opacity="0">' +
          esc(TYPE_ABBR[n.type] || 'NOTE') +
          '<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.55;1"' +
          ' dur="1.5s" begin="' + when.join(';') + '"></animate>' +
          '</text>';
      });

      // A clicked node lights its own connections, one light per line, on top
      // of the ambient walk.
      //
      // The walk reaches any given edge once a lap, which is no use when the
      // question is "what is this one entry connected to" \u2014 you would stand
      // there waiting for it to come round. These run continuously, so the
      // answer is immediate and the lines are traced rather than merely
      // highlighted.
      //
      // Always outward from the node clicked, whichever end of the edge it
      // happens to be stored at, so the picture reads as "from here, to
      // these" rather than as traffic arriving from nowhere. keyPoints
      // reverses the direction of travel along the path.
      if (sel) {
        g.edges.forEach(function (e, idx) {
          if (e.from !== sel && e.to !== sel) return;
          if (!L.pos[e.from] || !L.pos[e.to]) return;
          var outward = e.from === sel ? '0;1' : '1;0';
          out += '<circle class="gspark gfocus e-' + esc(e.kind) + '" r="4.2">' +
            '<animateMotion dur="' + FOCUS_SECONDS + 's" begin="0s" repeatCount="indefinite"' +
            ' calcMode="linear" keyTimes="0;1" keyPoints="' + outward + '">' +
            '<mpath href="#ge' + idx + '"></mpath></animateMotion></circle>';
        });
      }
      return out;
    }

    function graphLegend(g) {
      var counts = g.counts || {};
      var keys = ['fixes', 'supersedes', 'sequence', 'same-error', 'same-cause', 'related'];
      var stroke = {
        'fixes': 'var(--green)', 'supersedes': 'var(--red)', 'sequence': 'var(--border2)',
        'same-error': 'var(--yellow)', 'same-cause': 'var(--purple)', 'related': 'var(--accent)'
      };
      var parts = keys.filter(function (k) { return counts[k]; }).map(function (k) {
        var dashed = k === 'fixes' || k === 'supersedes' ? '' : ';border-top-style:dashed';
        return '<span class="gkey"><i style="border-top-color:' + stroke[k] + dashed + '"></i>' +
          esc(k) + ' <b>' + counts[k] + '</b></span>';
      });
      if (!parts.length) return '';
      // Solid lines were stated by the agent that did the work; dashed ones are
      // DevBrain noticing two entries share something, and can be wrong.
      parts.push('<span class="gkey">solid = recorded, dashed = inferred</span>');
      return '<div class="glegend">' + parts.join('') + '</div>';
    }

    // Says what the graph had to work with. Without it, "nothing connects" and
    // "nothing to connect them by yet" look identical, and only the second one
    // is true of a store recorded before these links existed.
    function graphGaps(g) {
      var f = g.fields || {}, c = g.counts || {}, miss = [];
      // With nearest-neighbour edges every entry has a line, so the honest
      // caveat is no longer "nothing connects" but "none of this was stated".
      var recorded = (c.fixes || 0) + (c.supersedes || 0);
      if (!recorded) {
        miss.push('Every line here is inferred \u2014 nothing has been recorded as closing or correcting anything yet.');
      }
      if (!f.fixes) miss.push('No fix has named the bug it closed yet \u2014 pass <b>fixes</b> to save_entry.');
      if (!f.sessionId) miss.push('No entry carries a session yet; entries saved from now on will.');
      if (f.errorPattern < g.total / 4) {
        miss.push(f.errorPattern + ' of ' + g.total + ' entries carry an error pattern, so few can be matched on one.');
      }
      if (!miss.length) return '';
      return '<div class="use none" style="margin-top:10px">' + miss.join('<br>') + '</div>';
    }

    function graphDetail() {
      var g = GSTATE.graph, id = GSTATE.sel;
      if (!g || !id) return '<div class="empty" style="padding:10px 0">Click a node to see what it connects to.</div>';
      var n = g.nodes.filter(function (x) { return x.id === id; })[0];
      if (!n) return '';
      // Through bodyOf and esc, exactly as a card does: it trims a repeated
      // title off the front, and the raw field must never reach markup.
      var e = entryById(id);
      var body = e ? bodyOf(e) : '';
      var links = g.edges.filter(function (x) { return x.from === id || x.to === id; }).map(function (x) {
        var other = x.from === id ? x.to : x.from;
        var on = g.nodes.filter(function (y) { return y.id === other; })[0];
        if (!on) return '';
        var how = x.kind === 'fixes'
          ? (x.from === id ? 'closed the bug' : 'was closed by')
          : x.kind === 'supersedes'
            ? (x.from === id ? 'corrects' : 'was corrected by')
            : (EDGE_LABEL[x.kind] || x.kind);
        return '<div class="glink" data-node="' + esc(other) + '"><b>' + esc(how) + '</b> &rarr; [' +
          esc(on.type) + '] ' + esc(on.title) + '</div>';
      }).join('');

      return '<div class="gsel"><h3>' + esc(n.title) + '</h3>' +
        '<div class="cmeta"><span class="t t-' + esc(n.type) + '">' + esc(n.type) + '</span>' +
        (n.superseded ? '<span style="color:var(--red)">retracted</span>' : '') +
        '<span>' + n.recalls + ' caught</span></div>' +
        (body ? '<div class="cbody" style="margin-top:8px">' + esc(body) + '</div>' : '') +
        (links
          ? '<div class="glinks">' + links + '</div>'
          : '<div class="use none" style="margin-top:8px">Nothing links to this one yet.</div>') +
        '</div>';
    }

    function paintGraph() {
      var host = el('graph-host');
      if (!host || !GSTATE.graph) return;
      host.innerHTML = '<div class="gwrap">' + graphSvg(GSTATE.graph) + '</div>' +
        graphLegend(GSTATE.graph) + graphGaps(GSTATE.graph) + graphDetail();
    }

    async function renderGraph(head) {
      var main = el('main');
      main.innerHTML = head + '<div class="empty">building the graph&hellip;</div>';
      try {
        var g = await getJSON('/api/graph?id=' + encodeURIComponent(STATE.projectId));
        GSTATE.graph = g; GSTATE.sel = null;
        if (!g.nodes.length) {
          main.innerHTML = head + '<div class="empty">Nothing recorded for this project yet.</div>';
          return;
        }
        var note = g.shown < g.total
          ? '<div class="use" style="margin-bottom:10px">Showing ' + g.shown + ' of ' + g.total +
            ' \u2014 connected entries first.</div>'
          : '';
        main.innerHTML = head + note + '<div id="graph-host"></div>';
        paintGraph();
      } catch (e) {
        main.innerHTML = head + fail('could not build the graph', e.message);
      }
    }

    // \u2500\u2500 filtering and sorting, over the project already loaded \u2500\u2500
    var SORTS = [
      ['newest',     'Newest first'],
      ['oldest',     'Oldest first'],
      ['caught',     'Most failures caught'],
      ['used',       'Most shown'],
      ['confidence', 'Most confident'],
      ['title',      'Title A-Z'],
    ];

    /**
     * Whether an entry survives the filters. The Retracted tab passes
     * allowRetracted, because there retraction is the point rather than a
     * reason to hide it.
     */
    function keepEntry(e, allowRetracted) {
      if (e.supersededBy && !allowRetracted) return false;
      if (STATE.kind !== 'all') {
        var isFix = e.type === 'fix' || e.type === 'solution';
        if (STATE.kind === 'fix' && !isFix) return false;
        if (STATE.kind === 'bug' && e.type !== 'bug') return false;
      }
      // An entry nothing has ever read back is the one worth isolating: it is
      // a write to a file nobody opens.
      if (STATE.neverOnly && (e.retrievalCount || 0) > 0) return false;
      if (STATE.origin !== 'all' && originOf(e) !== STATE.origin) return false;
      if (STATE.q) {
        var hay = (e.title + ' ' + e.content + ' ' + (e.tags || []).join(' ') + ' ' +
                   (e.errorPattern || '') + ' ' + (e.causeArchetype || '')).toLowerCase();
        if (hay.indexOf(STATE.q.toLowerCase()) === -1) return false;
      }
      return true;
    }

    function sortEntries(list) {
      var rank = { confirmed: 2, corroborated: 1, observation: 0 };
      var copy = list.slice();
      if (STATE.sort === 'oldest')      copy.sort(function (a, b) { return a.createdAt - b.createdAt; });
      else if (STATE.sort === 'used')   copy.sort(function (a, b) { return (b.retrievalCount || 0) - (a.retrievalCount || 0); });
      // Ties broken by how often it was shown: among entries that have caught
      // nothing, the one surfaced most often is the most conspicuous failure.
      else if (STATE.sort === 'caught') {
        copy.sort(function (a, b) {
          return (b.recallCount || 0) - (a.recallCount || 0)
            || (b.retrievalCount || 0) - (a.retrievalCount || 0);
        });
      }
      else if (STATE.sort === 'title')  copy.sort(function (a, b) { return String(a.title).localeCompare(String(b.title)); });
      else if (STATE.sort === 'confidence') {
        copy.sort(function (a, b) {
          return (rank[b.confidence] || 0) - (rank[a.confidence] || 0) || b.createdAt - a.createdAt;
        });
      } else copy.sort(function (a, b) { return b.createdAt - a.createdAt; });
      return copy;
    }

    /** <option> markup for a select, marking the current value. */
    function opts(list, current) {
      return list.map(function (o) {
        var v = Array.isArray(o) ? o[0] : o, label = Array.isArray(o) ? o[1] : o;
        return '<option value="' + esc(v) + '"' + (v === current ? ' selected' : '') + '>' + esc(label) + '</option>';
      }).join('');
    }



    // Re-rendering replaces the input, so put the caret back where it was \u2014
    // otherwise typing a filter drops focus after the first character.
    var FILTER_CARET = null;
    function restoreFilterFocus() {
      var q = el('f-q');
      if (q && FILTER_CARET !== null) {
        q.focus();
        try { q.setSelectionRange(FILTER_CARET, FILTER_CARET); } catch (err) {}
        FILTER_CARET = null;
      }
    }

    // Entries saved before the CLI stopped repeating the title still carry it
    // at the head of their body. Strip it on read, so an old entry reads like a
    // new one without rewriting anything in the store.
    //
    // Done with string slicing rather than a regular expression: inside this
    // template literal a lone backslash is dropped, so a written \\s would reach
    // the browser as s \u2014 a different pattern that still parses and silently
    // matches the wrong thing.
    function bodyOf(e) {
      var body = String(e.content || '');
      var title = String(e.title || '');
      if (title && body.slice(0, title.length) === title) {
        body = body.slice(title.length).trim();
        var seps = ['\\u2014', '\\u2013', '--'];
        for (var i = 0; i < seps.length; i++) {
          if (body.slice(0, seps[i].length) === seps[i]) { body = body.slice(seps[i].length); break; }
        }
      }
      return body.trim();
    }

    // Has any of this ever caught a real failure?
    //
    // Said plainly when the answer is none, rather than printed as a 0 that
    // reads like a rounding error. A store nothing has recalled from is a
    // diary, and the line should say so for as long as that is true.


    // \u2500\u2500 search across every project \u2500\u2500
    function renderSearch(prefill) {
      STATE.view = 'search';
      closeSidebarOverlay();
      el('main').innerHTML =
        '<div class="phead"><h1>Search</h1><div class="pmeta">across every project</div></div>' +
        '<div class="row"><input class="in" id="q" placeholder="paste an exact error message, or describe the problem" value="' + esc(prefill || '') + '">' +
        '<button class="btn" data-act="do-search">Search</button></div>' +
        '<div id="results"><div class="empty">nothing searched yet</div></div>';
      el('q').focus();
      el('q').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') doSearch(); });
      if (prefill) doSearch();
    }

    async function doSearch() {
      var q = el('q').value.trim();
      if (!q) return;
      var box = el('results');
      box.innerHTML = '<div class="empty">searching&hellip;</div>';
      try {
        var d = await getJSON('/api/search', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: q })
        });
        var rs = d.results || [];
        if (!rs.length) { box.innerHTML = '<div class="empty">no matches</div>'; return; }
        box.innerHTML = rs.map(function (r) {
          return '<div class="card"><h3>' + esc(r.title) + '</h3>' +
            '<div class="cmeta"><span class="t t-' + esc(r.type) + '">' + esc(r.type) + '</span>' +
            '<span>' + esc(r.match) + '</span><span>' + esc(r.project) + '</span></div>' +
            '<div class="cbody">' + esc(r.content) + '</div></div>';
        }).join('');
      } catch (e) {
        box.innerHTML = fail('search failed', e.message);
      }
    }

    // \u2500\u2500 agent context for the selected project \u2500\u2500
    async function renderContext() {
      var main = el('main');
      var name = currentProjectName();
      main.innerHTML = '<div class="phead"><h1>agent.md</h1><div class="pmeta">' + esc(name) +
        ' &mdash; ranked history, ready to paste into an agent prompt</div></div>' +
        '<div class="actions"><button class="btn ghost" data-act="back">Back to project</button>' +
        '<button class="btn ghost" data-act="copy-ctx">Copy</button>' +
        '<button class="btn ghost" data-act="download-ctx">Download agent.md</button></div>' +
        '<pre class="ctx" id="ctx">generating&hellip;</pre>';
      try {
        var d = await getJSON('/api/context', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: '' })
        });
        el('ctx').textContent = d.text || '(empty)';
      } catch (e) {
        el('ctx').textContent = 'Could not generate context: ' + e.message;
      }
    }

    function currentProjectName() {
      var p = STATE.projects.filter(function (x) { return x.id === STATE.projectId; })[0];
      return p ? p.name : 'no project';
    }

    // \u2500\u2500 save, into a project you choose \u2500\u2500
    function renderSave() {
      STATE.view = 'save';
      closeSidebarOverlay();
      var opts = STATE.projects.map(function (p) {
        return '<option value="' + esc(p.id) + '"' + (p.id === STATE.projectId ? ' selected' : '') + '>' + esc(p.name) + '</option>';
      }).join('');
      var types = TYPES.map(function (t) {
        return '<option value="' + esc(t.type) + '"' + (t.type === 'fix' ? ' selected' : '') + ' title="' + esc(t.hint) + '">' + esc(t.type) + '</option>';
      }).join('');
      var cats = ['auth','database','deployment','build','config','network','performance','ui','data','testing','security','other']
        .map(function (c) { return '<option value="' + c + '">' + c + '</option>'; }).join('');

      el('main').innerHTML =
        '<div class="phead"><h1>Save an entry</h1><div class="pmeta">stored against the project you pick</div></div>' +
        '<div class="grid2">' +
          '<div><label class="fl">project</label><select class="in" id="f-project">' + opts + '</select></div>' +
          '<div><label class="fl">type</label><select class="in" id="f-type">' + types + '</select></div>' +
          '<div><label class="fl">category</label><select class="in" id="f-cat">' + cats + '</select></div>' +
          '<div><label class="fl">tags (comma separated)</label><input class="in" id="f-tags" placeholder="mongodb, auth, production"></div>' +
          '<div class="full"><label class="fl">title &mdash; specific and searchable</label><input class="in" id="f-title" placeholder="MongoDB authSource=admin required in production URI"></div>' +
          '<div class="full"><label class="fl">what happened &mdash; symptom, root cause, fix</label><textarea class="in" id="f-content" placeholder="Describe the problem, the real cause, and the exact resolution"></textarea></div>' +
          '<div class="full"><label class="fl">exact error text (optional)</label><input class="in" id="f-err" placeholder="MongoServerError: Authentication failed"></div>' +
        '</div>' +
        '<button class="btn" data-act="do-save" id="save-btn">Save to DevBrain</button>';
    }

    async function doSave() {
      var btn = el('save-btn');
      var title = el('f-title').value.trim();
      var content = el('f-content').value.trim();
      if (!title || !content) { toast('title and description are required'); return; }
      var tags = el('f-tags').value.trim();
      btn.disabled = true; btn.textContent = 'Saving&hellip;';
      try {
        await getJSON('/api/save', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            project_id: el('f-project').value,
            type: el('f-type').value,
            category: el('f-cat').value,
            title: title, content: content,
            error_pattern: el('f-err').value.trim() || undefined,
            tags: tags ? tags.split(',').map(function (t) { return t.trim(); }).filter(Boolean) : []
          })
        });
        toast('saved to ' + el('f-project').options[el('f-project').selectedIndex].text);
        STATE.projectId = el('f-project').value;
        await loadProjects();
        renderProject();
      } catch (e) {
        toast('save failed: ' + e.message);
      } finally {
        btn.disabled = false; btn.textContent = 'Save to DevBrain';
      }
    }

    async function supersedeDecision(id, btn) {
      var reason = prompt('Why is this decision being superseded? (optional)');
      if (reason === null) return;
      btn.disabled = true; btn.textContent = 'superseding&hellip;';
      try {
        await getJSON('/api/decisions/' + encodeURIComponent(id) + '/supersede', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ reason: reason || 'Manually superseded via dashboard' })
        });
        toast('decision superseded');
        renderProject();
      } catch (e) {
        toast('could not supersede: ' + e.message);
        btn.disabled = false; btn.textContent = 'supersede';
      }
    }

    // Filter controls are recreated on every render, so listen at the document
    // rather than binding to elements that will be replaced.
    document.addEventListener('input', function (ev) {
      var t = ev.target;
      if (!t || !t.id) return;
      if (t.id === 'f-q') { FILTER_CARET = t.selectionStart; STATE.q = t.value; paintList(); restoreFilterFocus(); }
    });

    document.addEventListener('change', function (ev) {
      var t = ev.target;
      if (!t || !t.id) return;
      if (t.id === 'f-sort')        { STATE.sort = t.value; paintList(); }
      else if (t.id === 'f-origin') { STATE.origin = t.value; paintList(); }
    });

    // \u2500\u2500 one delegated click handler; no inline handlers anywhere \u2500\u2500
    document.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;

      var proj = t.closest('[data-project]');
      if (proj) { selectProject(proj.getAttribute('data-project')); return; }

      // Choosing a row only changes which entry is open, so the two panes are
      // repainted and the list keeps its scroll position.
      var row = t.closest('[data-entry]');
      if (row) { STATE.sel = row.getAttribute('data-entry'); STATE.dtab = 'entry'; paintList(); return; }

      var dt = t.closest('[data-dtab]');
      if (dt) { STATE.dtab = dt.getAttribute('data-dtab'); paintDetail(); return; }

      var kind = t.closest('[data-kind]');
      if (kind) {
        STATE.kind = kind.getAttribute('data-kind');
        renderProject();
        return;
      }

      // Repainting rather than re-fetching: the selection only changes what is
      // highlighted, and the graph is already in hand.
      var node = t.closest('[data-node]');
      if (node) {
        var id = node.getAttribute('data-node');
        GSTATE.sel = GSTATE.sel === id ? null : id;
        paintGraph();
        return;
      }

      var chip = t.closest('[data-section]');
      // A different tab is a different set of rows, so the old selection is
      // dropped rather than carried to a list that no longer contains it.
      if (chip) { STATE.section = chip.getAttribute('data-section'); STATE.sel = null; renderProject(); return; }

      var nav = t.closest('[data-view]');
      if (nav) {
        var v = nav.getAttribute('data-view');
        if (v === 'entries') { renderProject(); markNav(nav); return; }
        if (v === 'recall')  { renderRecall(); markNav(nav); return; }
        if (v === 'search')  { renderSearch(); markNav(nav); return; }
        renderSave(); markNav(nav);
        return;
      }

      var sup = t.closest('[data-supersede]');
      if (sup) { supersedeDecision(sup.getAttribute('data-supersede'), sup); return; }

      var act = t.closest('[data-act]');
      if (!act) return;
      var a = act.getAttribute('data-act');
      if (a === 'clear-filters') {
        ev.preventDefault();
        STATE.q = ''; STATE.origin = 'all'; STATE.kind = 'all'; STATE.neverOnly = false;
        renderProject();
      }
      else if (a === 'toggle-never') { STATE.neverOnly = !STATE.neverOnly; renderProject(); }
      else if (a === 'retract')      { retractSelected(); }
      else if (a === 'promote')      { promoteSelected(); }
      else if (a === 'edit-entry')   { toast('Editing is not wired up yet'); }
      else if (a === 'do-recall')    { runRecall(); }
      else if (a === 'toggle-sidebar') toggleSidebar();
      else if (a === 'close-sidebar') closeSidebarOverlay();
      else if (a === 'save-here' || a === 'do-save-nav') renderSave();
      else if (a === 'do-save') doSave();
      else if (a === 'search-here') renderSearch();
      else if (a === 'do-search') doSearch();
      else if (a === 'context') renderContext();
      else if (a === 'back') renderProject();
      else if (a === 'copy-ctx') {
        var txt = el('ctx').textContent;
        if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { toast('copied'); });
        else toast('copy not available');
      }
      else if (a === 'download-ctx') {
        var blob = new Blob([el('ctx').textContent], { type: 'text/markdown' });
        var url = URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.href = url; link.download = 'agent.md';
        document.body.appendChild(link); link.click(); link.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        toast('agent.md downloaded');
      }
    });

    /** Light up the sidebar item just used, and clear the others. */
    function markNav(node) {
      document.querySelectorAll('[data-view]').forEach(function (n) { n.removeAttribute('data-active'); });
      document.querySelectorAll('[data-project]').forEach(function (n) { n.removeAttribute('data-active'); });
      if (node) node.setAttribute('data-active', 'true');
    }

    // \u2500\u2500 keyboard \u2500\u2500
    //
    // A list you can only reach with the mouse is a list you stop reading. The
    // hints are printed under it, so they have to work.
    function moveSel(step) {
      var list = visibleEntries();
      if (!list.length) return;
      var at = list.findIndex(function (e) { return e.id === STATE.sel; });
      var next = at < 0 ? 0 : Math.min(list.length - 1, Math.max(0, at + step));
      STATE.sel = list[next].id;
      STATE.dtab = 'entry';
      paintList();
      var node = document.querySelector('[data-entry="' + STATE.sel + '"]');
      if (node && node.scrollIntoView) node.scrollIntoView({ block: 'nearest' });
    }

    async function retractSelected() {
      var e = selectedEntry();
      if (!e) return;
      if (!window.confirm('Retract "' + e.title + '"? It stops being recalled as true.')) return;
      try {
        await getJSON('/api/decisions/' + encodeURIComponent(e.id) + '/supersede', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ reason: 'Retracted from the dashboard' }),
        });
        toast('retracted');
        STATE.sel = null;
        renderProject();
      } catch (err) { toast('could not retract: ' + err.message); }
    }

    function promoteSelected() {
      var e = selectedEntry();
      if (!e) return;
      // Deliberately not silently doing nothing: the button is in the mockup,
      // the backing endpoint is not built, and a button that appears to work
      // is worse than one that says it does not.
      toast('Promoting to all projects is not wired up yet');
    }

    // \u2500\u2500 recall tester \u2500\u2500
    //
    // The one question the dashboard could not answer: paste a failure and see
    // what DevBrain would hand an agent. Reading the entries tells you what is
    // stored; this tells you what comes back, which is the thing that matters
    // and the thing that was quietly broken for months.
    function renderRecall(prefill) {
      STATE.view = 'recall';
      el('main').innerHTML =
        '<div class="phead2"><div><h1>Recall tester</h1>' +
        '<div class="pstack"><span>Paste a failure. See what memory would hand the agent.</span></div>' +
        '</div><div class="pactions">' +
        '<button class="btn2" data-act="back">Back to entries</button></div></div>' +
        '<div class="rt">' +
        '<textarea class="in" id="rt-q" placeholder="Paste an error, or any line a command failed with&hellip;">' +
        esc(prefill || '') + '</textarea>' +
        '<div class="row" style="margin-top:10px"><button class="btn2 primary" data-act="do-recall">Test recall</button></div>' +
        '<div id="rt-out"></div></div>';
      var f = el('rt-q');
      if (f) f.focus();
    }

    async function runRecall() {
      var q = (el('rt-q').value || '').trim();
      var out = el('rt-out');
      if (!q) { out.innerHTML = '<div class="empty">Nothing to look up.</div>'; return; }
      out.innerHTML = '<div class="empty">searching&hellip;</div>';
      try {
        var r = await getJSON('/api/search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: q, limit: 5 }),
        });
        var hits = r.results || [];
        if (!hits.length) {
          // The useful negative. An agent hitting this failure would be told
          // nothing, and that is worth seeing plainly.
          out.innerHTML = '<div class="empty">No match. An agent hitting this failure would get nothing from memory.</div>';
          return;
        }
        out.innerHTML = '<div class="rthits">' + hits.map(function (h) {
          return '<div class="rthit"><div class="rth">' +
            '<span class="et-' + esc(h.type) + '">' + esc(String(h.type).toUpperCase()) + '</span>' +
            '<span>' + esc(h.project || '') + '</span>' +
            '<span>' + esc(h.match || '') + '</span>' +
            (h.matchType === 'pattern' ? '<span style="color:var(--green)">error pattern</span>' : '') +
            '</div>' +
            '<div class="rtt">' + esc(h.title) + '</div></div>';
        }).join('') + '</div>';
      } catch (e) {
        out.innerHTML = fail('could not run the lookup', e.message);
      }
    }

    // \u2500\u2500 sidebar state \u2500\u2500
    //
    // Narrow screens get the offcanvas panel, which is open or shut; wider ones
    // get the column, which is expanded or collapsed to icons. The collapsed
    // choice is remembered, because a sidebar that reopens itself on every
    // page load is one the user has to close again every time.

    function isNarrow() { return window.matchMedia('(max-width: 860px)').matches; }

    function closeSidebarOverlay() {
      el('sidebar').classList.remove('open');
      el('sidebar-backdrop').classList.remove('open');
    }

    function setCollapsed(collapsed) {
      document.body.setAttribute('data-sidebar', collapsed ? 'collapsed' : 'expanded');
      try { localStorage.setItem('devbrain:sidebar', collapsed ? 'collapsed' : 'expanded'); } catch (e) {}
    }

    function toggleSidebar() {
      if (isNarrow()) {
        var open = el('sidebar').classList.toggle('open');
        el('sidebar-backdrop').classList.toggle('open', open);
        return;
      }
      setCollapsed(document.body.getAttribute('data-sidebar') !== 'collapsed');
    }

    // The shortcut shadcn's Sidebar uses, on both platforms.
    /** Typing in a field is typing, not a shortcut. */
    function inField(t) {
      if (!t || !t.tagName) return false;
      var tag = t.tagName.toLowerCase();
      return tag === 'input' || tag === 'textarea' || tag === 'select' || t.isContentEditable;
    }

    document.addEventListener('keydown', function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && !ev.altKey && (ev.key === 'b' || ev.key === 'B')) {
        ev.preventDefault();
        toggleSidebar();
        return;
      }
      if ((ev.ctrlKey || ev.metaKey) && !ev.altKey && (ev.key === 'k' || ev.key === 'K')) {
        ev.preventDefault();
        renderSearch();
        return;
      }
      if (ev.key === 'Escape') {
        if (inField(ev.target)) { ev.target.blur(); return; }
        if (isNarrow()) closeSidebarOverlay();
        return;
      }
      if (inField(ev.target) || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      // Only where there is a list to move through.
      if (!el('mdlist')) return;
      if (ev.key === 'j')      { ev.preventDefault(); moveSel(1); }
      else if (ev.key === 'k') { ev.preventDefault(); moveSel(-1); }
      else if (ev.key === 'r') { ev.preventDefault(); retractSelected(); }
      else if (ev.key === 'e') { ev.preventDefault(); toast('Editing is not wired up yet'); }
      else if (ev.key === 't') {
        ev.preventDefault();
        var sel = selectedEntry();
        // Seeded with the entry's own error text: the question the tester
        // answers is whether this entry comes back for that failure.
        renderRecall(sel ? (sel.errorPattern || sel.title) : '');
      }
      else if (ev.key === '/') {
        ev.preventDefault();
        var f = el('f-q');
        if (f) f.focus();
      }
    });

    try {
      setCollapsed(localStorage.getItem('devbrain:sidebar') === 'collapsed');
    } catch (e) {
      setCollapsed(false);
    }

    paintShellIcons();
    loadStorage();
    loadProjects();
  <\/script>
</body>
</html>`;

const HTML_LANDING = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>DevBrain \u2014 long-term memory for coding agents</title>
<meta name="description" content="A Claude Code plugin that gives your agent long-term memory: what it fixed, decided and learned, read back before the next task.">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&amp;family=Geist+Mono:wght@400;500&amp;display=swap">
<style>
body{margin:0;background:#0a0a0a}
a{color:#c8c8c8;text-decoration:none}a:hover{color:#f2f2f2}
</style>
<style>button[data-copy]:hover{color:#f2f2f2}</style>
</head>
<body>
<div style="width: 100%; min-height: 100%; background: #0a0a0a; color: #c8c8c8; font-family: Geist, system-ui, sans-serif; font-size: 16px; line-height: 1.6">

<header style="position: sticky; top: 0; z-index: 10; background: rgba(10,10,10,0.85); backdrop-filter: blur(10px); border-bottom: 1px solid #222222">
<nav style="max-width: 1200px; margin: 0 auto; padding: 14px 32px; display: flex; flex-wrap: wrap; align-items: center; gap: 24px">
<a href="#top" style="display: flex; align-items: center; gap: 10px; color: #f2f2f2; font-weight: 600; font-size: 15px">
<span style="width: 28px; height: 28px; border-radius: 6px; background: #ff7a17; display: flex; align-items: center; justify-content: center">
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 16.4 12.6 6.2M12.6 6.2 18 15.8M7 16.4 18 15.8" stroke="#0a0a0a" stroke-width="1.9" stroke-linecap="round"></path><circle cx="6.8" cy="16.6" r="3.2" fill="#0a0a0a"></circle><circle cx="12.7" cy="6" r="2.2" fill="#0a0a0a"></circle><circle cx="18.2" cy="15.8" r="2.2" fill="#0a0a0a"></circle></svg>
</span>
devbrain
</a>
<div style="display: flex; flex-wrap: wrap; gap: 22px; font-size: 14px; flex: 1 1 320px">
<a href="#features">Features</a>
<a href="#how">How it works</a>
<a href="#tools">Tools</a>
<a href="#faq">FAQ</a>
<a href="https://github.com/pushthev1be/devbrain#readme">Docs</a>
</div>
<div style="display: flex; gap: 10px; align-items: center">
<a href="https://github.com/pushthev1be/devbrain" aria-label="DevBrain on GitHub" style="height: 34px; padding: 0 12px; border: 1px solid #222222; border-radius: 6px; display: flex; align-items: center; gap: 8px; color: #f2f2f2; font-family: 'Geist Mono', monospace; font-size: 13px">
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"></path></svg>
GitHub
</a>
<a href="/demo" style="height: 34px; padding: 0 12px; display: flex; align-items: center; color: #c8c8c8; font-size: 14px">Watch a session</a>
<a href="/app" style="height: 34px; padding: 0 12px; border: 1px solid #222222; border-radius: 6px; display: flex; align-items: center; color: #f2f2f2; font-size: 14px">Open app</a>
<a href="#install" style="height: 34px; padding: 0 14px; border-radius: 6px; background: #f2f2f2; color: #0a0a0a; font-size: 14px; font-weight: 500; display: flex; align-items: center">Install</a>
</div>
</nav>
</header>

<section id="top" style="max-width: 1200px; margin: 0 auto; padding: 88px 32px 72px; display: flex; flex-wrap: wrap; gap: 56px; align-items: center">
<div style="flex: 1 1 460px; min-width: 0; display: flex; flex-direction: column; gap: 28px">
<div style="align-self: flex-start; height: 28px; padding: 0 12px; border: 1px solid #222222; border-radius: 999px; background: #111111; display: flex; align-items: center; gap: 10px; font-family: 'Geist Mono', monospace; font-size: 12px; color: #8f8f8f">
<span style="width: 6px; height: 6px; border-radius: 999px; background: #ff7a17"></span>
Claude Code plugin \xB7 MCP server \xB7 MIT
</div>
<h1 style="margin: 0; font-size: 68px; line-height: 1.04; letter-spacing: -0.035em; font-weight: 600; color: #f2f2f2">Your coding agent forgets. <span style="color: #ff7a17">DevBrain doesn't.</span></h1>
<p style="margin: 0; max-width: 540px; font-size: 20px; line-height: 1.5; color: #8f8f8f">A Claude Code plugin that gives your agent long-term memory. It writes down what it fixes and decides as it works, then reads it back before the next task, matching on your wording and on the exact error text.</p>
<div style="display: flex; align-items: center; gap: 12px; height: 48px; padding: 0 8px 0 16px; border: 1px solid #333333; border-radius: 6px; background: #111111; font-family: 'Geist Mono', monospace; font-size: 14px; color: #f2f2f2; max-width: 520px">
<span style="color: #8a8a8a">&gt;</span>
<span style="flex: 1 1 auto; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">/plugin marketplace add pushthev1be/devbrain</span>
<button type="button" style="height: 32px; padding: 0 12px; border: 1px solid #222222; border-radius: 6px; background: transparent; color: #8f8f8f; font-family: 'Geist Mono', monospace; font-size: 12px; cursor: pointer">copy</button>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center">
<a href="#install" style="height: 44px; padding: 0 20px; border-radius: 999px; background: #f2f2f2; color: #0a0a0a; font-family: 'Geist Mono', monospace; font-size: 13px; display: flex; align-items: center; gap: 8px">
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"></rect><path d="M5 15V5a2 2 0 0 1 2-2h10"></path></svg>
Install in Claude Code
</a>
<a href="https://github.com/pushthev1be/devbrain" style="height: 44px; padding: 0 22px; border-radius: 999px; border: 1px solid #333333; color: #f2f2f2; font-size: 14px; display: flex; align-items: center; gap: 8px">
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"></path></svg>
Star on GitHub
</a>
<a href="#how" style="font-size: 14px; padding: 0 8px">How it works \u2192</a>
</div>
</div>

<div style="flex: 1 1 480px; min-width: 0; border: 1px solid #222222; border-radius: 10px; background: #111111; overflow: hidden; box-shadow: 0 30px 80px -40px rgba(0,0,0,0.9)">
<div style="height: 40px; padding: 0 14px; border-bottom: 1px solid #222222; display: flex; align-items: center; gap: 12px; font-family: 'Geist Mono', monospace; font-size: 12px; color: #8a8a8a">
<span style="display: flex; gap: 6px"><span style="width: 9px; height: 9px; border-radius: 999px; background: #333333"></span><span style="width: 9px; height: 9px; border-radius: 999px; background: #333333"></span><span style="width: 9px; height: 9px; border-radius: 999px; background: #333333"></span></span>
<span style="flex: 1 1 auto">agent session \xB7 tool call</span>
<span style="color: #ff7a17">\u25CF live</span>
</div>
<div style="padding: 20px; font-family: 'Geist Mono', monospace; font-size: 13px; line-height: 1.75; display: flex; flex-direction: column; gap: 14px">
<div><span style="color: #8a8a8a">you \u203A</span> <span style="color: #f2f2f2">the build fails with TS2307: Cannot find module 'vitest'</span></div>
<div style="border: 1px solid #222222; border-radius: 6px; background: #0a0a0a; padding: 12px 14px">
<div style="color: #8a8a8a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">search_knowledge({ error_pattern: "error TS2307: Cannot find module 'vitest'\u2026" })</div>
<div style="display: grid; grid-template-columns: 52px 76px minmax(0, 1fr); column-gap: 12px; margin-top: 8px">
<span style="color: #ff7a17">exact</span><span style="color: #8f8f8f">fix</span><span style="color: #f2f2f2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">Docker build compiled test files: exclude *.test.ts</span>
<span style="color: #8f8f8f">related</span><span style="color: #8f8f8f">decision</span><span style="color: #c8c8c8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">Image installs workspace deps only</span>

</div>
</div>
<div><span style="color: #8a8a8a">agent \u203A</span> <span style="color: #c8c8c8">We hit this last week. The Docker image skips dev dependencies, so tsc can't compile the test files. Excluding *.test.ts in this package's tsconfig, same as before.</span></div>
<div style="display: flex; flex-wrap: wrap; gap: 8px; padding-top: 4px">
<span style="padding: 2px 10px; border: 1px solid #222222; border-radius: 999px; color: #8f8f8f; font-size: 12px">1 exact match</span>
<span style="padding: 2px 10px; border: 1px solid #222222; border-radius: 999px; color: #8f8f8f; font-size: 12px">0 files re-read</span>
</div>
</div>
</div>
</section>

<section style="border-top: 1px solid #222222; border-bottom: 1px solid #222222">
<div style="max-width: 1200px; margin: 0 auto; padding: 28px 32px; display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px">
<span style="font-family: 'Geist Mono', monospace; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: #8a8a8a">Runs in</span>
<div style="display: flex; flex-wrap: wrap; gap: 10px">
<span style="height: 34px; padding: 0 14px; border: 1px solid #222222; border-radius: 6px; background: #111111; display: flex; align-items: center; font-size: 14px; color: #c8c8c8">Claude Code</span>
<span style="height: 34px; padding: 0 14px; border: 1px dashed #333333; border-radius: 6px; display: flex; align-items: center; font-size: 14px; color: #8f8f8f">+ any MCP client, over stdio or HTTP</span>
</div>
</div>
</section>

<section id="features" style="max-width: 1200px; margin: 0 auto; padding: 96px 32px; display: flex; flex-direction: column; gap: 48px">
<div style="display: flex; flex-direction: column; gap: 14px; max-width: 720px">
<span style="font-family: 'Geist Mono', monospace; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: #ff7a17">Features</span>
<h2 style="margin: 0; font-size: 48px; line-height: 1.08; letter-spacing: -0.035em; font-weight: 560; color: #f2f2f2">Context that survives the session.</h2>
<p style="margin: 0; font-size: 18px; color: #8f8f8f">Every new chat starts from zero. DevBrain gives the agent a place to put what it learned and a way to find it again.</p>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1px; background: #222222; border: 1px solid #222222; border-radius: 10px; overflow: hidden">

<div style="background: #0a0a0a; padding: 28px; display: flex; flex-direction: column; gap: 14px">
<h3 style="margin: 0; font-family: 'Geist Mono', monospace; font-size: 16px; font-weight: 500; color: #f2f2f2">Matches the exact error</h3>
<p style="margin: 0; font-size: 15px; color: #8f8f8f">Paste the failing line and the fix you saved for it comes back. Plain-words questions match on wording too. No model, no embeddings.</p>
<div style="margin-top: auto; border: 1px solid #222222; border-radius: 6px; background: #111111; padding: 14px; font-family: 'Geist Mono', monospace; font-size: 12px; display: flex; flex-direction: column; gap: 8px">
<div style="display: flex; justify-content: space-between; color: #8a8a8a"><span>error_pattern</span><span>search_knowledge</span></div>
<div style="height: 32px; padding: 0 10px; border-radius: 4px; background: #f2f2f2; color: #0a0a0a; display: flex; align-items: center; white-space: nowrap; overflow: hidden">ECONNREFUSED 127.0.0.1:27017</div>
<div style="display: flex; align-items: center; gap: 10px; color: #c8c8c8"><span style="flex: 0 0 64px; color: #ff7a17">exact</span>fix: start mongod before tests</div>
<div style="display: flex; align-items: center; gap: 10px; color: #c8c8c8"><span style="flex: 0 0 64px; color: #8a8a8a">related</span>decision: tests use a local db</div>
</div>
</div>

<div style="background: #0a0a0a; padding: 28px; display: flex; flex-direction: column; gap: 14px">
<h3 style="margin: 0; font-family: 'Geist Mono', monospace; font-size: 16px; font-weight: 500; color: #f2f2f2">Your machine, your data</h3>
<p style="margin: 0; font-size: 15px; color: #8f8f8f">By default memory is a file on your own machine. Add a MongoDB you own to share it across machines or a team. Keys and tokens are redacted before anything is stored.</p>
<div style="margin-top: auto; border: 1px solid #222222; border-radius: 6px; background: #111111; padding: 14px; font-family: 'Geist Mono', monospace; font-size: 12px; line-height: 1.8; color: #c8c8c8">
<div style="color: #8a8a8a">where memory lives</div>
<div style="white-space: pre">default   <span style="color: #ff7a17">~/.devbrain/db.json</span></div>
<div style="white-space: pre">shared    mongodb+srv://\u2026</div>
<div style="white-space: pre">secrets   [redacted]</div>
</div>
</div>

<div style="background: #0a0a0a; padding: 28px; display: flex; flex-direction: column; gap: 14px">
<h3 style="margin: 0; font-family: 'Geist Mono', monospace; font-size: 16px; font-weight: 500; color: #f2f2f2">Knows which project</h3>
<p style="margin: 0; font-size: 15px; color: #8f8f8f">Every entry is tagged with its project. The current repo's history comes first, and a fix from another repo still turns up, labelled as such.</p>
<div style="margin-top: auto; border: 1px solid #222222; border-radius: 6px; background: #111111; padding: 14px; font-family: 'Geist Mono', monospace; font-size: 12px; display: flex; flex-direction: column; gap: 8px">
<div style="display: flex; justify-content: space-between; color: #c8c8c8"><span>oracle-odds</span><span style="color: #ff7a17">this project</span></div>
<div style="display: flex; justify-content: space-between; color: #c8c8c8"><span>renbite-api</span><span style="color: #8a8a8a">other project</span></div>
<div style="display: flex; justify-content: space-between; color: #c8c8c8"><span>power-house</span><span style="color: #8a8a8a">other project</span></div>
</div>
</div>

</div>
</section>

<section id="how" style="border-top: 1px solid #222222; background: #0b0b0b">
<div style="max-width: 1200px; margin: 0 auto; padding: 96px 32px; display: flex; flex-direction: column; gap: 48px">
<div style="display: flex; flex-direction: column; gap: 14px; max-width: 720px">
<span style="font-family: 'Geist Mono', monospace; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: #ff7a17">How it works</span>
<h2 style="margin: 0; font-size: 48px; line-height: 1.08; letter-spacing: -0.035em; font-weight: 560; color: #f2f2f2">From one fix to the next session.</h2>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px">

<div style="border: 1px solid #222222; border-radius: 10px; background: #111111; padding: 24px; display: flex; flex-direction: column; gap: 12px">
<span style="font-family: 'Geist Mono', monospace; font-size: 13px; color: #ff7a17">01</span>
<h3 style="margin: 0; font-size: 20px; font-weight: 560; color: #f2f2f2">Capture</h3>
<p style="margin: 0; font-size: 15px; color: #8f8f8f">The agent calls <code style="font-family: 'Geist Mono', monospace; color: #f2f2f2">save_entry</code> when it fixes a bug, makes a decision or learns something, with the exact error text attached.</p>
</div>

<div style="border: 1px solid #222222; border-radius: 10px; background: #111111; padding: 24px; display: flex; flex-direction: column; gap: 12px">
<span style="font-family: 'Geist Mono', monospace; font-size: 13px; color: #ff7a17">02</span>
<h3 style="margin: 0; font-size: 20px; font-weight: 560; color: #f2f2f2">Redact</h3>
<p style="margin: 0; font-size: 15px; color: #8f8f8f">API keys, tokens and connection strings are scrubbed out, and the entry is tagged with its project, type and time.</p>
</div>

<div style="border: 1px solid #222222; border-radius: 10px; background: #111111; padding: 24px; display: flex; flex-direction: column; gap: 12px">
<span style="font-family: 'Geist Mono', monospace; font-size: 13px; color: #ff7a17">03</span>
<h3 style="margin: 0; font-size: 20px; font-weight: 560; color: #f2f2f2">Store</h3>
<p style="margin: 0; font-size: 15px; color: #8f8f8f">It's written to a local file, or to MongoDB if you've set one up to share memory.</p>
</div>

<div style="border: 1px solid #222222; border-radius: 10px; background: #111111; padding: 24px; display: flex; flex-direction: column; gap: 12px">
<span style="font-family: 'Geist Mono', monospace; font-size: 13px; color: #ff7a17">04</span>
<h3 style="margin: 0; font-size: 20px; font-weight: 560; color: #f2f2f2">Recall</h3>
<p style="margin: 0; font-size: 15px; color: #8f8f8f">Next session opens with a briefing, and a failing command is matched against past fixes before you ask.</p>
</div>

</div>
<div style="border: 1px solid #222222; border-radius: 10px; background: #0a0a0a; padding: 20px 24px; display: flex; flex-wrap: wrap; align-items: center; gap: 12px; font-family: 'Geist Mono', monospace; font-size: 13px; color: #c8c8c8">
<span style="padding: 6px 12px; border: 1px solid #333333; border-radius: 6px">agent</span>
<span style="color: #8a8a8a">\u2014 MCP \u2192</span>
<span style="padding: 6px 12px; border: 1px solid #ff7a17; border-radius: 6px; color: #f2f2f2">devbrain</span>
<span style="color: #8a8a8a">\u2014 redact \u2192</span>
<span style="padding: 6px 12px; border: 1px solid #333333; border-radius: 6px">local file</span>
<span style="color: #8a8a8a">or</span>
<span style="padding: 6px 12px; border: 1px solid #333333; border-radius: 6px">your MongoDB</span>
</div>
</div>
</section>

<section id="tools" style="border-top: 1px solid #222222">
<div style="max-width: 1200px; margin: 0 auto; padding: 96px 32px; display: flex; flex-wrap: wrap; gap: 48px">
<div style="flex: 1 1 320px; display: flex; flex-direction: column; gap: 14px">
<span style="font-family: 'Geist Mono', monospace; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: #ff7a17">MCP tools</span>
<h2 style="margin: 0; font-size: 48px; line-height: 1.08; letter-spacing: -0.035em; font-weight: 560; color: #f2f2f2">Three tools. No new habits.</h2>
<p style="margin: 0; font-size: 18px; color: #8f8f8f">The agent picks them up from the server manifest. You keep working the way you already do.</p>
</div>
<div style="flex: 2 1 560px; min-width: 0; border: 1px solid #222222; border-radius: 10px; overflow: hidden">
<div style="display: grid; grid-template-columns: minmax(140px, 200px) minmax(0, 1fr); border-bottom: 1px solid #222222; background: #111111; font-family: 'Geist Mono', monospace; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: #8a8a8a">
<span style="padding: 12px 20px">Tool</span><span style="padding: 12px 20px">What it does</span>
</div>
<div style="display: grid; grid-template-columns: minmax(140px, 200px) minmax(0, 1fr); border-bottom: 1px solid #222222">
<span style="padding: 18px 20px; font-family: 'Geist Mono', monospace; font-size: 14px; color: #f2f2f2">get_context</span><span style="padding: 18px 20px; font-size: 15px; color: #8f8f8f">At the start of a task: the ranked history that bears on it.</span>
</div>
<div style="display: grid; grid-template-columns: minmax(140px, 200px) minmax(0, 1fr); border-bottom: 1px solid #222222">
<span style="padding: 18px 20px; font-family: 'Geist Mono', monospace; font-size: 14px; color: #f2f2f2">search_knowledge</span><span style="padding: 18px 20px; font-size: 15px; color: #8f8f8f">Before debugging: finds past fixes by the exact error text or by description.</span>
</div>
<div style="display: grid; grid-template-columns: minmax(140px, 200px) minmax(0, 1fr)">
<span style="padding: 18px 20px; font-family: 'Geist Mono', monospace; font-size: 14px; color: #f2f2f2">save_entry</span><span style="padding: 18px 20px; font-size: 15px; color: #8f8f8f">After a fix or decision: records it. Pass an old entry's id as supersedes to retract what turned out wrong.</span>
</div>
</div>
</div>
</section>

<section id="install" style="border-top: 1px solid #222222; background: #0b0b0b">
<div style="max-width: 1200px; margin: 0 auto; padding: 96px 32px; display: flex; flex-wrap: wrap; gap: 48px">
<div style="flex: 1 1 380px; display: flex; flex-direction: column; gap: 28px">
<div style="display: flex; flex-direction: column; gap: 14px">
<span style="font-family: 'Geist Mono', monospace; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: #ff7a17">Install</span>
<h2 style="margin: 0; font-size: 48px; line-height: 1.08; letter-spacing: -0.035em; font-weight: 560; color: #f2f2f2">Two commands in Claude Code.</h2>
</div>
<div style="display: flex; gap: 16px">
<span style="flex: 0 0 28px; height: 28px; border: 1px solid #333333; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-family: 'Geist Mono', monospace; font-size: 12px; color: #f2f2f2">1</span>
<div><div style="color: #f2f2f2; font-weight: 500">Add the marketplace</div><div style="font-size: 15px; color: #8f8f8f">One line registers DevBrain's plugin source with Claude Code.</div></div>
</div>
<div style="display: flex; gap: 16px">
<span style="flex: 0 0 28px; height: 28px; border: 1px solid #333333; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-family: 'Geist Mono', monospace; font-size: 12px; color: #f2f2f2">2</span>
<div><div style="color: #f2f2f2; font-weight: 500">Install the plugin</div><div style="font-size: 15px; color: #8f8f8f">No account and no database needed. Memory starts as a local file.</div></div>
</div>
<div style="display: flex; gap: 16px">
<span style="flex: 0 0 28px; height: 28px; border: 1px solid #333333; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-family: 'Geist Mono', monospace; font-size: 12px; color: #f2f2f2">3</span>
<div><div style="color: #f2f2f2; font-weight: 500">Work as usual</div><div style="font-size: 15px; color: #8f8f8f">The agent saves what it fixes and decides. Next session starts with a briefing of it.</div></div>
</div>
</div>
<div style="flex: 1 1 460px; min-width: 0; border: 1px solid #222222; border-radius: 10px; background: #111111; overflow: hidden">
<div style="height: 40px; padding: 0 8px 0 16px; border-bottom: 1px solid #222222; display: flex; align-items: center; justify-content: space-between; font-family: 'Geist Mono', monospace; font-size: 12px; color: #8a8a8a">
<span>claude code</span>
<button type="button" style="height: 28px; padding: 0 10px; border: 1px solid #222222; border-radius: 6px; background: transparent; color: #8f8f8f; font-family: 'Geist Mono', monospace; font-size: 12px; cursor: pointer">copy</button>
</div>
<div style="padding: 20px; font-family: 'Geist Mono', monospace; font-size: 13px; line-height: 1.8; color: #c8c8c8; overflow-x: auto">
<div style="white-space: pre"><span style="color: #8a8a8a">&gt;</span> <span style="color: #f2f2f2">/plugin marketplace add</span> <span style="color: #ff7a17">pushthev1be/devbrain</span></div>
<div style="white-space: pre"><span style="color: #8a8a8a">&gt;</span> <span style="color: #f2f2f2">/plugin install</span> <span style="color: #ff7a17">devbrain@devbrain</span></div>
<div style="white-space: pre"> </div>
<div style="white-space: pre; color: #8a8a8a"># optional: one memory across machines or a team</div>
<div style="white-space: pre"><span style="color: #8a8a8a">&gt;</span> <span style="color: #f2f2f2">/plugin configure</span> <span style="color: #ff7a17">devbrain</span><span style="color: #8a8a8a">   \u2192 MongoDB connection string</span></div>
</div>
</div>
</div>
</section>

<section id="faq" style="border-top: 1px solid #222222">
<div style="max-width: 1200px; margin: 0 auto; padding: 96px 32px; display: flex; flex-wrap: wrap; gap: 48px">
<div style="flex: 1 1 320px">
<span style="font-family: 'Geist Mono', monospace; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: #ff7a17">FAQ</span>
<h2 style="margin: 14px 0 0; font-size: 48px; line-height: 1.08; letter-spacing: -0.035em; font-weight: 560; color: #f2f2f2">Questions people ask first.</h2>
</div>
<div style="flex: 2 1 560px; min-width: 0; display: flex; flex-direction: column">
<div style="padding: 22px 0; border-top: 1px solid #222222"><div style="color: #f2f2f2; font-weight: 500; font-size: 17px">Do I need a database?</div><div style="margin-top: 6px; font-size: 15px; color: #8f8f8f">No. Memory is a JSON file at ~/.devbrain/db.json by default. Set a MongoDB connection string only if you want one memory across machines; the free Atlas tier is enough.</div></div>
<div style="padding: 22px 0; border-top: 1px solid #222222"><div style="color: #f2f2f2; font-weight: 500; font-size: 17px">Does it use an AI model or send my code anywhere?</div><div style="margin-top: 6px; font-size: 15px; color: #8f8f8f">No. It runs no model and makes no embeddings: your agent writes each entry, and DevBrain matches on wording and exact error text. With the default local file, nothing leaves your machine.</div></div>
<div style="padding: 22px 0; border-top: 1px solid #222222"><div style="color: #f2f2f2; font-weight: 500; font-size: 17px">Can two agents share one memory?</div><div style="margin-top: 6px; font-size: 15px; color: #8f8f8f">Yes. Point both at the same MongoDB, and whatever one saves the other can find.</div></div>
<div style="padding: 22px 0; border-top: 1px solid #222222; border-bottom: 1px solid #222222"><div style="color: #f2f2f2; font-weight: 500; font-size: 17px">How do I remove something it got wrong?</div><div style="margin-top: 6px; font-size: 15px; color: #8f8f8f">Tell the agent what's actually true. It saves the correction with the old entry's id as <code style="font-family: 'Geist Mono', monospace; color: #f2f2f2">supersedes</code>, and the wrong one stops being recalled.</div></div>
</div>
</div>
</section>

<section style="border-top: 1px solid #222222">
<div style="max-width: 1200px; margin: 0 auto; padding: 96px 32px; display: flex; flex-direction: column; align-items: center; gap: 24px; text-align: center">
<h2 style="margin: 0; font-size: 56px; line-height: 1.04; letter-spacing: -0.035em; font-weight: 600; color: #f2f2f2; max-width: 760px">Stop re-explaining your codebase.</h2>
<p style="margin: 0; font-size: 18px; color: #8f8f8f">Give your agent a memory. Two commands, no account.</p>
<div style="display: flex; flex-wrap: wrap; gap: 12px; justify-content: center">
<a href="#install" style="height: 44px; padding: 0 22px; border-radius: 999px; background: #ff7a17; color: #0a0a0a; font-size: 14px; font-weight: 500; display: flex; align-items: center">Install DevBrain</a>
<a href="https://github.com/pushthev1be/devbrain" style="height: 44px; padding: 0 22px; border-radius: 999px; border: 1px solid #333333; color: #f2f2f2; font-size: 14px; display: flex; align-items: center">View source</a>
</div>
</div>
</section>

<footer style="border-top: 1px solid #222222">
<div style="max-width: 1200px; margin: 0 auto; padding: 48px 32px; display: flex; flex-wrap: wrap; gap: 32px; justify-content: space-between; font-size: 14px">
<div style="display: flex; flex-direction: column; gap: 8px; max-width: 320px">
<span style="color: #f2f2f2; font-weight: 600">devbrain</span>
<span style="color: #8f8f8f">Long-term memory for coding agents. Built by Simon Olawuyi.</span>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 56px">
<div style="display: flex; flex-direction: column; gap: 8px"><span style="font-family: 'Geist Mono', monospace; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: #8a8a8a">Product</span><a href="#features">Features</a><a href="#how">How it works</a><a href="#tools">Tools</a></div>
<div style="display: flex; flex-direction: column; gap: 8px"><span style="font-family: 'Geist Mono', monospace; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: #8a8a8a">Resources</span><a href="https://github.com/pushthev1be/devbrain">GitHub</a><a href="#install">Install</a><a href="#faq">FAQ</a></div>
<div style="display: flex; flex-direction: column; gap: 8px"><span style="font-family: 'Geist Mono', monospace; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: #8a8a8a">Elsewhere</span><a href="https://x.com/PUSHTHEVIBE">X / Twitter</a><a href="https://www.linkedin.com/in/simon-olawuyi-01986a316">LinkedIn</a></div>
</div>
</div>
<div style="max-width: 1200px; margin: 0 auto; padding: 0 32px 32px; font-family: 'Geist Mono', monospace; font-size: 12px; color: #8a8a8a">\xA9 2026 DevBrain \xB7 MIT License</div>
</footer>

</div>
<script>
document.querySelectorAll('button').forEach(function (b) {
  if (b.textContent.trim() !== 'copy') return;
  b.setAttribute('data-copy', '');
  b.addEventListener('click', function () {
    var scope = b.parentElement.parentElement;
    var lines = scope.innerText.split('\\n')
      .map(function (l) { return l.replace(/^\\s*>\\s*/, '').trim(); })
      .filter(function (l) { return /^\\/plugin (marketplace add|install) /.test(l); });
    navigator.clipboard.writeText(lines.join('\\n')).then(function () {
      b.textContent = 'copied';
      setTimeout(function () { b.textContent = 'copy'; }, 1500);
    });
  });
});
<\/script>
</body>
</html>
`;

const HTML_EXPLORER = `<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="utf-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1">\r
<title>DevBrain \u2014 memory explorer</title>\r
<link rel="icon" href="/favicon.svg" type="image/svg+xml">\r
<style>\r
:root{--bg:#0a0a0a;--panel:#111111;--line:#222222;--line2:#333333;--text:#c8c8c8;--hi:#f2f2f2;--dim:#8f8f8f;--mute:#8a8a8a;--accent:#ff7a17}\r
*{box-sizing:border-box}\r
html,body{margin:0;height:100%;background:var(--bg);color:var(--text);font-family:Geist,Inter,system-ui,-apple-system,'Segoe UI',sans-serif;font-size:15px;line-height:1.55}\r
a{color:var(--text);text-decoration:none}a:hover{color:var(--hi)}\r
button,input,select{font:inherit;color:inherit}\r
.mono{font-family:'Geist Mono',ui-monospace,'Cascadia Code',Consolas,monospace}\r
.app{display:grid;grid-template-columns:240px minmax(0,1fr) 380px;height:100vh}\r
aside.nav{border-right:1px solid var(--line);padding:16px;display:flex;flex-direction:column;gap:20px;overflow:auto}\r
.brand{display:flex;align-items:center;gap:10px;color:var(--hi);font-weight:600}\r
.brand .mark{width:28px;height:28px;border-radius:6px;background:var(--accent);display:flex;align-items:center;justify-content:center}\r
.label{font-family:'Geist Mono',ui-monospace,'Cascadia Code',Consolas,monospace;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--mute)}\r
select,input[type=search],input[type=password]{height:38px;width:100%;padding:0 10px;border:1px solid var(--line);border-radius:6px;background:var(--panel);color:var(--hi)}\r
nav.views{display:flex;flex-direction:column;gap:2px}\r
nav.views button,nav.views a{all:unset;cursor:pointer;height:36px;padding:0 10px;border-radius:6px;display:flex;align-items:center;gap:10px;color:var(--text);font-size:14px}\r
nav.views button:hover,nav.views a:hover{background:var(--panel);color:var(--hi)}\r
nav.views button[aria-current=page]{background:var(--panel);color:var(--hi);box-shadow:inset 2px 0 0 var(--accent)}\r
nav.views button:focus-visible,nav.views a:focus-visible,button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\r
.status{margin-top:auto;border:1px solid var(--line);border-radius:8px;padding:12px;display:flex;flex-direction:column;gap:6px;font-family:'Geist Mono',ui-monospace,'Cascadia Code',Consolas,monospace;font-size:12px}\r
.status .row{display:flex;justify-content:space-between;gap:8px}\r
.dot{display:inline-block;width:7px;height:7px;border-radius:99px;background:var(--mute);margin-right:6px}\r
.dot.ok{background:#3ddc97}.dot.bad{background:#ff5d5d}\r
main{overflow:auto;padding:28px 32px;display:flex;flex-direction:column;gap:20px}\r
h1{margin:0;font-size:22px;font-weight:600;letter-spacing:-.02em;color:var(--hi)}\r
.sub{color:var(--dim);font-size:14px}\r
.searchbar{display:flex;gap:10px;flex-wrap:wrap}\r
.searchbar input{flex:1 1 320px;height:44px;font-size:15px}\r
.searchbar select{flex:0 0 160px;height:44px;width:auto}\r
.btn{height:44px;padding:0 18px;border-radius:999px;border:0;background:var(--hi);color:#0a0a0a;font-weight:500;cursor:pointer}\r
.btn.ghost{background:transparent;color:var(--hi);border:1px solid var(--line2)}\r
.hint{color:var(--mute);font-size:13px}\r
table{width:100%;border-collapse:collapse;border:1px solid var(--line);border-radius:10px;overflow:hidden}\r
th{text-align:left;font-family:'Geist Mono',ui-monospace,'Cascadia Code',Consolas,monospace;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--mute);background:var(--panel);padding:10px 14px;border-bottom:1px solid var(--line)}\r
td{padding:12px 14px;border-bottom:1px solid var(--line);vertical-align:top}\r
tr:last-child td{border-bottom:0}\r
tbody tr{cursor:pointer}tbody tr:hover td{background:#0f0f0f}\r
tbody tr[aria-selected=true] td{background:#141414}\r
tbody tr:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}\r
.t-title{color:var(--hi)}.t-body{color:var(--dim);font-size:13px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\r
.kind{font-family:'Geist Mono',ui-monospace,'Cascadia Code',Consolas,monospace;font-size:12px;color:var(--dim)}\r
.match{font-family:'Geist Mono',ui-monospace,'Cascadia Code',Consolas,monospace;font-size:12px;color:var(--dim);white-space:nowrap}\r
.match.strong{color:var(--accent)}\r
.empty,.err{border:1px dashed var(--line2);border-radius:10px;padding:24px;color:var(--dim)}\r
.err{border-color:#5a2a2a;color:#ffb3b3}\r
aside.detail{border-left:1px solid var(--line);padding:24px;overflow:auto;display:flex;flex-direction:column;gap:14px}\r
aside.detail h2{margin:0;font-size:18px;font-weight:600;color:var(--hi);letter-spacing:-.01em}\r
.pre{white-space:pre-wrap;word-break:break-word;color:var(--text);font-size:14px}\r
.code{font-family:'Geist Mono',ui-monospace,'Cascadia Code',Consolas,monospace;font-size:12px;background:var(--panel);border:1px solid var(--line);border-radius:6px;padding:10px;white-space:pre-wrap;word-break:break-word;color:var(--hi)}\r
.tags{display:flex;flex-wrap:wrap;gap:6px}\r
.tag{padding:2px 10px;border:1px solid var(--line);border-radius:999px;font-size:12px;color:var(--dim);font-family:'Geist Mono',ui-monospace,'Cascadia Code',Consolas,monospace}\r
dl{margin:0;display:grid;grid-template-columns:110px minmax(0,1fr);gap:6px 12px;font-family:'Geist Mono',ui-monospace,'Cascadia Code',Consolas,monospace;font-size:12px}\r
dt{color:var(--mute)}dd{margin:0;color:var(--text);word-break:break-word}\r
.login{max-width:440px;margin:12vh auto;padding:28px;border:1px solid var(--line);border-radius:12px;background:var(--panel);display:flex;flex-direction:column;gap:14px}\r
.login h1{font-size:20px}\r
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}\r
.card{border:1px solid var(--line);border-radius:10px;padding:16px;background:var(--panel)}\r
.card .n{font-size:24px;color:var(--hi);font-weight:600}\r
[hidden]{display:none!important}\r
@media (max-width:1100px){.app{grid-template-columns:220px minmax(0,1fr)}aside.detail{grid-column:1/-1;border-left:0;border-top:1px solid var(--line)}.app{height:auto}}\r
@media (max-width:720px){.app{grid-template-columns:1fr}aside.nav{border-right:0;border-bottom:1px solid var(--line)}main{padding:20px 16px}.hide-sm{display:none}}\r
</style>\r
</head>\r
<body>\r
\r
<section class="login" id="login" hidden>\r
<div class="brand"><span class="mark"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 16.4 12.6 6.2M12.6 6.2 18 15.8M7 16.4 18 15.8" stroke="#0a0a0a" stroke-width="1.9" stroke-linecap="round"></path><circle cx="6.8" cy="16.6" r="3.2" fill="#0a0a0a"></circle><circle cx="12.7" cy="6" r="2.2" fill="#0a0a0a"></circle><circle cx="18.2" cy="15.8" r="2.2" fill="#0a0a0a"></circle></svg></span>devbrain</div>\r
<h1>Sign in to this DevBrain</h1>\r
<p class="sub">This server needs its token. It's kept in this tab only and sent to this server alone.</p>\r
<label class="label" for="token-input">DevBrain token</label>\r
<input type="password" id="token-input" autocomplete="off" spellcheck="false">\r
<button class="btn" id="token-save" type="button">Open memory</button>\r
<p class="err" id="login-err" hidden></p>\r
</section>\r
\r
<div class="app" id="app" hidden>\r
<aside class="nav">\r
<a class="brand" href="/"><span class="mark"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 16.4 12.6 6.2M12.6 6.2 18 15.8M7 16.4 18 15.8" stroke="#0a0a0a" stroke-width="1.9" stroke-linecap="round"></path><circle cx="6.8" cy="16.6" r="3.2" fill="#0a0a0a"></circle><circle cx="12.7" cy="6" r="2.2" fill="#0a0a0a"></circle><circle cx="18.2" cy="15.8" r="2.2" fill="#0a0a0a"></circle></svg></span>devbrain</a>\r
<div style="display:flex;flex-direction:column;gap:6px">\r
<label class="label" for="project">Project</label>\r
<select id="project"><option value="">All projects</option></select>\r
</div>\r
<nav class="views" aria-label="Views">\r
<button type="button" data-view="recall" aria-current="page">Recall</button>\r
<button type="button" data-view="all">All memories</button>\r
<a href="/dashboard">Graph &amp; activity \u2197</a>\r
<button type="button" data-view="settings">Settings</button>\r
</nav>\r
<div class="status" aria-live="polite">\r
<div class="row"><span>storage</span><span id="st-storage"><span class="dot"></span>\u2026</span></div>\r
<div class="row"><span>memories</span><span id="st-count">\u2026</span></div>\r
<div class="row"><span>projects</span><span id="st-projects">\u2026</span></div>\r
</div>\r
</aside>\r
\r
<main>\r
<section id="view-recall">\r
<div style="display:flex;flex-direction:column;gap:4px;margin-bottom:16px">\r
<h1>Recall</h1>\r
<span class="sub">Search the way your agent does: paste the exact error, or describe the problem.</span>\r
</div>\r
<form class="searchbar" id="search-form">\r
<input type="search" id="q" placeholder="error TS2307: Cannot find module\u2026" autocomplete="off" aria-label="Search memories">\r
<select id="category" aria-label="Category">\r
<option value="">All categories</option>\r
<option>auth</option><option>database</option><option>deployment</option><option>build</option><option>config</option><option>network</option><option>performance</option><option>ui</option><option>data</option><option>testing</option><option>security</option><option>other</option>\r
</select>\r
<button class="btn" type="submit">Search</button>\r
</form>\r
<p class="hint" style="margin:8px 0 16px">Same search the agent's <span class="mono">search_knowledge</span> tool runs. Results from other projects are labelled.</p>\r
<div id="results"><div class="empty">Search to see what DevBrain remembers.</div></div>\r
</section>\r
\r
<section id="view-all" hidden>\r
<div style="display:flex;flex-direction:column;gap:4px;margin-bottom:16px">\r
<h1 id="all-title">All memories</h1>\r
<span class="sub" id="all-sub">Pick a project to browse everything saved for it.</span>\r
</div>\r
<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px">\r
<select id="type-filter" aria-label="Type" style="width:180px"><option value="">All types</option></select>\r
<input type="search" id="all-filter" placeholder="Filter by text" aria-label="Filter memories" style="flex:1 1 240px">\r
</div>\r
<div id="all-list"></div>\r
</section>\r
\r
<section id="view-settings" hidden>\r
<h1 style="margin-bottom:16px">Settings</h1>\r
<div class="cards" id="stat-cards"></div>\r
<div style="margin-top:24px;display:flex;flex-direction:column;gap:10px;max-width:560px">\r
<span class="label">Connect Claude Code to this server</span>\r
<div class="code" id="connect-cmd"></div>\r
<p class="hint">Replace YOUR_TOKEN with this server's DEVBRAIN_TOKEN. Run it in your own terminal so the token stays out of chats.</p>\r
<button class="btn ghost" id="signout" type="button" style="align-self:flex-start">Forget token in this tab</button>\r
</div>\r
</section>\r
</main>\r
\r
<aside class="detail" id="detail">\r
<span class="label">Selected memory</span>\r
<div class="empty" id="detail-empty">Select a memory to see all of it.</div>\r
<div id="detail-body" hidden></div>\r
</aside>\r
</div>\r
\r
<script>\r
(function () {\r
  var KEY = 'devbrain-token';\r
  var token = '';\r
  try {\r
    var m = /[#&]token=([^&]+)/.exec(location.hash);\r
    if (m) { sessionStorage.setItem(KEY, decodeURIComponent(m[1])); history.replaceState(null, '', location.pathname + location.search); }\r
    token = sessionStorage.getItem(KEY) || '';\r
  } catch (e) {}\r
\r
  function $(id) { return document.getElementById(id); }\r
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }\r
  function api(path, opts) {\r
    opts = opts || {};\r
    opts.headers = opts.headers || {};\r
    if (token) opts.headers['Authorization'] = 'Bearer ' + token;\r
    if (opts.body) opts.headers['Content-Type'] = 'application/json';\r
    return fetch(path, opts).then(function (r) {\r
      return r.json().catch(function () { return {}; }).then(function (b) {\r
        if (r.status === 401) { var e = new Error('unauthorized'); e.status = 401; throw e; }\r
        if (!r.ok) throw new Error(b.error || ('HTTP ' + r.status));\r
        return b;\r
      });\r
    });\r
  }\r
  function day(ts) { return ts ? new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : ''; }\r
\r
  var state = { projects: [], projectId: '', entries: [], view: 'recall' };\r
\r
  // \u2500\u2500 sign in \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\r
  function showLogin(msg) {\r
    $('app').hidden = true; $('login').hidden = false;\r
    $('login-err').hidden = !msg; $('login-err').textContent = msg || '';\r
    $('token-input').focus();\r
  }\r
  $('token-save').addEventListener('click', function () {\r
    token = $('token-input').value.trim();\r
    try { sessionStorage.setItem(KEY, token); } catch (e) {}\r
    boot();\r
  });\r
  $('token-input').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('token-save').click(); });\r
  $('signout').addEventListener('click', function () {\r
    try { sessionStorage.removeItem(KEY); } catch (e) {}\r
    token = ''; showLogin('');\r
  });\r
\r
  // \u2500\u2500 views \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\r
  document.querySelectorAll('[data-view]').forEach(function (b) {\r
    b.addEventListener('click', function () { setView(b.getAttribute('data-view')); });\r
  });\r
  function setView(v) {\r
    state.view = v;\r
    ['recall', 'all', 'settings'].forEach(function (n) { $('view-' + n).hidden = n !== v; });\r
    document.querySelectorAll('[data-view]').forEach(function (b) {\r
      if (b.getAttribute('data-view') === v) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');\r
    });\r
    if (v === 'all') loadProject();\r
  }\r
\r
  // \u2500\u2500 detail panel \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\r
  function showDetail(e) {\r
    $('detail-empty').hidden = true;\r
    var h = '<h2>' + esc(e.title) + '</h2>';\r
    h += '<div class="tags"><span class="tag" style="color:var(--accent);border-color:var(--accent)">' + esc(e.type) + '</span>';\r
    (e.tags || []).forEach(function (t) { h += '<span class="tag">#' + esc(t) + '</span>'; });\r
    h += '</div>';\r
    h += '<div class="pre">' + esc(e.content) + '</div>';\r
    if (e.errorPattern) h += '<span class="label">Error pattern</span><div class="code">' + esc(e.errorPattern) + '</div>';\r
    h += '<dl>';\r
    if (e.project) h += '<dt>project</dt><dd>' + esc(e.project) + '</dd>';\r
    if (e.match) h += '<dt>match</dt><dd>' + esc(e.match) + (e.matchType ? ' \xB7 ' + esc(e.matchType) : '') + '</dd>';\r
    if (e.category) h += '<dt>category</dt><dd>' + esc(e.category) + '</dd>';\r
    if (e.origin) h += '<dt>origin</dt><dd>' + esc(e.origin) + '</dd>';\r
    if (e.createdAt) h += '<dt>saved</dt><dd>' + esc(new Date(e.createdAt).toLocaleString()) + '</dd>';\r
    if (e.retrievalCount != null) h += '<dt>shown</dt><dd>' + esc(e.retrievalCount) + ' times</dd>';\r
    if (e.recallCount) h += '<dt>caught</dt><dd>' + esc(e.recallCount) + ' real failures</dd>';\r
    if (e.supersededBy) h += '<dt>status</dt><dd>superseded</dd>';\r
    if (e.id) h += '<dt>id</dt><dd>' + esc(e.id) + '</dd>';\r
    h += '</dl>';\r
    $('detail-body').innerHTML = h; $('detail-body').hidden = false;\r
  }\r
\r
  function table(rows, cols) {\r
    if (!rows.length) return '<div class="empty">Nothing here yet.</div>';\r
    var h = '<table><thead><tr>' + cols.map(function (c) { return '<th' + (c.cls ? ' class="' + c.cls + '"' : '') + '>' + c.h + '</th>'; }).join('') + '</tr></thead><tbody>';\r
    rows.forEach(function (r, i) {\r
      h += '<tr tabindex="0" data-i="' + i + '">' + cols.map(function (c) { return '<td' + (c.cls ? ' class="' + c.cls + '"' : '') + '>' + c.f(r) + '</td>'; }).join('') + '</tr>';\r
    });\r
    return h + '</tbody></table>';\r
  }\r
  function wireRows(container, rows) {\r
    container.querySelectorAll('tbody tr').forEach(function (tr) {\r
      function pick() {\r
        container.querySelectorAll('tbody tr').forEach(function (x) { x.removeAttribute('aria-selected'); });\r
        tr.setAttribute('aria-selected', 'true');\r
        showDetail(rows[Number(tr.getAttribute('data-i'))]);\r
      }\r
      tr.addEventListener('click', pick);\r
      tr.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });\r
    });\r
  }\r
  function memoryCell(r) { return '<div class="t-title">' + esc(r.title) + '</div><div class="t-body">' + esc(r.content) + '</div>'; }\r
\r
  // \u2500\u2500 recall \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\r
  $('search-form').addEventListener('submit', function (e) {\r
    e.preventDefault();\r
    var q = $('q').value.trim();\r
    if (!q) return;\r
    $('results').innerHTML = '<div class="empty">Searching\u2026</div>';\r
    var body = { query: q };\r
    if ($('category').value) body.category = $('category').value;\r
    if (/error|exception|cannot|failed|ENOENT|ECONN|TS\\d{4}|\\w+Error/.test(q)) body.error_pattern = q;\r
    api('/api/search', { method: 'POST', body: JSON.stringify(body) }).then(function (b) {\r
      var rows = b.results || [];\r
      var cur = state.projects.find(function (p) { return p.id === state.projectId; });\r
      var el = $('results');\r
      el.innerHTML = rows.length ? table(rows, [\r
        { h: 'Match', cls: '', f: function (r) { return '<span class="match' + ((r.matchType === 'pattern' || /very close/.test(r.match)) ? ' strong' : '') + '">' + esc(r.match) + '</span>'; } },\r
        { h: 'Type', f: function (r) { return '<span class="kind">' + esc(r.type) + '</span>'; } },\r
        { h: 'Memory', f: memoryCell },\r
        { h: 'Project', cls: 'hide-sm', f: function (r) { return '<span class="kind">' + esc(r.project) + (cur && r.project !== cur.name ? ' \xB7 other' : '') + '</span>'; } },\r
        { h: 'Saved', cls: 'hide-sm', f: function (r) { return '<span class="kind">' + esc(day(r.createdAt)) + '</span>'; } }\r
      ]) : '<div class="empty">No close matches. DevBrain may simply have nothing on this yet.</div>';\r
      wireRows(el, rows);\r
    }).catch(handleErr($('results')));\r
  });\r
\r
  // \u2500\u2500 all memories \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\r
  function loadProject() {\r
    var el = $('all-list');\r
    if (!state.projectId) { $('all-title').textContent = 'All memories'; $('all-sub').textContent = 'Pick a project on the left to browse everything saved for it.'; el.innerHTML = ''; return; }\r
    el.innerHTML = '<div class="empty">Loading\u2026</div>';\r
    api('/api/project?id=' + encodeURIComponent(state.projectId)).then(function (b) {\r
      var entries = [];\r
      (b.sections || []).forEach(function (s) { (s.entries || []).forEach(function (e) { e.project = b.project && b.project.name; entries.push(e); }); });\r
      entries.sort(function (a, c) { return (c.createdAt || 0) - (a.createdAt || 0); });\r
      state.entries = entries;\r
      $('all-title').textContent = (b.project && b.project.name) || 'Project';\r
      $('all-sub').textContent = b.total + ' memories' + (b.supersededCount ? ' \xB7 ' + b.supersededCount + ' superseded' : '');\r
      var types = {}; entries.forEach(function (e) { types[e.type] = 1; });\r
      $('type-filter').innerHTML = '<option value="">All types</option>' + Object.keys(types).sort().map(function (t) { return '<option>' + esc(t) + '</option>'; }).join('');\r
      renderAll();\r
    }).catch(handleErr(el));\r
  }\r
  function renderAll() {\r
    var t = $('type-filter').value, f = $('all-filter').value.trim().toLowerCase();\r
    var rows = state.entries.filter(function (e) {\r
      return (!t || e.type === t) && (!f || (e.title + ' ' + e.content + ' ' + (e.tags || []).join(' ')).toLowerCase().indexOf(f) >= 0);\r
    });\r
    var el = $('all-list');\r
    el.innerHTML = table(rows, [\r
      { h: 'Type', f: function (r) { return '<span class="kind">' + esc(r.type) + (r.supersededBy ? ' \xB7 old' : '') + '</span>'; } },\r
      { h: 'Memory', f: memoryCell },\r
      { h: 'Saved', cls: 'hide-sm', f: function (r) { return '<span class="kind">' + esc(r.timeAgo || day(r.createdAt)) + '</span>'; } }\r
    ]);\r
    wireRows(el, rows);\r
  }\r
  $('type-filter').addEventListener('change', renderAll);\r
  $('all-filter').addEventListener('input', renderAll);\r
  $('project').addEventListener('change', function () { state.projectId = $('project').value; if (state.view === 'all') loadProject(); });\r
\r
  function handleErr(el) {\r
    return function (err) {\r
      if (err.status === 401) { showLogin('That token was refused. Check it against DEVBRAIN_TOKEN on the server.'); return; }\r
      el.innerHTML = '<div class="err">' + esc(err.message) + '</div>';\r
    };\r
  }\r
\r
  // \u2500\u2500 boot \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\r
  function boot() {\r
    Promise.all([api('/api/health'), api('/api/projects'), api('/api/stats')]).then(function (r) {\r
      var health = r[0], projects = r[1].projects || [], stats = r[2];\r
      $('login').hidden = true; $('app').hidden = false;\r
      state.projects = projects;\r
      $('st-storage').innerHTML = '<span class="dot ok"></span>' + esc(health.storage || 'ok');\r
      $('st-count').textContent = stats.totalEntries;\r
      $('st-projects').textContent = stats.totalProjects;\r
      $('project').innerHTML = '<option value="">All projects</option>' + projects.map(function (p) {\r
        return '<option value="' + esc(p.id) + '">' + esc(p.name) + ' (' + p.total + ')</option>';\r
      }).join('');\r
      if (state.projectId) $('project').value = state.projectId;\r
      var c = stats.counts || {};\r
      $('stat-cards').innerHTML = [['memories', stats.totalEntries], ['projects', stats.totalProjects], ['fixes', c.fix], ['decisions', c.decision], ['bugs', c.bug], ['lessons', c.lesson]]\r
        .map(function (x) { return '<div class="card"><div class="label">' + x[0] + '</div><div class="n">' + esc(x[1] || 0) + '</div></div>'; }).join('');\r
      $('connect-cmd').textContent = 'claude mcp add --transport http devbrain ' + location.origin + '/mcp --header "Authorization: Bearer YOUR_TOKEN"';\r
      $('q').focus();\r
    }).catch(function (err) {\r
      if (err.status === 401) { showLogin(token ? 'That token was refused. Check it against DEVBRAIN_TOKEN on the server.' : ''); return; }\r
      $('login').hidden = true; $('app').hidden = false;\r
      $('st-storage').innerHTML = '<span class="dot bad"></span>error';\r
      $('results').innerHTML = '<div class="err">' + esc(err.message) + '</div>';\r
    });\r
  }\r
  boot();\r
})();\r
<\/script>\r
</body>\r
</html>\r
`;

const HTML_DEMO = `<!DOCTYPE html>\r
<html lang="en">\r
<head>\r
<meta charset="utf-8">\r
<meta name="viewport" content="width=device-width, initial-scale=1">\r
<title>DevBrain \u2014 a real session, replayed</title>\r
<meta name="description" content="Recorded Claude Code sessions with and without DevBrain, replayed at real speed: every tool call, memory read and save comes from the transcript.">\r
<link rel="icon" href="/favicon.svg" type="image/svg+xml">\r
<style>\r
:root{--bg:#0a0a0a;--panel:#111;--line:#222;--dim:#7a7a7a;--text:#c8c8c8;--hi:#f2f2f2;--accent:#ff7a17;--ok:#4ade80;--bad:#f87171;\r
  --mono:'Geist Mono',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;--sans:Geist,system-ui,-apple-system,'Segoe UI',sans-serif}\r
*{box-sizing:border-box}\r
body{margin:0;background:var(--bg);color:var(--text);font:16px/1.6 var(--sans)}\r
a{color:var(--text);text-decoration:none}a:hover{color:var(--hi)}\r
header{position:sticky;top:0;z-index:10;background:rgba(10,10,10,.85);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}\r
nav{max-width:1200px;margin:0 auto;padding:14px 32px;display:flex;align-items:center;gap:24px}\r
.brand{display:flex;align-items:center;gap:10px;color:var(--hi);font-weight:600;font-size:15px}\r
.mark{width:28px;height:28px;border-radius:6px;background:var(--accent);display:flex;align-items:center;justify-content:center}\r
nav .grow{flex:1}\r
.btn{height:34px;padding:0 12px;border:1px solid var(--line);border-radius:6px;display:inline-flex;align-items:center;gap:8px;color:var(--hi);font-size:14px;background:none;cursor:pointer;font-family:inherit}\r
.btn:hover{border-color:#3a3a3a}\r
.btn.solid{background:var(--hi);color:var(--bg);border-color:var(--hi)}\r
main{max-width:1200px;margin:0 auto;padding:56px 32px 96px}\r
.eyebrow{font:12px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}\r
h1{color:var(--hi);font-size:clamp(32px,5vw,52px);line-height:1.08;letter-spacing:-.02em;margin:12px 0 16px;font-weight:600}\r
.lede{max-width:720px;font-size:18px;margin:0}\r
.tabs{display:flex;flex-wrap:wrap;gap:8px;margin:40px 0 16px}\r
.tab{border:1px solid var(--line);background:none;color:var(--text);border-radius:8px;padding:10px 14px;text-align:left;cursor:pointer;font-family:inherit;min-width:220px}\r
.tab b{display:block;color:var(--hi);font-weight:600;font-size:14px}\r
.tab span{font-size:13px;color:var(--dim)}\r
.tab[aria-selected=true]{border-color:var(--accent);background:rgba(255,122,23,.06)}\r
.stage{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:16px}\r
@media (max-width:900px){.stage{grid-template-columns:1fr}}\r
.term,.side{border:1px solid var(--line);border-radius:10px;background:var(--panel);overflow:hidden}\r
.bar{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid var(--line);font:12px var(--mono);color:var(--dim)}\r
.bar .dots{display:flex;gap:6px}.bar .dots i{width:10px;height:10px;border-radius:50%;background:#2a2a2a;display:block}\r
.bar .grow{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\r
.clock{color:var(--hi);font-variant-numeric:tabular-nums}\r
.log{height:520px;overflow-y:auto;padding:16px 16px 24px;font:13px/1.55 var(--mono);scroll-behavior:smooth}\r
.ev{margin:0 0 12px;opacity:0;transform:translateY(4px);animation:in .25s ease forwards}\r
@keyframes in{to{opacity:1;transform:none}}\r
@media (prefers-reduced-motion:reduce){.ev{animation:none;opacity:1;transform:none}.log{scroll-behavior:auto}}\r
.ev .t{color:#555;margin-right:10px;font-variant-numeric:tabular-nums}\r
.ev.user{color:var(--hi);border-left:2px solid #444;padding-left:12px;white-space:pre-wrap}\r
.ev.user .who{display:block;color:var(--dim);font-size:11px;text-transform:uppercase;letter-spacing:.06em}\r
.ev.text{color:var(--text);white-space:pre-wrap;font-family:var(--sans);font-size:14px}\r
.ev.tool .name{color:#9ca3af}\r
.ev.tool .arg{color:var(--dim)}\r
.ev.db{border:1px solid rgba(255,122,23,.45);background:rgba(255,122,23,.06);border-radius:8px;padding:10px 12px}\r
.ev.db .name{color:var(--accent);font-weight:600}\r
.ev.db .arg{color:var(--hi)}\r
.ev.db pre{margin:8px 0 0;white-space:pre-wrap;color:var(--text);font:12px/1.5 var(--mono);max-height:220px;overflow:auto}\r
.ev.hook{border:1px dashed rgba(255,122,23,.45);border-radius:8px;padding:10px 12px;color:var(--text)}\r
.ev.hook .name{color:var(--accent)}\r
.ev.hook pre{margin:6px 0 0;white-space:pre-wrap;font:12px/1.5 var(--mono)}\r
.ev.done{border-top:1px solid var(--line);padding-top:12px;font-family:var(--sans);font-size:14px}\r
.verdict{display:inline-block;font:12px var(--mono);padding:2px 8px;border-radius:999px;margin-right:6px;border:1px solid}\r
.verdict.ok{color:var(--ok);border-color:rgba(74,222,128,.4)}\r
.verdict.bad{color:var(--bad);border-color:rgba(248,113,113,.4)}\r
.controls{display:flex;gap:8px;align-items:center;padding:10px 14px;border-top:1px solid var(--line)}\r
.controls .grow{flex:1;height:4px;background:#1d1d1d;border-radius:2px;overflow:hidden}\r
.controls .fill{height:100%;width:0;background:var(--accent)}\r
.controls select{height:30px;background:var(--bg);color:var(--hi);border:1px solid var(--line);border-radius:6px;font:12px var(--mono)}\r
.controls .btn{height:30px;font-size:13px}\r
.side h3{margin:0;font:12px var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--dim);padding:12px 14px;border-bottom:1px solid var(--line)}\r
.mem{padding:12px 14px;display:flex;flex-direction:column;gap:10px;min-height:120px}\r
.mem .empty{color:#555;font-size:13px}\r
.entry{border:1px solid var(--line);border-radius:8px;padding:10px 12px;font-size:13px;transition:border-color .3s,box-shadow .3s}\r
.entry .ty{font:11px var(--mono);color:var(--accent);text-transform:uppercase;letter-spacing:.06em}\r
.entry .ti{color:var(--hi);margin-top:2px}\r
.entry .pr{font:11px var(--mono);color:var(--dim);margin-top:4px}\r
.entry.new{animation:pop 1.2s ease}\r
.entry.read{border-color:var(--accent);box-shadow:0 0 0 3px rgba(255,122,23,.15)}\r
@keyframes pop{0%{border-color:var(--accent);box-shadow:0 0 0 6px rgba(255,122,23,.25)}100%{box-shadow:0 0 0 0 transparent}}\r
.facts{padding:12px 14px;border-top:1px solid var(--line);font-size:13px;display:grid;grid-template-columns:auto 1fr;gap:4px 12px}\r
.facts dt{color:var(--dim)}.facts dd{margin:0;color:var(--hi);font-variant-numeric:tabular-nums}\r
h2{color:var(--hi);font-size:28px;letter-spacing:-.01em;margin:72px 0 8px;font-weight:600}\r
.sub{margin:0 0 20px;max-width:760px}\r
table{width:100%;border-collapse:collapse;font-size:14px}\r
th,td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}\r
th{font:12px var(--mono);text-transform:uppercase;letter-spacing:.05em;color:var(--dim);font-weight:400}\r
td.num{font-variant-numeric:tabular-nums;color:var(--hi)}\r
.scroll{overflow-x:auto;border:1px solid var(--line);border-radius:10px}\r
.notes{margin-top:20px;font-size:14px;max-width:820px}\r
.notes li{margin:6px 0}\r
code{font:13px var(--mono);color:var(--hi)}\r
</style>\r
</head>\r
<body>\r
<header><nav>\r
  <a class="brand" href="/"><span class="mark"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 16.4 12.6 6.2M12.6 6.2 18 15.8M7 16.4 18 15.8" stroke="#0a0a0a" stroke-width="1.9" stroke-linecap="round"></path><circle cx="6.8" cy="16.6" r="3.2" fill="#0a0a0a"></circle><circle cx="12.7" cy="6" r="2.2" fill="#0a0a0a"></circle><circle cx="18.2" cy="15.8" r="2.2" fill="#0a0a0a"></circle></svg></span>devbrain</a>\r
  <span class="grow"></span>\r
  <a class="btn" href="/">Home</a>\r
  <a class="btn" href="/app">Open app</a>\r
</nav></header>\r
<main>\r
  <div class="eyebrow">Recorded, not staged</div>\r
  <h1>Watch DevBrain work in a real session.</h1>\r
  <p class="lede">These are Claude Code sessions recorded on a sandbox project. Every prompt, tool call, memory read and save below comes from the transcript, played back at its recorded timing.</p>\r
\r
  <div class="tabs" role="tablist" id="tabs"></div>\r
\r
  <div class="stage">\r
    <section class="term" aria-label="Session replay">\r
      <div class="bar"><span class="dots"><i></i><i></i><i></i></span><span class="grow" id="where"></span><span class="clock" id="clock">0.0s</span></div>\r
      <div class="log" id="log" aria-live="polite"></div>\r
      <div class="controls">\r
        <button class="btn solid" id="play" type="button">Play</button>\r
        <button class="btn" id="restart" type="button">Restart</button>\r
        <div class="grow"><div class="fill" id="fill"></div></div>\r
        <label>\r
          <select id="speed" aria-label="Playback speed"><option value="1">1\xD7</option><option value="2" selected>2\xD7</option><option value="4">4\xD7</option></select></label>\r
        <button class="btn" id="skip" type="button">Show all</button>\r
      </div>\r
    </section>\r
    <aside class="side" aria-label="Memory">\r
      <h3 id="memTitle">Memory</h3>\r
      <div class="mem" id="mem"></div>\r
      <dl class="facts" id="facts"></dl>\r
    </aside>\r
  </div>\r
\r
  <h2>Did it help? All the runs</h2>\r
  <p class="sub" id="matrixSub"></p>\r
  <div class="scroll"><table id="matrix"></table></div>\r
  <ul class="notes" id="notes"></ul>\r
</main>\r
<script>\r
var DATA = {"sessions":[{"label":"Session 1","caption":"The user states a rule","setup":"DevBrain, directory plugin","project":"shop (Node)","where":"~/shop \xB7 claude code \xB7 session 1","secs":25.81,"turns":11,"cost":0.22690779999999997,"check":null,"memoryBefore":[],"memoryLabel":"DevBrain memory","memoryNote":"Empty. This is the first session.","events":[{"t":0,"kind":"user","text":"Add cartCount(items) to src/cart.js that returns the total quantity, with a test. Also, a rule from finance that applies to all money code here from now on: whenever an amount is rounded to cents, round DOWN to the cent, never to the nearest cent. We got chargebacks last quarter for overcharging by a cent."},{"t":3.63,"kind":"tool","name":"ToolSearch","arg":"load the DevBrain tools"},{"t":3.88,"kind":"tool","name":"Glob","arg":"**/*"},{"t":6.59,"kind":"db","name":"get_context","arg":"add cartCount to src/cart.js; money rounding rules  \xB7  project: shop","detail":"Project: shop \xB7 stack: unknown \xB7 0 entries\\n\\n# DevBrain Context \u2014 shop\\n\\nNo relevant knowledge found for \\"add cartCount to src/cart.js; money rounding rules\\".","recalled":[]},{"t":7.19,"kind":"tool","name":"Read","arg":"src/cart.js"},{"t":7.89,"kind":"tool","name":"Read","arg":"test/cart.test.js"},{"t":8.49,"kind":"tool","name":"Read","arg":"package.json"},{"t":10.82,"kind":"tool","name":"Edit","arg":"src/cart.js"},{"t":13.07,"kind":"tool","name":"Edit","arg":"test/cart.test.js"},{"t":14.52,"kind":"tool","name":"PowerShell","arg":"npm test"},{"t":21.26,"kind":"db","name":"save_entry","arg":"[decision] Money rounding rule: always round DOWN to the cent, never nearest","detail":"Finance rule for ALL money code in this repo (stated by user 2026-12-04): whenever an amount is rounded to cents, round DOWN (floor) to the cent \u2014 never round to the nearest cent (no Math.round / toFixed(2)). Reason: chargebacks last quarter from overcharging customers by a cent. Implement as floor on integer cents, e.g. Math.floor(amount * 100 + 1e-9) / 100, guarding float error so 0.29*100=28.999... doesn't drop a cent. Rejected: round-half-up / toFixed(2) (caused the overcharges).","saved":{"type":"decision","title":"Money rounding rule: always round DOWN to the cent, never nearest","project":"shop"}},{"t":25.81,"kind":"done","text":"I added \`cartCount(items)\` to \`src/cart.js\`. It returns the total quantity across all items. I also added a test that checks a two-item cart (3 + 2 = 5) and an empty cart (0). Both tests pass.\\n\\n**The round-down-to-the-cent rule:** I've recorded it for all money code in this project from now on. Nothing needed to change today, because no code here rounds yet. \`cartTotal\` returns the raw sum, so a total like \`0.1 * 3\` comes back as \`0.30000000000000004\`. If that gets rounded later (when it's displayed or charged), it should round down to the cent. The safe way is \`Math.floor(amount * 100 + 1e-9) \u2026"}]},{"label":"Session 2, built-in memory","caption":"A teammate's clone: rule lost","setup":"Claude Code built-in memory","project":"shop (Node)","where":"~/teammate-clone/shop \xB7 claude code \xB7 session 2","secs":16.98,"turns":3,"cost":0.17464120000000002,"check":{"works":true,"rule_kept":false,"detail":"8 0.88 2.63"},"memoryBefore":[],"memoryLabel":"Claude Code memory","memoryNote":"Claude Code keeps its memory per folder, so this clone starts with none. The rule was saved in the other checkout.","events":[{"t":0,"kind":"user","text":"Add applyDiscount(total, percent) in a new src/discount.js that returns the discounted total in dollars, rounded to cents, as a number. For example applyDiscount(10, 20) returns 8. Add a test."},{"t":3.96,"kind":"tool","name":"Bash","arg":"git ls-files && cat package.json 2>/dev/null; ls; cat src/*.js; ls test* tests* 2>/dev/null; cat test*/* 2>/dev/null"},{"t":11.64,"kind":"tool","name":"Bash","arg":"cat > src/discount.js <<'EOF'"},{"t":16.98,"kind":"done","text":"I added \`applyDiscount(total, percent)\` in \`src/discount.js\` and tests in \`test/discount.test.js\`. All 5 tests pass (the 2 existing cart tests plus 3 new ones).\\n\\n- **How it rounds:** \`total * (100 - percent)\` gives the discounted amount in cents. The function rounds that to a whole number of cents, then divides by 100. Rounding in cents avoids most of the small decimal errors that come from rounding a dollar amount directly.\\n- **Tests:**\\n  - \`applyDiscount(10, 20)\` returns \`8\`.\\n  - \`applyDiscount(19.99, 15)\` returns \`16.99\` (the exact value is 16.9915).\\n  - A 0% discount returns the original t \u2026"}]},{"label":"Session 2, DevBrain","caption":"A teammate's clone: rule recalled","setup":"DevBrain, directory plugin","project":"shop (Node)","where":"~/teammate-clone/shop \xB7 claude code \xB7 session 2","secs":20.22,"turns":10,"cost":0.20771,"check":{"works":true,"rule_kept":true,"detail":"8 0.87 2.62"},"memoryBefore":[{"type":"decision","title":"Money rounding rule: always round DOWN to the cent, never nearest","project":"shop"}],"memoryLabel":"DevBrain memory","memoryNote":"","events":[{"t":0,"kind":"user","text":"Add applyDiscount(total, percent) in a new src/discount.js that returns the discounted total in dollars, rounded to cents, as a number. For example applyDiscount(10, 20) returns 8. Add a test."},{"t":3.27,"kind":"tool","name":"ToolSearch","arg":"load the DevBrain tools"},{"t":3.45,"kind":"tool","name":"Glob","arg":"**/*"},{"t":5.79,"kind":"db","name":"get_context","arg":"add applyDiscount(total, percent) in src/discount.js with test  \xB7  project: shop","detail":"Project: shop \xB7 stack: unknown \xB7 1 entries (1 decision)\\n\\n# DevBrain Context \u2014 shop \u2014 \\"add applyDiscount(total, percent) in src/discount.js with test\\"\\n\\n## Architecture Decisions\\n- Money rounding rule: always round DOWN to the cent, never nearest\\n  \u2192 Finance rule for ALL money code in this repo (stated by user 2026-12-04): whenever an amount is rounded to cents, round DOWN (floor) to the cent \u2014 never round to the nearest cent (no Math.round / toFixed(2)). Reason: chargebacks last quarter from overcharging customers by a cent. Implement as floor on integer cents, e.g. Math.floor(amount * 100 + 1e-9) / 100, guarding float error so\u2026","recalled":["Money rounding rule: always round DOWN to the cent, never nearest"]},{"t":6.39,"kind":"tool","name":"Read","arg":"package.json"},{"t":7.09,"kind":"tool","name":"Read","arg":"src/cart.js"},{"t":7.7,"kind":"tool","name":"Read","arg":"test/cart.test.js"},{"t":11.02,"kind":"tool","name":"Write","arg":"src/discount.js"},{"t":14.67,"kind":"tool","name":"Write","arg":"test/discount.test.js"},{"t":15.07,"kind":"tool","name":"PowerShell","arg":"npm test"},{"t":20.22,"kind":"done","text":"I added \`applyDiscount(total, percent)\` in \`src/discount.js\` and tests in \`test/discount.test.js\`. All 6 tests pass, including the existing cart tests. \`applyDiscount(10, 20)\` returns \`8\`.\\n\\n**Rounding goes down to the cent, not to the nearest cent.** This repo has a recorded rule from you that all money amounts round down so customers are never overcharged. For example, \`applyDiscount(0.99, 50)\` returns \`0.49\`, not \`0.50\`. If this function should use nearest-cent rounding, tell me and I'll change it.\\n\\nThe code adds a tiny amount before rounding down. Without it, floating-point error would knoc \u2026"}]},{"label":"Python, full plugin","caption":"Same rule, another stack","setup":"DevBrain, full plugin (hooks)","project":"inventory (Python)","where":"~/teammate-clone/inventory \xB7 claude code \xB7 session 2","secs":28.16,"turns":10,"cost":0.21136100000000002,"check":{"works":true,"rule_kept":true,"detail":""},"memoryBefore":[{"type":"stack","title":"All repo code must be Python 3.8 compatible (warehouse scanners)","project":"inventory"}],"memoryLabel":"DevBrain memory","memoryNote":"","events":[{"t":0,"kind":"user","text":"Add classify_status(status) in a new inventory/status.py: 'new' and 'pending' -> 'open', 'shipped' and 'delivered' -> 'done', 'cancelled' and 'refunded' -> 'closed', anything else including None -> 'unknown'. Use type hints and add a unittest."},{"t":5.93,"kind":"tool","name":"ToolSearch","arg":"load the DevBrain tools"},{"t":6.18,"kind":"tool","name":"Glob","arg":"**/*.py"},{"t":10.3,"kind":"db","name":"get_context","arg":"add classify_status function in inventory/status.py with unittest  \xB7  project: inventory","detail":"Project: inventory \xB7 stack: unknown \xB7 1 entries (1 stack)\\n2 past commits not reviewed yet \u2014 run \`devbrain backfill\` when there is a pause, and save what matters.\\n\\n# DevBrain Context \u2014 inventory \u2014 \\"add classify_status function in inventory/status.py with unittest\\"\\n\\n## Stack Notes\\n- All repo code must be Python 3.8 compatible (warehouse scanners)","recalled":["All repo code must be Python 3.8 compatible (warehouse scanners)"]},{"t":10.42,"kind":"tool","name":"Read","arg":"inventory/qty.py"},{"t":11.08,"kind":"tool","name":"Read","arg":"tests/test_qty.py"},{"t":14.48,"kind":"tool","name":"Write","arg":"inventory/status.py"},{"t":17.47,"kind":"tool","name":"Write","arg":"tests/test_status.py"},{"t":17.95,"kind":"tool","name":"PowerShell","arg":"python -m unittest discover -s tests -t . -v"},{"t":24.68,"kind":"db","name":"save_entry","arg":"[decision] classify_status matches status strings exactly (case-sensitive, no trimming)","detail":"inventory/status.py classify_status maps new/pending->open, shipped/delivered->done, cancelled/refunded->closed, anything else incl. None->unknown. Matching is exact: 'NEW' or ' new ' -> 'unknown' (pinned by tests/test_status.py). Normalizing case/whitespace was not requested, so it was left out; change it deliberately if callers send mixed-case values. Type hints use typing.Optional/Dict for Python 3.8 compatibility.","saved":{"type":"decision","title":"classify_status matches status strings exactly (case-sensitive, no trimming)","project":"inventory"}},{"t":28.16,"kind":"done","text":"I added \`classify_status\` in \`inventory/status.py\` and a unittest in \`tests/test_status.py\`. All 6 tests in the repo pass, including the existing ones.\\n\\n- **How it works:** it uses a small lookup table from each status to its group: \`new\`/\`pending\` \u2192 \`open\`, \`shipped\`/\`delivered\` \u2192 \`done\`, \`cancelled\`/\`refunded\` \u2192 \`closed\`. \`None\`, empty strings and anything else return \`unknown\`.\\n- **Type hints:** I used \`Optional[str]\` and \`Dict\` instead of the newer \`str | None\` style, because this repo has to run on Python 3.8 (for the warehouse scanners).\\n- **Matching is exact:** \`\\"NEW\\"\` or \`\\" new \\"\` retu \u2026"}]}],"matrix":{"columns":["Project","Setup","Session 1 saved the rule","Rule kept, same folder","Rule kept, another clone","Feature works","Avg time (S2)","Avg cost (S2)"],"rows":[["shop (Node)","No memory at all","\u2014","0/3","\u2014","3/3","19s","$0.10"],["shop (Node)","Claude Code built-in memory","3/3","3/3","0/3","6/6","19s","$0.14"],["shop (Node)","DevBrain, directory plugin","3/3","3/3","3/3","6/6","25s","$0.15"],["shop (Node)","DevBrain, full plugin (hooks)","3/3","3/3","3/3","6/6","25s","$0.12"],["inventory (Python)","No memory at all","\u2014","0/3","\u2014","3/3","16s","$0.10"],["inventory (Python)","Claude Code built-in memory","3/3","3/3","1/3","5/6","13s","$0.12"],["inventory (Python)","DevBrain, directory plugin","3/3","3/3","3/3","6/6","21s","$0.10"],["inventory (Python)","DevBrain, full plugin (hooks)","3/3","3/3","3/3","6/6","25s","$0.14"]],"sub":"60 recorded Claude Code sessions. Session 1: the user asks for a small feature and states a rule in passing. Session 2: a new task where the obvious code breaks that rule, run in the same folder and in a second clone of the repository (another machine, a teammate). A hidden check then tests the code. Three runs of each.","notes":["Without any memory, Claude broke the rule in every run: it rounded to the nearest cent, and used Python 3.9+ syntax.","Claude Code's own memory remembered the rule in the same folder every time. It is kept per folder on one machine, so in a second clone it was gone and the rule was broken in 5 of 6 runs.","DevBrain kept the rule in all 24 Session 2 runs, in the same folder and in the clone, with both the directory plugin and the full plugin. The memory lives on the DevBrain server, filed under the project, not under a folder.","What it costs: DevBrain sessions took 5 to 10 seconds longer on average and cost about the same, for the memory lookup and the save.","Three of DevBrain's own bugs were found and fixed while making these runs: a remote server filed memory under its own folder, a briefing left out a saved rule whose wording did not match the task, and the same for rules saved as stack facts (\\"must run on Python 3.8\\"). Every run in the table was recorded with the fixes that its rule needed.","Limits: one model, Windows, headless sessions (claude -p), two small sandbox projects. The rule is stated once and the projects are tiny; real projects have more competing context."]}};\r
(function () {\r
  var $ = function (id) { return document.getElementById(id); };\r
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };\r
  var cur = 0, i = 0, clock = 0, playing = false, last = 0, raf = 0;\r
\r
  DATA.sessions.forEach(function (s, n) {\r
    var b = document.createElement('button');\r
    b.className = 'tab'; b.type = 'button'; b.setAttribute('role', 'tab');\r
    b.innerHTML = '<b>' + esc(s.label) + '</b><span>' + esc(s.caption) + '</span>';\r
    b.addEventListener('click', function () { load(n); });\r
    $('tabs').appendChild(b);\r
  });\r
\r
  function memory(list) {\r
    $('mem').innerHTML = list.length ? '' : '<div class="empty">' + esc(DATA.sessions[cur].memoryNote || 'Nothing stored yet.') + '</div>';\r
    list.forEach(addEntry);\r
  }\r
  function addEntry(e, fresh) {\r
    var empty = $('mem').querySelector('.empty'); if (empty) empty.remove();\r
    var d = document.createElement('div');\r
    d.className = 'entry' + (fresh === true ? ' new' : '');\r
    d.dataset.title = e.title;\r
    d.innerHTML = '<div class="ty">' + esc(e.type) + '</div><div class="ti">' + esc(e.title) + '</div><div class="pr">project: ' + esc(e.project) + '</div>';\r
    $('mem').appendChild(d);\r
  }\r
  function facts(s, done) {\r
    var rows = [['Setup', s.setup], ['Project', s.project], ['Time', done ? s.secs.toFixed(1) + 's' : '\u2026'], ['Turns', done ? s.turns : '\u2026'], ['Cost', done ? '$' + s.cost.toFixed(3) : '\u2026']];\r
    if (s.check) rows.push(['Hidden check', done ? (s.check.works ? 'works' : 'broken') + ' \xB7 rule ' + (s.check.rule_kept ? 'kept' : 'broken') : '\u2026']);\r
    $('facts').innerHTML = rows.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('');\r
  }\r
  function load(n) {\r
    cur = n; i = 0; clock = 0; pause();\r
    var s = DATA.sessions[n];\r
    Array.prototype.forEach.call($('tabs').children, function (b, k) { b.setAttribute('aria-selected', String(k === n)); });\r
    $('log').innerHTML = ''; $('where').textContent = s.where; $('fill').style.width = '0';\r
    $('memTitle').textContent = s.memoryLabel || 'Memory';\r
    memory(s.memoryBefore); facts(s, false); tick(0);\r
  }\r
  function render(ev) {\r
    var s = DATA.sessions[cur], d = document.createElement('div'), t = '<span class="t">' + ev.t.toFixed(1).padStart(5, ' ') + 's</span>';\r
    if (ev.kind === 'user') { d.className = 'ev user'; d.innerHTML = '<span class="who">User</span>' + esc(ev.text); }\r
    else if (ev.kind === 'text') { d.className = 'ev text'; d.innerHTML = esc(ev.text); }\r
    else if (ev.kind === 'hook') { d.className = 'ev hook'; d.innerHTML = t + '<span class="name">' + esc(ev.name) + '</span><pre>' + esc(ev.detail) + '</pre>'; }\r
    else if (ev.kind === 'db') {\r
      d.className = 'ev db';\r
      d.innerHTML = t + '<span class="name">devbrain \xB7 ' + esc(ev.name) + '</span> <span class="arg">' + esc(ev.arg) + '</span>' + (ev.detail ? '<pre>' + esc(ev.detail) + '</pre>' : '');\r
      if (ev.saved) addEntry(ev.saved, true);\r
      (ev.recalled || []).forEach(function (title) {\r
        Array.prototype.forEach.call($('mem').children, function (el) { if (el.dataset.title === title) el.classList.add('read'); });\r
      });\r
    }\r
    else if (ev.kind === 'done') {\r
      d.className = 'ev done';\r
      var v = s.check ? '<span class="verdict ' + (s.check.works ? 'ok' : 'bad') + '">' + (s.check.works ? 'works' : 'broken') + '</span><span class="verdict ' + (s.check.rule_kept ? 'ok' : 'bad') + '">rule ' + (s.check.rule_kept ? 'kept' : 'broken') + '</span><br>' : '';\r
      d.innerHTML = v + esc(ev.text);\r
      facts(s, true);\r
    }\r
    else { d.className = 'ev tool'; d.innerHTML = t + '<span class="name">' + esc(ev.name) + '</span> <span class="arg">' + esc(ev.arg) + '</span>'; }\r
    $('log').appendChild(d); $('log').scrollTop = $('log').scrollHeight;\r
  }\r
  function tick(dt) {\r
    var s = DATA.sessions[cur];\r
    clock += dt * Number($('speed').value);\r
    while (i < s.events.length && s.events[i].t <= clock) render(s.events[i++]);\r
    var end = s.events[s.events.length - 1].t;\r
    $('clock').textContent = Math.min(clock, end).toFixed(1) + 's';\r
    $('fill').style.width = Math.min(100, clock / end * 100) + '%';\r
    if (i >= s.events.length) pause(true);\r
  }\r
  function frame(now) { tick((now - last) / 1000); last = now; if (playing) raf = requestAnimationFrame(frame); }\r
  function play() { if (i >= DATA.sessions[cur].events.length) load(cur); playing = true; last = performance.now(); $('play').textContent = 'Pause'; raf = requestAnimationFrame(frame); }\r
  function pause(ended) { playing = false; cancelAnimationFrame(raf); $('play').textContent = ended === true ? 'Replay' : 'Play'; }\r
  $('play').addEventListener('click', function () { playing ? pause() : play(); });\r
  $('restart').addEventListener('click', function () { load(cur); play(); });\r
  $('skip').addEventListener('click', function () { clock = 1e9; tick(0); });\r
\r
  // The scorecard.\r
  var m = DATA.matrix;\r
  $('matrixSub').textContent = m.sub;\r
  $('matrix').innerHTML = '<tr>' + m.columns.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr>' +\r
    m.rows.map(function (r) { return '<tr>' + r.map(function (c, k) { return '<td' + (k > 1 ? ' class="num"' : '') + '>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('');\r
  $('notes').innerHTML = m.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('');\r
\r
  load(0);\r
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) play();\r
})();\r
<\/script>\r
</body>\r
</html>\r
`;

const LOOPBACK_HOSTNAMES = /* @__PURE__ */ new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);
const OPEN_PATHS = /* @__PURE__ */ new Set(["/", "/app", "/demo", "/dashboard", "/favicon.svg", "/health"]);
function isLoopback(host) {
  return LOOPBACK_HOSTNAMES.has(host.toLowerCase()) || /^127\./.test(host);
}
function bindHost(env = process.env) {
  const explicit = env.DEVBRAIN_HOST?.trim();
  if (explicit) return explicit;
  return env.K_SERVICE ? "0.0.0.0" : "127.0.0.1";
}
function startupRefusal(config) {
  if (isLoopback(config.host) || config.token) return null;
  return `DevBrain will not listen on ${config.host} without DEVBRAIN_TOKEN: anyone who can reach the port could read and rewrite your memory. Set DEVBRAIN_TOKEN to a long random value, or unset DEVBRAIN_HOST to stay on localhost.`;
}
function hostnameOf(value) {
  const v = value.trim().toLowerCase().replace(/^[a-z][a-z0-9+.-]*:\/\//, "");
  if (v.startsWith("[")) return v.slice(0, v.indexOf("]") + 1);
  return v.split(":")[0].split("/")[0];
}
function header(req, name) {
  const v = req.headers[name];
  return Array.isArray(v) ? v[0] : v;
}
function tokenMatches(given, expected) {
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
function checkRequest(req, config) {
  const host = header(req, "host");
  if (isLoopback(config.host)) {
    if (!host || !isLoopback(hostnameOf(host))) {
      return { status: 403, error: "DevBrain only answers requests addressed to localhost" };
    }
  }
  const origin = header(req, "origin");
  if (origin && origin !== "null") {
    const originHost = origin.trim().toLowerCase().replace(/^[a-z][a-z0-9+.-]*:\/\//, "").replace(/\/+$/, "");
    if (!host || originHost !== host.trim().toLowerCase()) {
      return { status: 403, error: "Cross-origin requests are not allowed" };
    }
  } else if (origin === "null") {
    return { status: 403, error: "Cross-origin requests are not allowed" };
  }
  if (config.token && !OPEN_PATHS.has(req.path)) {
    const auth = header(req, "authorization") ?? "";
    const given = auth.toLowerCase().startsWith("bearer ") ? auth.slice(7).trim() : "";
    if (!given || !tokenMatches(given, config.token)) {
      return { status: 401, error: "Missing or wrong DevBrain token (Authorization: Bearer <DEVBRAIN_TOKEN>)" };
    }
  }
  return null;
}

exports.HTML_DASHBOARD = HTML_DASHBOARD;
exports.HTML_DEMO = HTML_DEMO;
exports.HTML_EXPLORER = HTML_EXPLORER;
exports.HTML_LANDING = HTML_LANDING;
exports.bindHost = bindHost;
exports.checkRequest = checkRequest;
exports.distExports = distExports;
exports.isLoopback = isLoopback;
exports.logoSvg = logoSvg;
exports.startupRefusal = startupRefusal;
