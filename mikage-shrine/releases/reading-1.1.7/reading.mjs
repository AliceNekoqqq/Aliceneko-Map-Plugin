/** Read-only DOM presentation. Built as a self-contained module for the existing CDN loader. */
export const VERSION = '1.1.7';
export const SCRIPT_ID = 'reading';
const HOST_CSS = "/* Night-sakura reading shell. These selectors only affect this card's messages. */\n[data-mikage-reading]{--mr-paper:#fbf6ee;--mr-ink:#352e38;--mr-muted:#776773;--mr-line:#d5c2a1;--mr-rose:#80556f;--mr-gold:#b5996d;--mr-night:#332b3b;--mr-size:1rem;--mr-pad:clamp(18px,4.5%,34px);box-sizing:border-box;position:relative;isolation:isolate;min-width:0;max-width:760px;margin:8px auto 14px;padding:26px var(--mr-pad) 24px!important;color:var(--mr-ink)!important;font-family:\"Noto Serif SC\",\"Songti SC\",SimSun,serif;font-size:var(--mr-size)!important;line-height:1.95!important;border:1px solid #896345;border-radius:6px;background-color:var(--mr-paper)!important;background-image:var(--mr-flower),repeating-linear-gradient(0deg,#a37b4105 0 1px,transparent 1px 5px);background-repeat:no-repeat,repeat;background-position:right bottom,0 0;background-size:180px auto,auto;box-shadow:inset 0 0 0 3px var(--mr-paper),inset 0 0 0 4px var(--mr-line),0 4px 14px #24162518;overflow-wrap:anywhere;word-break:normal;text-align:start}\n[data-mikage-reading]::before{content:\"\";position:absolute;inset:12px 9px;pointer-events:none;border-inline-start:1px solid #b4987138;border-inline-end:1px solid #b4987138;z-index:-1}\n[data-mikage-reading][data-reading-theme=night]{--mr-paper:#302937;--mr-ink:#f0e4d5;--mr-muted:#cdb9aa;--mr-line:#806650;--mr-rose:#e2b6c7;background-image:repeating-linear-gradient(0deg,#e1bd7e04 0 1px,transparent 1px 5px)}\n[data-mikage-reading] p{margin:.25em 0 1em!important;font-size:inherit!important;line-height:inherit!important;color:inherit}\n[data-mikage-reading] q,[data-mikage-reading] em{color:var(--mr-rose)!important;font-style:normal!important}\n[data-mikage-reading] strong{color:var(--mr-rose)}\n[data-mikage-reading] blockquote{margin:1em 0;padding:.5em 1em;border-inline-start:2px solid var(--mr-line);background:#af8d5c0b;color:var(--mr-muted)}\n[data-mikage-reading] pre{max-width:100%;overflow:auto;white-space:pre-wrap}\n[data-mikage-reading] img:not([data-mr-portrait]){max-width:100%;height:auto}\n[data-mikage-reading] a{color:var(--mr-rose);text-decoration:underline;text-underline-offset:3px}\n[data-mikage-reading] [data-mr-owned]{box-sizing:border-box}\n[data-mr-owned] button,.mr-settings button{font:inherit;cursor:pointer;touch-action:manipulation}\n[data-mr-owned] button:focus-visible,.mr-settings :focus-visible{outline:2px solid #b47996;outline-offset:3px}\n.mr-tools{display:flex;justify-content:space-between;gap:12px;align-items:center;margin:0 0 18px;padding:0 0 10px;border-bottom:1px solid var(--mr-line);color:var(--mr-muted);font-size:12px;line-height:1.4}\n.mr-tools span{letter-spacing:2px;min-width:0}\n.mr-tools button{flex:none;border:0;color:var(--mr-rose);background:transparent;min-height:44px;padding:8px 4px;font-size:13px}\n.mr-tools::before{content:\"御\";display:grid;place-items:center;flex:none;width:28px;height:28px;color:#80556f;border:1px solid #c5aa82;transform:rotate(-4deg)}\n.mr-hero{position:relative;isolation:isolate;margin:-26px calc(-1 * var(--mr-pad)) 26px;min-height:215px;overflow:hidden;border-radius:5px 5px 0 0;border-bottom:7px ridge #bd925d;background:#3e3545}\n.mr-hero::before{content:\"\";position:absolute;inset:0;z-index:-2;background-image:linear-gradient(90deg,#291a35a8,#291a3520 65%),var(--mr-hero-image);background-size:cover;background-position:50% 50%}\n.mr-hero::after{content:\"\";position:absolute;inset:0;z-index:-1;background-image:var(--mr-branches);background-repeat:no-repeat;background-position:left top;background-size:290px auto;pointer-events:none}\n.mr-hero-copy{position:relative;width:58%;padding:85px 0 20px 24px;z-index:2}\n.mr-hero-title{display:block;margin:0;padding:12px 13px;background:#fbf6eeed;border:1px solid #bb8b62;box-shadow:0 0 0 3px #53364a99;color:#432e39;font-size:clamp(18px,3vw,25px);line-height:1.6;letter-spacing:2px;font-weight:500}\n.mr-hero-place{display:block;padding-top:9px;font-size:12px;line-height:1.6;color:#f4e5d2;text-shadow:0 1px 5px #24162c}\n.mr-hero-art{position:absolute;right:2%;top:12px;width:39%;height:calc(100% - 12px);overflow:hidden;pointer-events:none}\n.mr-hero-art img{position:absolute!important;max-width:none!important;max-height:none!important}\n.mr-lantern{position:absolute;right:5%;top:13px;width:22px;height:31px;border-radius:9px;background:repeating-linear-gradient(0deg,#ffe7a3 0 4px,#e0a868 4px 5px);box-shadow:0 0 16px #ffd49a66;border-block:3px solid #755037;z-index:3;pointer-events:none}\n.mr-lantern::after{content:\"\";position:absolute;width:3px;height:17px;top:28px;left:8px;background:#b8705a}\n.mr-bridge{position:relative;display:flex;align-items:center;justify-content:center;gap:12px;margin:26px calc(-1 * var(--mr-pad)) 0;padding:8px 10px;background:linear-gradient(#543540,#352536);border-block:1px solid var(--mr-gold);color:#f4e4c9;font-size:13px;line-height:1.6;letter-spacing:3px}\n.mr-bridge::before,.mr-bridge::after{content:\"❀\";color:#e4b2be;font-size:18px}\n[data-mikage-reading] [data-mikage-status-host]{display:block!important;margin:0 calc(-1 * var(--mr-pad)) -24px;width:calc(100% + 2 * var(--mr-pad))!important;border-radius:0 0 5px 5px;overflow:hidden}\n[data-mikage-reading][data-reading-motion=true]{animation:mr-page-in .35s ease-out both}\n[data-mikage-reading][data-reading-decor=false]{background-image:none}\n[data-mikage-reading][data-reading-decor=false] .mr-hero::after,[data-mikage-reading][data-reading-decor=false] .mr-lantern{display:none}\n.mr-settings-backdrop{position:fixed!important;inset:auto!important;z-index:2147483646!important;display:flex!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;overflow:hidden!important;padding:12px!important;margin:0!important;background:#24192b99!important;isolation:isolate;overscroll-behavior:contain;transform:none!important;filter:none!important}\n.mr-settings{--mr-dialog-paper:#fbf6ee;--mr-dialog-ink:#352e38;--mr-dialog-line:#d5c2a1;box-sizing:border-box!important;display:block!important;width:min(390px,100%)!important;min-width:0!important;min-height:0!important;max-height:calc(100dvh - 24px);overflow:auto!important;overscroll-behavior:contain;padding:0 18px 16px!important;margin:0!important;border:1px solid var(--mr-dialog-line)!important;border-radius:14px!important;background:var(--mr-dialog-paper)!important;color:var(--mr-dialog-ink)!important;box-shadow:0 16px 60px #1d122840;font:15px/1.7 system-ui,sans-serif!important;text-align:start}\n.mr-settings header{position:sticky!important;top:0!important;z-index:3;display:flex!important;justify-content:space-between;align-items:center;gap:12px;min-height:64px;margin:0 0 14px!important;padding:10px 0!important;border-bottom:1px solid var(--mr-dialog-line);background:var(--mr-dialog-paper)!important;color:var(--mr-dialog-ink)!important;font-weight:650}\n.mr-settings button{min-width:44px;min-height:44px;border:1px solid #c3ab91;border-radius:5px;background:#fffaf4;color:#754d68;padding:8px 12px}\n.mr-settings [aria-pressed=true]{background:#754d68;color:#fbf6ee;border-color:#754d68}\n.mr-settings fieldset{border:0;padding:0;margin:0 0 18px}.mr-settings legend{padding:0;margin:0 0 7px}.mr-settings .mr-options{display:flex;gap:7px;flex-wrap:wrap}.mr-settings label{display:flex;align-items:center;gap:10px;min-height:44px}.mr-settings input{accent-color:#80556f}.mr-settings p{font-size:13px;color:#776773}\n@keyframes mr-page-in{from{opacity:.6;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}\n@media(max-width:400px){.mr-hero{min-height:190px}.mr-hero-copy{padding-left:18px;padding-top:78px}.mr-hero-title{font-size:18px}.mr-hero-art{width:43%;right:0}.mr-settings-backdrop{padding:10px}}\n@media(prefers-reduced-motion:reduce){[data-mikage-reading]{animation:none!important}}\n/* Approved v2 art: independent border slices; text remains native and fluid. */\n[data-mikage-reading]{--mr-pad:clamp(12px,3.5%,26px);--mr-paper:#fbf6ee;--mr-ink:#352e38;--mr-rose:#80556f;border:6px solid #745847;border-image-source:var(--mr-frame);border-image-slice:125;border-image-width:6px;border-image-repeat:stretch;border-radius:0;padding:18px var(--mr-pad) 18px!important;background-clip:padding-box;box-shadow:0 5px 20px #20142130;line-height:1.85!important;font-family:\"Mikage Serif\",\"Noto Serif SC\",\"Songti SC\",SimSun,serif}\n[data-mikage-reading]::before{inset:12px 7px;border-color:#bf956133}\n[data-mikage-reading][data-reading-theme=night]{--mr-paper:#302b37;--mr-ink:#eee4d8;--mr-rose:#e5bcd2}\n[data-mikage-reading] p{margin:0 0 .9em!important}\n.mr-tools{margin:-6px 0 14px;padding:0 0 6px;gap:8px;min-height:44px;font-size:13px}\n.mr-tools .mr-context{flex:1;letter-spacing:.04em;line-height:1.6;overflow-wrap:anywhere}\n.mr-tools::before{content:\"❀\";border:1px solid #c5aa82;color:#80556f;background:#f1e5eb;width:26px;height:30px;font-size:21px}\n.mr-tools button{font-size:13px;min-width:60px}\n.mr-hero{margin:0 calc(-1 * var(--mr-pad)) 22px;min-height:220px;border-radius:0;border-bottom:1px solid #b78852}\n.mr-hero::before{background-image:linear-gradient(90deg,#25192c65,transparent 68%),var(--mr-hero-image);background-position:center;background-size:cover;filter:saturate(.92)}\n.mr-hero::after,.mr-lantern{display:none}\n.mr-hero-copy{width:54%;padding:92px 0 18px 16px}\n.mr-hero-title{font-size:clamp(17px,2.7vw,25px);padding:8px 9px;letter-spacing:.06em;background:#fbf6eef5;border:1px solid #c48f54;box-shadow:none}\n.mr-hero-place{font-size:13px;padding-top:10px;overflow-wrap:anywhere}\n.mr-hero-art{top:10px;bottom:0;height:auto;width:44%;right:0;filter:drop-shadow(-3px 3px 4px #24162530)}\n.mr-hero-art img{image-rendering:pixelated}\n.mr-bridge{isolation:isolate;min-height:44px;margin:16px calc(-1 * var(--mr-pad)) 0;padding:0;border:0;background:transparent;color:#382536;letter-spacing:.12em;font-weight:650;font-size:13px;overflow:hidden}\n.mr-bridge::before{content:\"\";position:absolute;inset:0;background-image:var(--mr-divider);background-size:100% auto;background-position:center;background-repeat:no-repeat;pointer-events:none;z-index:-1}\n.mr-bridge::after{display:none}.mr-bridge span{position:relative;padding:1px 5px;background:transparent!important;box-shadow:none!important;border:0!important;border-radius:0;font-size:13px;font-weight:500}\n\n/* Unlock slips sit between the reading divider and the existing status frame. */\n.mr-unlocks[data-mr-owned]{\n  --note-paper:#fcf7ed;--note-wash:#f4e8da;--note-ink:#392c36;--note-muted:#755463;\n  --note-line:#d5b995;--note-rule:#e3d2be;--note-accent:#8f4353;--note-button:#fffaf2;\n  isolation:isolate;position:relative;display:block;box-sizing:border-box;min-width:0;\n  margin:7px 0 12px;padding:3px clamp(10px,3%,18px);border:1px solid var(--note-line);border-radius:7px;\n  background:linear-gradient(118deg,var(--note-wash),var(--note-paper) 40%);color:var(--note-ink);\n  box-shadow:0 2px 5px #64453312;text-align:start;font:14px/1.45 system-ui,sans-serif;\n}\n.mr-unlocks[data-reading-theme=night]{\n  --note-paper:#322a36;--note-wash:#3e2e3d;--note-ink:#f3e8d8;--note-muted:#d9b9c5;\n  --note-line:#a78369;--note-rule:#634858;--note-accent:#ebadb9;--note-button:#473143;\n}\n.mr-unlocks-heading{display:flex;align-items:center;gap:9px;min-height:44px;color:var(--note-muted);font-size:12px}\n.mr-unlocks-heading strong{margin-inline-end:auto;color:var(--note-ink);font-size:15px;letter-spacing:.1em}\n.mr-unlocks .mr-unlocks-seal{\n  display:grid;flex:0 0 24px;place-items:center;height:24px;border:1px solid var(--note-accent);\n  outline:1px solid var(--note-accent);outline-offset:-4px;border-radius:3px;color:var(--note-accent);\n  font:600 13px/1 serif;transform:rotate(-6deg);\n}\n.mr-unlocks-row{padding:6px 0;border-top:1px solid var(--note-rule);overflow-wrap:anywhere}\n.mr-unlocks-row small{display:block;color:var(--note-muted);font-size:11px;font-weight:600;letter-spacing:.06em}\n.mr-unlocks-items{display:flex;flex-wrap:wrap;gap:5px;margin:3px 0}\n.mr-unlocks-row button{\n  min-height:44px;max-width:100%;padding:4px 8px;border:1px solid var(--note-rule);border-radius:5px;\n  background:var(--note-button);box-shadow:none;color:var(--note-muted);font:600 12px/1.25 system-ui,sans-serif;\n}\n.mr-unlocks-row button:not(:disabled)::after{content:\" ↗\";color:var(--note-accent)}\n.mr-unlocks-row button:hover,.mr-unlocks-row button:focus-visible{border-color:var(--note-accent);color:var(--note-accent)}\n.mr-unlocks-error{padding:5px 0;color:var(--note-accent);font-size:12px}\n\n[data-mikage-reading][data-reading-theme=night] .mr-hero-title{background:#302b37ed;color:var(--mr-ink);border-color:var(--mr-line)}\n[data-mikage-reading][data-reading-theme=night] .mr-bridge::before{filter:brightness(.68) saturate(.65)}\n[data-mikage-reading][data-reading-theme=night] .mr-bridge span{background:transparent!important;color:var(--mr-ink)}\n[data-mikage-reading][data-reading-theme=night] .mr-tools::before{background:#493644;color:#f0c0cc;border-color:#ab8668}\n.mr-settings[data-reading-theme=night]{--mr-dialog-paper:#302b37;--mr-dialog-ink:#eee4d8;--mr-dialog-line:#806650;color-scheme:dark}\n.mr-settings[data-reading-theme=night] button{background:#3b3043;color:#eee4d8;border-color:#806650}\n.mr-settings[data-reading-theme=night] [aria-pressed=true]{background:#e5bcd2;color:#302536;border-color:#e5bcd2}\n.mr-settings[data-reading-theme=night] p{color:#cdb9aa}\n[data-mikage-reading] [data-mikage-status-host]{margin-bottom:-18px;border-radius:0}\n[data-mikage-reading][data-reading-decor=false]{border-image:none;border-width:1px;border-color:var(--mr-line)}\n[data-mikage-reading][data-reading-decor=false] .mr-bridge::before{display:none}\n[data-mikage-reading][data-reading-decor=false] .mr-bridge{min-height:44px;border-top:1px solid var(--mr-line)}\n[data-mikage-reading][data-reading-decor=false] .mr-bridge span{background:transparent;color:var(--mr-ink)}\n@media(max-width:350px){[data-mikage-reading]{border-width:5px;border-image-width:5px;--mr-pad:10px}.mr-tools{gap:5px}.mr-tools::before{width:22px;font-size:18px}.mr-tools .mr-context{font-size:13px}.mr-hero{min-height:210px}.mr-hero-copy{width:53%;padding:90px 0 16px 10px}.mr-hero-title{font-size:17px}.mr-hero-art{width:45%}}\n\n[data-mikage-modal=reading] .mr-settings button{box-sizing:border-box;min-height:44px!important;font:inherit!important;border:1px solid var(--mr-dialog-line)!important;border-radius:8px!important;background:var(--mr-dialog-paper)!important;color:var(--mr-dialog-ink)!important;box-shadow:none!important;text-shadow:none!important}\n[data-mikage-modal=reading] .mr-settings [aria-pressed=true]{background:#754d68!important;color:#fffaf4!important;border-color:#754d68!important}\n[data-mikage-modal=reading] .mr-settings[data-reading-theme=night] [aria-pressed=true]{background:#e5bcd2!important;color:#302b37!important;border-color:#e5bcd2!important}\n[data-mikage-modal=reading] .mr-settings header button{flex:none;min-width:64px;padding:6px 12px!important}\n[data-mikage-modal=reading] .mr-settings fieldset{min-width:0!important;margin:0 0 16px!important}\n\n[data-mikage-reading] .mr-hero.mr-rain{\n  container-type:inline-size;display:flex;align-items:flex-end;\n  min-height:220px;background:#372a31;\n}\n[data-mikage-reading] .mr-hero.mr-rain::before{\n  background-image:linear-gradient(0deg,rgba(26,17,29,.84),rgba(34,21,33,.38) 40%,transparent 74%),linear-gradient(55deg,rgba(32,18,28,.5),transparent 68%),var(--mr-hero-image);\n}\n[data-mikage-reading] .mr-rain .mr-hero-copy{\n  box-sizing:border-box;width:100%;padding:64px 5.5% 20px;\n  padding:clamp(64px,20cqi,125px) 5.5% clamp(18px,5.4cqi,32px);\n  font-family:\"Mikage Serif\",\"Noto Serif CJK SC\",\"Songti SC\",serif;\n  text-align:left;text-shadow:0 1px 4px #1f111eee,0 2px 12px #27132288;\n}\n[data-mikage-reading] .mr-hero.mr-rain .mr-hero-title{\n  border:0;background:none;box-shadow:none;margin:0;padding:0;\n  font-size:18px;font-size:min(6.2cqi,32px);letter-spacing:.07em;\n  font-weight:500;line-height:1.45;color:#fffaf0;\n}\n[data-mikage-reading] .mr-rain .mr-hero-title>span{display:block;white-space:nowrap}\n[data-mikage-reading] .mr-rain .mr-hero-title>span:first-child{\n  color:#ffebd1;font-size:.76em;letter-spacing:.13em;margin-bottom:.25em;\n}\n[data-mikage-reading] .mr-rain .mr-hero-place{\n  display:flex;align-items:center;gap:.8em;padding:12px 0 0;\n  font-size:12px;font-size:clamp(11px,3.3cqi,15px);letter-spacing:.1em;color:#ffe8c8;\n}\n[data-mikage-reading] .mr-rain .mr-hero-place::before{\n  content:\"\";width:2.4em;height:1px;background:#eac18c;\n}\n[data-mikage-reading] .mr-rain .mr-hero-place:empty{display:none}";
const FRAME_CSS = "/* Shared reading theme injected only into known Mikage iframe documents. */\nhtml[data-mikage-reading-theme]{--mr-paper:#fbf6ee;--mr-ink:#352e38;--mr-line:#d5c2a1;--mr-rose:#80556f;--mr-night:#332b3b;--mr-soft:#eee5ee;--mr-muted:#776773;--mr-accent:#754d68;--mr-accent-ink:#fffaf4;--mr-elevated:#fffaf3;--mr-petal:#f1e3eb;--mr-leaf-bg:#eef1e8;--mr-leaf-ink:#56644e;--mr-shadow:#65445414}\nhtml[data-mikage-reading-theme=night]{--mr-paper:#302b37;--mr-ink:#eee4d8;--mr-line:#786455;--mr-rose:#e5bcd2;--mr-soft:#3c3243;--mr-muted:#cdbfcb;--mr-accent:#e5bcd2;--mr-accent-ink:#302b37;--mr-elevated:#393140;--mr-petal:#493748;--mr-leaf-bg:#334236;--mr-leaf-ink:#cbd8b8;--mr-shadow:#00000030}\nhtml[data-mikage-reading-theme] .shrine-game{background:var(--mr-paper);color:var(--mr-ink);border:1px solid #987344;border-radius:0 0 5px 5px;box-shadow:inset 0 0 0 2px #c5a575}\nhtml[data-mikage-reading-theme] .game-hud,html[data-mikage-reading-theme] .scene-dock{background:var(--mr-night);color:#f4e5ce;border-color:#c5a575}\nhtml[data-mikage-reading-theme] .dock-button{color:#f4e5ce;font-size:12px;min-height:52px;border-radius:0}\nhtml[data-mikage-reading-theme] .dock-button[aria-expanded=true]{outline:2px solid var(--mr-accent);outline-offset:-3px}\nhtml[data-mikage-reading-theme] .game-ledger,html[data-mikage-reading-theme] .roam-journal,html[data-mikage-reading-theme] .buildings-sheet{background:var(--mr-paper);color:var(--mr-ink);border-color:var(--mr-line)}\nhtml[data-mikage-reading-theme] .game-ledger button,html[data-mikage-reading-theme] .game-ledger b,html[data-mikage-reading-theme] .growth,html[data-mikage-reading-theme] .story-track{color:var(--mr-ink)}\nhtml[data-mikage-reading-theme] .paper,html[data-mikage-reading-theme] .panel-dialog,html[data-mikage-reading-theme] .life-dialog{background-color:var(--mr-paper);color:var(--mr-ink);border-color:var(--mr-line)}\nhtml[data-mikage-reading-theme] .paper-heading{border-color:var(--mr-line)}\nhtml[data-mikage-reading-theme] .story-choice{border-color:#c4a176;border-left-color:#a4656e;background:var(--mr-paper);color:var(--mr-ink)}\nhtml[data-mikage-reading-theme] .wood{background:linear-gradient(#614158,#3a293d);color:#f5e7d0;border-color:#c7a575;text-shadow:none;box-shadow:0 3px 0 #261c2d,inset 0 0 0 1px #835d71}\nhtml[data-mikage-reading-theme] .game{border-color:#61414e;box-shadow:inset 0 0 0 2px #d4b27a}\nhtml[data-mikage-reading-theme] .title-block h1{color:#fff0d5}\nhtml[data-mikage-reading-theme=night] .paper-content,html[data-mikage-reading-theme=night] .paper-content p,html[data-mikage-reading-theme=night] .paper-content h3,html[data-mikage-reading-theme=night] .paper h2,html[data-mikage-reading-theme=night] .close,html[data-mikage-reading-theme=night] .story-choice span,html[data-mikage-reading-theme=night] .story-choice small{color:var(--mr-ink)}\nhtml[data-mikage-reading-decor=false] .petals{display:none}\nhtml[data-mikage-reading-motion=false] .game *,html[data-mikage-reading-motion=false] .game *::before,html[data-mikage-reading-motion=false] .game *::after{animation:none!important;transition:none!important}\n/* Keep all six original controls and handlers; four primary, two secondary. */\nhtml[data-mikage-reading-theme] #shrine-game .scene-dock{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:0;padding:10px 10px 4px;aspect-ratio:auto;border-top:1px solid var(--mr-line);border-bottom:0;background:var(--mr-paper)}\nhtml[data-mikage-reading-theme] #shrine-game .scene-dock .dock-button{position:relative;inset:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;width:auto;height:auto;min-width:0;min-height:82px;padding:9px 3px 8px;gap:5px;font-size:13px;border:1px solid var(--mr-line);border-radius:9px;color:var(--mr-ink);background:linear-gradient(150deg,var(--mr-elevated),var(--mr-soft));box-shadow:inset 0 1px 0 #ffffff40,0 2px 5px var(--mr-shadow)}\nhtml[data-mikage-reading-theme] #shrine-game .scene-dock .dock-button>.board-sprite{position:static;inset:auto;flex:none;width:36px;height:36px;filter:drop-shadow(0 3px 2px var(--mr-shadow))}\nhtml[data-mikage-reading-theme] #shrine-game .scene-dock .dock-button>span:last-of-type{position:static;width:auto;height:auto;font-size:13px;line-height:1.5;letter-spacing:0;color:inherit;white-space:normal}\nhtml[data-mikage-reading-theme] #shrine-game .scene-dock #journal-button,html[data-mikage-reading-theme] #shrine-game .scene-dock #buildings{grid-column:span 2;min-height:44px;flex-direction:row;gap:8px;background:transparent;border-color:transparent;box-shadow:none}\nhtml[data-mikage-reading-theme] #shrine-game .scene-dock #journal-button>.board-sprite,html[data-mikage-reading-theme] #shrine-game .scene-dock #buildings>.board-sprite{width:25px;height:25px}\nhtml[data-mikage-reading-theme] #shrine-game .scene-dock .dock-button:focus-visible,html[data-mikage-reading-theme] #shrine-game .scene-dock .dock-button[aria-expanded=true]{outline:2px solid var(--mr-accent);outline-offset:-3px;background:var(--mr-petal);color:var(--mr-ink)}\nhtml[data-mikage-reading-theme=night] #shrine-game{background:var(--mr-paper);color:var(--mr-ink)}\nhtml[data-mikage-reading-theme=night] #shrine-game .game-hud{background:#302336;color:var(--mr-ink)}\nhtml[data-mikage-reading-theme=night] #shrine-game .game-hud>.skin-art{opacity:.25}\nhtml[data-mikage-reading-theme=night] #shrine-game .vn-task,html[data-mikage-reading-theme=night] #shrine-game .vn-records,html[data-mikage-reading-theme=night] #shrine-game .scene-view-switch,html[data-mikage-reading-theme=night] #shrine-game .scene-view-notice,html[data-mikage-reading-theme=night] #shrine-game .game-ledger{background:var(--mr-paper);color:var(--mr-ink);border-color:var(--mr-line)}\nhtml[data-mikage-reading-theme=night] #shrine-game .vn-task strong,html[data-mikage-reading-theme=night] #shrine-game .vn-records>summary,html[data-mikage-reading-theme=night] #shrine-game .game-ledger :is(b,strong,span,button){color:var(--mr-ink)}\nhtml[data-mikage-reading-theme=night] #shrine-game .scene-view-switch button,html[data-mikage-reading-theme=night] #shrine-game .scene-view-notice button{background:#3b3043;color:var(--mr-ink);border-color:var(--mr-line)}\nhtml[data-mikage-reading-theme=night] #shrine-game .scene-view-switch button[aria-pressed=true]{background:var(--mr-accent);color:var(--mr-accent-ink);border-color:var(--mr-accent)}\n\n/* Reading 1.1.2: one paper surface, compact controls and quiet gold rules. */\nhtml[data-mikage-reading-theme] #shrine-game{border:1px solid var(--mr-line);border-radius:0 0 9px 9px;box-shadow:none;background:var(--mr-paper);color:var(--mr-ink)}\nhtml[data-mikage-reading-theme] #shrine-game .torii-portal{display:grid;grid-template-columns:minmax(0,1fr) auto;background:var(--mr-paper)}\nhtml[data-mikage-reading-theme] #shrine-game .torii-portal>*{grid-column:1 / -1;min-width:0}\nhtml[data-mikage-reading-theme] #shrine-game .game-hud{grid-row:1;min-height:70px;padding:12px 50px 10px 14px;gap:3px 8px;background:linear-gradient(125deg,var(--mr-paper),var(--mr-soft))!important;border:0;border-bottom:1px solid var(--mr-line);color:var(--mr-ink)}\nhtml[data-mikage-reading-theme] #shrine-game .game-hud>.skin-art{opacity:.12}\nhtml[data-mikage-reading-theme] #shrine-game .torii-title{padding-left:10px;border-inline-start:3px solid var(--mr-accent);font-size:22px;line-height:1.3;letter-spacing:2px;color:var(--mr-accent);text-shadow:none}\nhtml[data-mikage-reading-theme] #shrine-game .torii-title:after{font-size:10px;letter-spacing:.14em;margin-top:3px;color:var(--mr-muted)}\nhtml[data-mikage-reading-theme] #shrine-game .torii-meta,html[data-mikage-reading-theme] #shrine-game .torii-phase{font-size:11px;line-height:1.5;color:var(--mr-muted);text-shadow:none}\nhtml[data-mikage-reading-theme] #shrine-game .game-hud #board-bell{top:10px;right:9px}\nhtml[data-mikage-reading-theme] #shrine-game .scene-view-switch{grid-column:1;grid-row:2;display:flex;gap:4px;min-width:0;padding:7px 4px 7px 10px;border:0;background:transparent}\nhtml[data-mikage-reading-theme] #shrine-game .scene-view-switch button{flex:1;min-width:0;min-height:44px;padding:5px 8px;font-size:12px;line-height:1.4;border:1px solid var(--mr-line);border-radius:7px;background:var(--mr-paper);color:var(--mr-ink);box-shadow:none}\nhtml[data-mikage-reading-theme] #shrine-game .scene-view-switch button[aria-pressed=true]{background:var(--mr-accent);border-color:var(--mr-accent);color:var(--mr-accent-ink)}\nhtml[data-mikage-reading-theme] #shrine-game .scene-mode-bar{grid-column:2;grid-row:2;display:flex;align-items:center;min-width:0;padding:7px 10px 7px 3px;border:0;background:transparent}\nhtml[data-mikage-reading-theme] #shrine-game .scene-art-controls{gap:0}\nhtml[data-mikage-reading-theme] #shrine-game .scene-art-controls>span,html[data-mikage-reading-theme] #shrine-game #scene-return-controls>span{display:none}\nhtml[data-mikage-reading-theme] #shrine-game .scene-mode-bar button{min-height:44px;padding:5px 8px;font-size:11px;line-height:1.4;border:1px solid var(--mr-line);border-radius:7px;background:var(--mr-soft);color:var(--mr-accent)}\nhtml[data-mikage-reading-theme] #shrine-game .skin-map{margin:2px 10px 10px;border:1px solid var(--mr-line);border-radius:12px;overflow:hidden;box-shadow:0 5px 16px var(--mr-shadow)}\nhtml[data-mikage-reading-theme] #shrine-game .story-track{padding:7px 12px;font-size:11px;border-color:var(--mr-line);background:transparent;color:var(--mr-muted)}\nhtml[data-mikage-reading-theme] #shrine-game .vn-task{margin:0;padding:10px 12px;font-size:12px;line-height:1.6;border:0;border-bottom:1px solid var(--mr-line);border-radius:0;background:var(--mr-paper);color:var(--mr-ink)}\nhtml[data-mikage-reading-theme] #shrine-game .vn-task strong{display:inline-flex;align-items:center;min-height:25px;padding:2px 8px;border:1px solid var(--mr-line);border-radius:5px;background:var(--mr-leaf-bg);color:var(--mr-leaf-ink);font-size:10px;font-weight:500;letter-spacing:.08em;margin-right:9px}\nhtml[data-mikage-reading-theme] #shrine-game .vn-records{margin:0;padding:0 12px;border:0;border-bottom:1px solid var(--mr-line);background:var(--mr-paper);color:var(--mr-ink)}\nhtml[data-mikage-reading-theme] #shrine-game .vn-records>summary{min-height:44px;padding:10px 0;font-size:12px;line-height:1.7;border:0;background:transparent;color:var(--mr-accent)}\nhtml[data-mikage-reading-theme] #shrine-game .torii-watermark{min-height:38px;height:auto;margin:0;padding:10px 40px;font-size:10px;line-height:1.8;border:0;border-radius:0;background:var(--mr-soft);color:var(--mr-muted);text-shadow:none}\nhtml[data-mikage-reading-theme] #shrine-game .torii-watermark>.skin-art{display:none}\nhtml[data-mikage-reading-theme] #shrine-game #board-fox{width:32px;height:32px;left:4px;bottom:2px}\n\n/* Paper tabs: native controls stay in place; no sticky touch-hover fill. */\nhtml[data-mikage-reading-theme] #shrine-game .scene-dock .dock-button:nth-child(2){background:linear-gradient(145deg,var(--mr-elevated),var(--mr-leaf-bg))}\nhtml[data-mikage-reading-theme] #shrine-game .scene-dock .dock-button:nth-child(3){background:linear-gradient(145deg,var(--mr-elevated),var(--mr-petal))}\nhtml[data-mikage-reading-theme] #shrine-game .scene-dock .dock-button:active{transform:translateY(1px);box-shadow:inset 0 1px 4px var(--mr-shadow)}\nhtml[data-mikage-reading-theme] #shrine-game .scene-dock .dock-button>span:last-of-type{font-weight:500;letter-spacing:.06em}\nhtml[data-mikage-reading-theme] #shrine-game .torii-meta{padding:2px 6px;border:1px solid var(--mr-line);border-radius:5px;background:var(--mr-elevated)}\nhtml[data-mikage-reading-theme] #shrine-game .scene-view-switch button{box-shadow:inset 0 1px 0 #ffffff40,0 2px 4px var(--mr-shadow)}\nhtml[data-mikage-reading-theme] #shrine-game .scene-view-switch button[aria-pressed=true]{background:linear-gradient(135deg,var(--mr-accent),#845e77);color:var(--mr-accent-ink)}\nhtml[data-mikage-reading-theme=night] #shrine-game .scene-view-switch button[aria-pressed=true]{background:var(--mr-accent)}\nhtml[data-mikage-reading-theme] #shrine-game .vn-records>summary::marker{color:var(--mr-accent)}\n@media(hover:hover) and (pointer:fine){html[data-mikage-reading-theme] #shrine-game .scene-dock .dock-button:hover{transform:translateY(-2px);border-color:var(--mr-accent);box-shadow:0 5px 10px var(--mr-shadow)}}\n";
const ASSET_REF = 'e72763467967bffaabc77e7b1984ea6a91d92721';
const ASSET_ROOT = `https://cdn.jsdelivr.net/gh/AliceNekoqqq/Aliceneko-Map-Plugin@${ASSET_REF}/mikage-shrine/assets/`;
const ART_ROOT = 'https://cdn.jsdelivr.net/gh/AliceNekoqqq/Aliceneko-Map-Plugin@fb8538d08732d8bd0388f268ffdb1b28fd5711f1/mikage-shrine/assets/reading-v2/';
const TIME_SCENES = {"day": "https://cdn.jsdelivr.net/gh/AliceNekoqqq/Aliceneko-Map-Plugin@8bd6001ee4595c0a4ccadbcab8736308c0c39633/mikage-shrine/assets/regions/time-of-day/r01-day.webp", "dusk": "https://cdn.jsdelivr.net/gh/AliceNekoqqq/Aliceneko-Map-Plugin@8bd6001ee4595c0a4ccadbcab8736308c0c39633/mikage-shrine/assets/regions/time-of-day/r01-dusk.webp", "night": "https://cdn.jsdelivr.net/gh/AliceNekoqqq/Aliceneko-Map-Plugin@8bd6001ee4595c0a4ccadbcab8736308c0c39633/mikage-shrine/assets/regions/time-of-day/r01-night.webp"};
const JOURNAL_FEATURES = {
  decorate: ['布置', 'life', 'decor'],
  craft: ['手作', 'life', 'craft'],
  cook: ['料理', 'life', 'craft'],
  grow: ['小菜圃', 'life', 'garden'],
  shop: ['生活商店', 'life', 'shop'],
  travel: ['出行手帐', 'life', 'album'],
  photos: ['记录风景', 'life', 'album'],
  festival: ['祭典筹备', 'life', 'festival'],
  yokaiGuests: ['妖怪来客', 'board', 'guests'],
};
const UNLOCK_GROUPS = {
  region: ['地区开放', 'map'],
  outfit: ['衣橱新收', 'wardrobe'],
  feature: ['生活功能', 'life'],
  recipe: ['新配方', 'life'],
  quest: ['衣装支线', 'wardrobe'],
  main: ['主线绘马', 'board'],
};

function unlockSnapshot(state, engine) {
  const config = engine?.config;
  if (!config || !config.stages.some(stage => stage.level === state?.进度?.阶段) ||
      !Array.isArray(state.地图?.开放地区)) return null;

  const groups = {region: new Map(), outfit: null, feature: null, recipe: null, quest: null, main: null};
  const regions = new Set(state.地图.开放地区.map(row => row?.编号));
  for (const {id, name} of config.regions) if (regions.has(id)) groups.region.set(id, name);

  if (Array.isArray(state.衣橱?.已解锁)) {
    const outfits = new Map();
    const owned = new Set(state.衣橱.已解锁.map(row => `${row?.角色}:${row?.衣装}`));
    for (const {outfits: catalog} of [...config.wardrobeRewards, ...config.wardrobeShop.products]) {
      for (const {actor, id, name} of catalog) {
        const key = `${actor}:${id}`;
        if (owned.has(key)) outfits.set(key, `${name}（${actor === 'tomoe' ? '巴卫' : '玩家'}）`);
      }
    }
    groups.outfit = outfits;
  }

  if (state.生活) try {
    const life = engine.life.view(state);
    groups.feature = new Map(Object.entries(JOURNAL_FEATURES)
      .filter(([id]) => life.unlocked.features[id] === true).map(([id, [name]]) => [id, name]));
    groups.recipe = new Map(life.recipes.map(({id, name}) => [id, name]));
  } catch { /* A legacy snapshot can lack the fields required by the life view. */ }

  if (Array.isArray(state.主线?.已显现)) {
    const revealed = new Set(state.主线.已显现.map(row => row?.编号));
    groups.main = new Map(config.stages.filter(({mainId}) => revealed.has(mainId))
      .map(({mainId, level}) => [mainId, config.mainTitles[level - 1]]));
  }
  if (state.主线 && state.记录 && state.绘马板 && state.神社) try {
    groups.quest = new Map(config.wardrobeQuests.filter(({id}) => engine.wardrobeQuestView(state, id)?.ready)
      .map(({id, title}) => [id, title]));
  } catch { /* Wait for migration before comparing legacy quest records. */ }
  return groups;
}

function newUnlocks(before, after) {
  if (!before || !after) return [];
  return Object.entries(UNLOCK_GROUPS).flatMap(([kind, [label, panel]]) => {
    const previous = before[kind], current = after[kind];
    if (!previous || !current) return [];
    const items = [...current].filter(([id]) => !previous.has(id))
      .map(([id, name]) => ({id, name, panel:kind === 'feature' ? JOURNAL_FEATURES[id][1] : panel}));
    return items.length ? [{kind, label, items}] : [];
  });
}
const STORAGE = 'mikage:reading:1';
const SCRIPT_UUID = '942e5145-090d-52b2-8e13-455609375d17';
const TITLES = {'opening-4':'最美的不是下雨天，是曾与你躲过雨的屋檐','opening-1':'修缮现场初遇','opening-2':'带着心愿的来访者','opening-3':'神社的安静午后'};
const DEFAULTS = Object.freeze({enabled:true,theme:'paper',size:18,decor:true,motion:true});
function normalized(value){
  return {enabled:value?.enabled!==false,theme:value?.theme==='night'?'night':'paper',size:[16,18,20].includes(value?.size)?value.size:18,decor:value?.decor!==false,motion:value?.motion!==false};
}
function svgURL(svg){return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';}
// Original UI ornament, independent of narrative content and remotely supplied markup.
const BRANCHES=svgURL('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="160" viewBox="0 0 300 160"><path d="M0 20Q95 72 210 55M55 43Q85 116 150 142M114 58Q165 15 250 17" fill="none" stroke="#553742" stroke-width="5"/><g fill="#e5acc0" stroke="#f7d8df" stroke-width="1.5"><path d="M45 42q-16-25-23-6t18 16q-18 15-3 23t15-19q23 15 27-2T54 42q5-23-9-16t0 16Z"/><path d="M116 63q-16-25-23-6t18 16q-18 15-3 23t15-19q23 15 27-2T125 63q5-23-9-16t0 16Z"/><path d="M192 49q-16-25-23-6t18 16q-18 15-3 23t15-19q23 15 27-2T201 49q5-23-9-16t0 16Z"/><path d="M145 130q-12-19-17-4t13 12q-13 11-2 17t11-14q17 11 20-2t-18-9q4-17-7-12t0 12Z"/></g></svg>');
const FLOWER=svgURL('<svg xmlns="http://www.w3.org/2000/svg" width="190" height="190" viewBox="0 0 190 190"><g opacity=".16"><path d="M190 180Q90 160 45 90M130 156Q120 75 70 40" fill="none" stroke="#9d536c" stroke-width="3"/><g fill="#bc718c"><path d="M72 90q-18-25-23-6t17 16q-17 15-2 23t14-18q23 14 26-3T81 90q5-23-9-16t0 16Z"/><path d="M135 140q-18-25-23-6t17 16q-17 15-2 23t14-18q23 14 26-3T144 140q5-23-9-16t0 16Z"/></g></g></svg>');

export function start(){
  let host,doc;
  try{host=window.parent;doc=host.document;if(!doc?.body)throw Error('页面未就绪');}catch{throw Object.assign(Error('正文美化暂时无法访问聊天页面'),{mikageRetryableStart:true});}
  if(typeof getChatMessages!=='function')throw Object.assign(Error('请启用酒馆助手后重试正文美化'),{mikageRetryableStart:true});
  host.MikageReading?.dispose?.();
  let settings={...DEFAULTS},disposed=false,queued=false,dialog=null,dialogCleanup=null,focusBefore=null,hasScanned=false;
  try{settings=normalized(JSON.parse(host.localStorage.getItem(STORAGE)||'null'));}catch{}
  const stops=[],owned=new Map(),frames=new Map(),styledDocs=new Map(),rowCache=new Map();
  const unlockCache=new Map(),unlockNotes=new Map();
  const style=doc.createElement('style');style.dataset.mikageReadingStyle='host';style.textContent=HOST_CSS;doc.head.append(style);
  const node=(tag,text)=>{const el=doc.createElement(tag);if(text!==undefined)el.textContent=text;return el;};
  function scopeActive(){
    // A character-bound helper iframe is the primary scope. A core context, when
    // exposed, also prevents a stale script from styling a different character.
    try{const c=host.SillyTavern?.getContext?.();if(!c)return true;if(c.groupId)return false;
      const scripts=c.characters?.[c.characterId]?.data?.extensions?.tavern_helper?.scripts;
      return Array.isArray(scripts)&&scripts.some(s=>s.id===SCRIPT_UUID&&s.enabled!==false);
    }catch{return false;}
  }
  const isAssistant=row=>row?.role==='assistant'||row?.is_user===false||row?.mes_type==='assistant';
  function readRow(id){
    if(!Number.isInteger(id)||id<0)return null;
    if(rowCache.has(id))return rowCache.get(id);
    try{const rows=getChatMessages(id,{include_swipes:false});const row=rows?.find(r=>Number(r.message_id)===id);if(row)rowCache.set(id,row);return row??null;}catch{return null;}
  }
  function rowFor(el){
    const row=readRow(Number(el.getAttribute('mesid')));
    return isAssistant(row)?row:null;
  }
  function release(record){
    record.portraitResize?.disconnect();
    if(record.portrait)try{record.art?.releasePortrait?.(record.portrait);}catch{}
    for(const el of record.nodes)el.remove();
    record.body.removeAttribute('data-mikage-reading');record.body.removeAttribute('data-reading-theme');record.body.removeAttribute('data-reading-motion');record.body.removeAttribute('data-reading-decor');
    for(const key of ['--mr-size','--mr-flower','--mr-branches','--mr-frame','--mr-divider'])record.body.style.removeProperty(key);
    owned.delete(record.body);
  }
  function restoreDoc(child){const s=styledDocs.get(child);s?.remove();styledDocs.delete(child);try{for(const key of ['data-mikage-reading-theme','data-mikage-reading-motion','data-mikage-reading-decor'])child.documentElement.removeAttribute(key);}catch{}}
  function themeFrame(frame){
    try{const child=frame.contentDocument;if(!child?.head)return;
      if(!settings.enabled||!scopeActive()){restoreDoc(child);return;}
      let s=styledDocs.get(child);if(!s?.isConnected){s=child.createElement('style');s.dataset.mikageReadingStyle='frame';s.textContent=FRAME_CSS;child.head.append(s);styledDocs.set(child,s);}
      for(const [key,value] of Object.entries({'data-mikage-reading-theme':settings.theme,'data-mikage-reading-motion':String(settings.motion),'data-mikage-reading-decor':String(settings.decor)}))if(child.documentElement.getAttribute(key)!==value)child.documentElement.setAttribute(key,value);
    }catch{/* Cross-origin optional panels keep their original appearance. */}
  }
  function apply(record){
    const body=record.body;body.setAttribute('data-mikage-reading','1');body.setAttribute('data-reading-theme',settings.theme);body.setAttribute('data-reading-decor',String(settings.decor));
    body.setAttribute('data-reading-motion',String(settings.motion&&record.animate));
    body.style.setProperty('--mr-frame',`url("${ART_ROOT}paper-frame-v2.png")`);body.style.setProperty('--mr-divider',`url("${ART_ROOT}knot-divider-v2.png")`);
    body.style.setProperty('--mr-size',(settings.size/16)+'rem');body.style.setProperty('--mr-flower',FLOWER);body.style.setProperty('--mr-branches',BRANCHES);
  }
  function header(record,row){
    const match=String(row.message||'').match(/<!--MikageOpeningStarted:(opening-[1234])-->/);
    const toolbar=node('div');toolbar.className='mr-tools';toolbar.dataset.mrOwned='toolbar';
    const label=node('span','巴卫');label.className='mr-context';toolbar.append(label);record.context=label;const button=node('button','阅读设置');button.type='button';button.addEventListener('click',showSettings);toolbar.append(button);
    record.body.prepend(toolbar);record.nodes.push(toolbar);
    if(!match)return;
    const hero=node('header');hero.className=match[1]==='opening-4'?'mr-hero mr-rain':'mr-hero';hero.dataset.mrOwned='hero';hero.style.setProperty('--mr-hero-image',`url("${ASSET_ROOT}statusbar/shrine-courtyard-v1.webp")`);
    const copy=node('div');copy.className='mr-hero-copy';const title=node('span',TITLES[match[1]]);title.className='mr-hero-title';
    if(match[1]==='opening-4'){
      const [lead,main]=TITLES[match[1]].split('，');
      title.replaceChildren(node('span',lead+'，'),node('span',main));
    }
    copy.append(title);
    record.place=node('span');record.place.className='mr-hero-place';copy.append(record.place);hero.append(copy);
    toolbar.after(hero);record.nodes.push(hero);record.hero=hero;
    updatePortrait(record,row);
  }
  function updatePortrait(record,row){
    if(!record.hero)return;
    const art=host.MikageCharacterArt,outfit=row.data?.stat_data?.巴卫?.服装;
    const env=row.data?.stat_data?.环境||{};
    const period=['凌晨','夜晚','night'].includes(env.时段)?'night':['黄昏','傍晚','dusk'].includes(env.时段)?'dusk':'day';
    // The approved veranda is afternoon-only; story time and reader theme are independent.
    const scene=env.时段==='午后'?ART_ROOT+'veranda-header-v2.png':TIME_SCENES[period];
    if(typeof scene==='string'&&/^https:\/\//.test(scene))record.hero.style.setProperty('--mr-hero-image',`url("${scene.replaceAll('"','%22')}")`);
    if(record.place)record.place.textContent=[env.所在位置||env.地点,env.时段].filter(x=>typeof x==='string'&&x).join(' · ').slice(0,140);
    if(record.hero.classList.contains('mr-rain')||!art?.portrait||!art?.portraitPlacement||typeof outfit!=='string'||!outfit){if(record.portrait){record.portraitResize?.disconnect();record.portrait.remove();record.portrait=null;record.artSignature=null;}return;}
    const signature=[art.fingerprint,art.rendererRevision,outfit].join(':');if(record.artSignature===signature)return;
    if(record.portrait){record.portraitResize?.disconnect();record.art?.releasePortrait?.(record.portrait);record.portrait.remove();record.portrait=null;}
    const portrait=node('div');portrait.className='mr-hero-art';const image=node('img');image.dataset.mrPortrait='true';image.alt='巴卫当前衣装';portrait.append(image);record.hero.append(portrait);
    try{
      const url=art.portrait('tomoe',outfit);if(typeof url!=='string'||!/^https:\/\//.test(url))throw Error('Invalid portrait URL');image.src=url;
      // Use the existing alpha-aware metrics, then align the visible head to the
      // top. The hero clips the lower body while preserving ears and shoulders.
      const place=()=>{const width=portrait.clientWidth;if(!width)return;const p=art.portraitPlacement('tomoe',outfit,width,width*1.9);Object.assign(image.style,{width:p.width+'px',height:p.height+'px',left:p.left+'px',top:(p.top-p.visibleTop)+'px'});};
      if(host.ResizeObserver){record.portraitResize=new host.ResizeObserver(place);record.portraitResize.observe(portrait);}place();
      image.addEventListener('error',()=>{portrait.hidden=true;},{once:true});record.portrait=portrait;record.art=art;record.artSignature=signature;
    }catch{portrait.remove();}
  }
  function refreshBridge(record){
    const anchor=record.body.querySelector('[data-mikage-status-host]');
    if(!anchor){record.bridge?.remove();record.bridge=null;return;}
    if(!record.bridge?.isConnected){const divider=node('div');divider.append(node('span','檐下此刻'));divider.className='mr-bridge';divider.dataset.mrOwned='bridge';record.bridge=divider;record.nodes.push(divider);}
    const next=unlockNotes.get(record.body)?.element;
    const target=next?.nextElementSibling===anchor?next:anchor;
    if(target.previousElementSibling!==record.bridge)target.before(record.bridge);
  }
  function savedUnlocks(id,row,engine){
    if(unlockCache.has(id))return unlockCache.get(id);
    let state;
    try{state=(typeof Mvu==='undefined'?host.Mvu:Mvu)?.getMvuData?.({type:'message',message_id:id})?.stat_data;}catch{}
    const snapshot=unlockSnapshot(state??row.data?.stat_data,engine);
    unlockCache.set(id,snapshot);
    return snapshot;
  }
  function previousUnlocks(id,engine){
    for(let prior=id-1;prior>=Math.max(0,id-64);prior--){
      const row=readRow(prior);
      if(!row)return null;
      if(row.is_system===true)continue;
      const snapshot=savedUnlocks(prior,row,engine);
      if(snapshot||isAssistant(row))return snapshot;
    }
    return null;
  }
  function removeUnlockNote(body){
    unlockNotes.get(body)?.element.remove();unlockNotes.delete(body);
  }
  function refreshUnlockNote(body,row){
    const engine=host.MikageShrineRuntime?.engine,id=Number(row.message_id);
    if(!engine||id===0||host.MikageDeveloperSandbox?.active){removeUnlockNote(body);return;}
    const after=savedUnlocks(id,row,engine);
    const groups=after?newUnlocks(previousUnlocks(id,engine),after):[];
    if(!groups.length){removeUnlockNote(body);return;}

    const signature=JSON.stringify([id,row.swipe_id??0,groups,!!host.MikageShrinePanels?.open]);
    let entry=unlockNotes.get(body);
    if(entry?.signature!==signature){
      removeUnlockNote(body);
      const element=node('section');element.className='mr-unlocks';element.dataset.mrOwned='unlocks';element.setAttribute('aria-label','本回合新解锁');
      const heading=node('div');heading.className='mr-unlocks-heading';
      const seal=node('span','启');seal.className='mr-unlocks-seal';seal.setAttribute('aria-hidden','true');
      const count=groups.reduce((sum,group)=>sum+group.items.length,0);
      heading.append(seal,node('strong','神社新笺'),node('span',`${count} 项新解锁`));element.append(heading);
      for(const {kind,label,items} of groups){
        const line=node('div');line.className='mr-unlocks-row';line.dataset.unlockKind=kind;
        const links=node('div');links.className='mr-unlocks-items';
        line.append(node('small',label),links);
        for(const {id,name,panel} of items){
          const button=node('button',name);button.type='button';
          button.dataset.unlockId=id;
          button.setAttribute('aria-label','查看'+name);
          button.disabled=!host.MikageShrinePanels?.open;
          button.addEventListener('click',async()=>{
            error.hidden=true;
            try{await host.MikageShrinePanels.open(panel,{kind,id});}catch{error.hidden=false;}
          });
          links.append(button);
        }
        element.append(line);
      }
      const error=node('div','手帖暂时打不开，请再点一次。');error.className='mr-unlocks-error';error.setAttribute('role','status');error.hidden=true;element.append(error);
      entry={element,signature};unlockNotes.set(body,entry);
    }
    entry.element.dataset.readingTheme=settings.theme;
    const anchor=body.querySelector('[data-mikage-status-host]');
    if(anchor){if(anchor.previousElementSibling!==entry.element)anchor.before(entry.element);}
    else if(body.lastElementChild!==entry.element)body.append(entry.element);
  }
  function scan(){
    queued=false;if(disposed)return;const scoped=scopeActive(),active=settings.enabled&&scoped;
    for(const record of [...owned.values()])if(!active||!record.body.isConnected)release(record);
    for(const body of unlockNotes.keys())if(!scoped||!body.isConnected)removeUnlockNote(body);
    const messages=[...doc.querySelectorAll('#chat .mes[mesid]')];
    const latest=messages.filter(el=>rowFor(el)).at(-1);
    if(scoped)for(const el of messages){
      const body=el.querySelector('.mes_text');if(!body||body.querySelector('textarea')||el.querySelector('.edit_textarea')){if(owned.has(body))release(owned.get(body));removeUnlockNote(body);continue;}
      const row=rowFor(el);const text=String(row?.message||'');
      if(!row||row.is_system===true||/^\s*<MikageOpeningScreen\/>\s*(?:<StatusPlaceHolderImpl\/>\s*)?$/.test(text)){
        if(owned.has(body))release(owned.get(body));removeUnlockNote(body);continue;
      }
      refreshUnlockNote(body,row);
      if(!active)continue;
      const signature=String(row.swipe_id??0)+':'+(text.match(/<!--MikageOpeningStarted:[^>]+-->/)?.[0]||'');
      let record=owned.get(body);
      if(record&&(record.signature!==signature||!record.nodes[0]?.isConnected)){release(record);record=null;}
      if(!record){record={body,nodes:[],signature,portrait:null,bridge:null,animate:hasScanned&&el===latest};owned.set(body,record);header(record,row);}
      if(el!==latest)record.animate=false;
      const place=row.data?.stat_data?.环境?.所在位置||row.data?.stat_data?.环境?.地点;
      if(record.context)record.context.textContent='巴卫'+(typeof place==='string'&&place?' · '+place.slice(0,100):'');
      apply(record);updatePortrait(record,row);refreshBridge(record);
    }
    hasScanned=true;
    const eligible=new Set(doc.querySelectorAll('iframe[title="游戏标题页"],iframe[title="游戏标题页重播"],iframe[title="御影神社状态栏"],iframe[data-mikage-panel-frame]'));
    for(const [frame,fn] of frames)if(!frame.isConnected||!eligible.has(frame)){frame.removeEventListener('load',fn);try{restoreDoc(frame.contentDocument);}catch{}frames.delete(frame);}
    for(const frame of eligible){if(!frames.has(frame)){const load=()=>themeFrame(frame);frame.addEventListener('load',load);frames.set(frame,load);}themeFrame(frame);}
    for(const child of [...styledDocs.keys()])if(!active||!child.defaultView?.frameElement?.isConnected)restoreDoc(child);
  }
  function schedule(){if(disposed||queued)return;queued=true;queueMicrotask(scan);}
  function invalidate(){rowCache.clear();unlockCache.clear();schedule();}
  function save(){try{host.localStorage.setItem(STORAGE,JSON.stringify(settings));}catch{}if(dialog)dialog.querySelector('.mr-settings')?.setAttribute('data-reading-theme',settings.theme);schedule();}
  function closeSettings(){if(!dialog)return;dialogCleanup?.();dialogCleanup=null;dialog.remove();dialog=null;focusBefore?.focus?.({preventScroll:true});focusBefore=null;}
  function showSettings(){
    if(disposed)return;closeSettings();focusBefore=doc.activeElement;
    const backdrop=node('div');backdrop.className='mr-settings-backdrop';const panel=node('section');panel.className='mr-settings';panel.setAttribute('data-reading-theme',settings.theme);panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-label','正文阅读设置');
    const heading=node('header');heading.append(node('span','正文阅读设置'));const close=node('button','关闭');close.type='button';close.addEventListener('click',closeSettings);heading.append(close);panel.append(heading);
    function choices(label,key,items){const group=node('fieldset');group.append(node('legend',label));const options=node('div');options.className='mr-options';for(const [value,title]of items){const b=node('button',title);b.type='button';b.dataset.setting=key;b.dataset.value=String(value);b.setAttribute('aria-pressed',String(settings[key]===value));b.addEventListener('click',()=>{settings={...settings,[key]:value};save();for(const item of options.children)item.setAttribute('aria-pressed',String(item===b));});options.append(b);}group.append(options);panel.append(group);}
    choices('阅读底色','theme',[['paper','和纸'],['night','夜读']]);choices('正文字号','size',[[16,'标准'],[18,'大字'],[20,'更大']]);
    for(const [key,title]of [['decor','页框与装饰'],['motion','入场动效'],['enabled','启用正文美化']]){const label=node('label');const input=node('input');input.type='checkbox';input.checked=settings[key];input.addEventListener('change',()=>{settings={...settings,[key]:input.checked};save();});label.append(input,node('span',title));panel.append(label);}
    panel.append(node('p','设置只影响阅读显示，关闭后恢复原有正文。'));backdrop.append(panel);backdrop.addEventListener('click',e=>{if(e.target===backdrop)closeSettings();});
    backdrop.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeSettings();return;}if(e.key!=='Tab')return;const list=[...panel.querySelectorAll('button,input')];const first=list[0],last=list.at(-1);if(e.shiftKey&&doc.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&doc.activeElement===last){e.preventDefault();first.focus();}});
    // Escape transformed chat/body containers and follow the visual viewport.
    backdrop.dataset.mikageModal='reading';
    const viewport=host.visualViewport;
    const fit=()=>{
      const width=Math.max(1,Number(viewport?.width||host.innerWidth||doc.documentElement.clientWidth));
      const height=Math.max(1,Number(viewport?.height||host.innerHeight||doc.documentElement.clientHeight));
      for(const [key,value]of Object.entries({left:(viewport?.offsetLeft||0)+'px',top:(viewport?.offsetTop||0)+'px',width:width+'px',height:height+'px'}))backdrop.style.setProperty(key,value,'important');
      panel.style.setProperty('max-height',Math.max(1,height-24)+'px','important');
    };
    host.addEventListener('resize',fit);viewport?.addEventListener('resize',fit);viewport?.addEventListener('scroll',fit);
    dialogCleanup=()=>{host.removeEventListener('resize',fit);viewport?.removeEventListener('resize',fit);viewport?.removeEventListener('scroll',fit);};
    dialog=backdrop;doc.documentElement.append(backdrop);fit();panel.scrollTop=0;close.focus({preventScroll:true});
  }
  const observer=new host.MutationObserver(records=>{if(records.some(r=>{const target=r.target.nodeType===1?r.target:r.target.parentElement;if(target?.closest?.('[data-mr-owned],.mr-settings-backdrop'))return false;if(r.type==='childList'&&[...r.addedNodes,...r.removedNodes].every(n=>n.nodeType===1&&(n.hasAttribute?.('data-mr-owned')||n.hasAttribute?.('data-mikage-reading-style'))))return false;return true;}))schedule();});
  observer.observe(doc.body,{childList:true,subtree:true,characterData:true});
  function onHost(name,fn=schedule){host.addEventListener(name,fn);stops.push(()=>host.removeEventListener(name,fn));}
  for(const event of ['mikage:art-ready','mikage:panels-ready','mikage:mvu-message-replaced','mikage:dev-changed'])onHost(event,invalidate);
  let mvuRefresh;
  function refreshSavedState(){clearTimeout(mvuRefresh);mvuRefresh=setTimeout(invalidate,0);}
  onHost('mikage:mvu-status',refreshSavedState);
  let mvuAttached=false;
  function attachMvu(){
    const events=(typeof Mvu==='undefined'?host.Mvu:Mvu)?.events;
    if(disposed||mvuAttached||!events||typeof eventOn!=='function')return;
    mvuAttached=true;
    for(const event of [events.VARIABLE_UPDATE_ENDED,events.VARIABLE_INITIALIZED])if(event){
      const sub=eventOn(event,refreshSavedState);stops.push(()=>sub?.stop?.());
    }
    invalidate();
  }
  attachMvu();
  if(typeof waitGlobalInitialized==='function')Promise.resolve().then(()=>waitGlobalInitialized('Mvu')).then(attachMvu).catch(()=>{});
  if(typeof eventOn==='function'&&typeof tavern_events==='object')for(const key of ['CHAT_CHANGED','MESSAGE_RECEIVED','MESSAGE_UPDATED','MESSAGE_SWIPED','MESSAGE_DELETED'])if(tavern_events[key]){const subscription=eventOn(tavern_events[key],()=>{if(key==='CHAT_CHANGED')closeSettings();invalidate();});stops.push(()=>subscription?.stop?.());}
  if(typeof eventOn==='function'&&typeof getButtonEvent==='function'){const sub=eventOn(getButtonEvent('正文阅读设置'),showSettings);stops.push(()=>sub?.stop?.());}
  function dispose(){if(disposed)return;disposed=true;clearTimeout(mvuRefresh);observer.disconnect();closeSettings();for(const stop of stops)stop();for(const body of unlockNotes.keys())removeUnlockNote(body);for(const record of [...owned.values()])release(record);for(const [frame,fn]of frames)frame.removeEventListener('load',fn);frames.clear();for(const child of [...styledDocs.keys()])restoreDoc(child);style.remove();window.removeEventListener('pagehide',dispose);if(host.MikageReading===api)delete host.MikageReading;}
  const api={version:VERSION,showSettings,rescan:schedule,dispose,getSettings:()=>({...settings})};host.MikageReading=api;window.addEventListener('pagehide',dispose,{once:true});schedule();return api;
}
