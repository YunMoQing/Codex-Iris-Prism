export const sheet=`
html[data-iris] {
 color-scheme:var(--ir-scheme)!important;
 --app-color-text-primary-solid:var(--ir-bg)!important;
 --color-background-neutral-solid:var(--ir-ink)!important;
 --color-text-neutral-solid:var(--ir-bg)!important;
 --color-text-primary-solid:var(--ir-bg)!important;
 --color-background-primary-solid:var(--ir-ink)!important;
 --color-background-primary-solid-hover:color-mix(in srgb,var(--ir-ink) 86%,var(--ir-link))!important;
 --color-background-primary-solid-active:var(--ir-link)!important;
 --color-background-composer-primary:var(--ir-link)!important;
 --color-text-composer-primary:var(--ir-bg)!important;
 --color-text-on-accent:var(--ir-bg)!important;
 --color-surface:var(--ir-bg)!important;
 --color-surface-canvas:var(--ir-bg)!important;
 --color-surface-secondary:var(--ir-panel)!important;
 --color-surface-tertiary:var(--ir-sidebar)!important;
 --color-surface-card:var(--ir-panel)!important;
 --color-surface-elevated:var(--ir-panel)!important;
 --color-surface-elevated-secondary:var(--ir-raised)!important;
 --color-text:var(--ir-ink)!important;
 --color-text-emphasis:var(--ir-ink)!important;
 --color-text-prose:var(--ir-ink)!important;
 --color-text-secondary:var(--ir-muted)!important;
 --color-text-tertiary:var(--ir-muted)!important;
 --color-text-inverse:var(--ir-bg)!important;
 --color-text-accent:var(--ir-link)!important;
 --color-text-accent-hover:var(--ir-ink)!important;
 --color-border:var(--ir-line)!important;
 --color-border-subtle:var(--ir-line)!important;
 --color-token-text-link-foreground:var(--ir-link)!important;
 --link-primary-text-color:var(--ir-link)!important;
 --link-primary-text-color-hover:var(--ir-ink)!important;
 --color-token-diff-surface:var(--ir-panel)!important;
 --color-token-bg-primary:var(--ir-bg)!important;
 --color-token-bg-secondary:var(--ir-panel)!important;
 --color-token-bg-tertiary:var(--ir-raised)!important;
 --color-token-text-secondary:var(--ir-muted)!important;
 --color-token-text-tertiary:var(--ir-muted)!important;
 --color-token-dropdown-background:var(--ir-panel)!important;
 --color-token-list-hover-background:var(--ir-wash)!important;
 --color-token-text-code-block-background:var(--ir-panel)!important;
 --app-color-background-elevated-tertiary-opaque:var(--ir-raised)!important;
 --app-color-background-application-menu:var(--ir-panel)!important;
 --app-color-background-button-primary:var(--ir-ink)!important;
 --app-color-text-button-primary:var(--ir-bg)!important;
 --app-color-background-button-secondary:var(--ir-raised)!important;
 --app-color-text-button-secondary:var(--ir-ink)!important;
 --app-color-text-on-accent:var(--ir-bg)!important;
 --app-color-background-surface:var(--ir-bg)!important;
 --app-color-background-surface-under:var(--ir-sidebar)!important;
 --app-color-background-editor-opaque:var(--ir-bg)!important;
 --app-color-background-elevated-primary-opaque:var(--ir-panel)!important;
 --app-color-background-elevated-secondary-opaque:var(--ir-raised)!important;
 --app-color-background-elevated-primary:var(--ir-panel)!important;
 --app-color-background-elevated-secondary:var(--ir-raised)!important;
 --app-color-text-foreground:var(--ir-ink)!important;
 --app-color-text-foreground-secondary:var(--ir-muted)!important;
 --app-color-text-foreground-tertiary:var(--ir-muted)!important;
 --app-color-text-accent:var(--ir-link)!important;
 --app-color-icon-accent:var(--ir-accent)!important;
 --app-color-background-accent:var(--ir-accent)!important;
 --app-color-border-focus:var(--ir-accent)!important;
 --app-color-border:var(--ir-line)!important;
 --color-token-foreground:var(--ir-ink)!important;
 --color-token-text-primary:var(--ir-ink)!important;
 --color-token-main-surface-primary:var(--ir-bg)!important;
 --color-token-side-bar-background:var(--ir-sidebar)!important;
 --color-token-description-foreground:var(--ir-muted)!important;
 --color-token-input-background:var(--ir-panel)!important;
 --app-shell-sidebar-docked-background:var(--ir-sidebar)!important;
 --ir-line:color-mix(in srgb,var(--ir-ink) 11%,transparent);
 --ir-sheen:color-mix(in srgb,var(--ir-accent) var(--ir-glow),transparent);
 --ir-frost:color-mix(in srgb,var(--ir-panel) var(--ir-glass),transparent);
 --ir-spring:cubic-bezier(.18,1.34,.34,1);
 --ir-wash:color-mix(in srgb,var(--ir-accent) 10%,transparent);
 --ir-sub:color-mix(in srgb,var(--ir-ink) 5%,transparent);
 --ir-rim:linear-gradient(108deg,var(--ir-accent) 0%,#9486d26b 18%,#d5c6ff99 38%,#fff8fd 51%,var(--ir-peak) 65%,#9883dd44 86%,var(--ir-accent));
 --ir-orbit:radial-gradient(circle at 70% 19%,#fff 2%,#e7ddff 8%,transparent 20%),conic-gradient(from 215deg at 40% 42%,#8062fa,#493393,#dbb9ff,#916dff,#4233ab,#f1bafb,#8062fa)
}
html[data-iris] :is(button,[role=button],a):is(.bg-primary-solid,.bg-neutral-solid,.bg-composer-primary,.bg-token-foreground,.bg-text,.bg-background-primary-solid,.bg-background-neutral-solid,.bg-foreground,.bg-white,.bg-black),
html[data-iris] :is(.text-primary-solid,.text-neutral-solid,.text-composer-primary){color:var(--ir-bg)!important}
html[data-iris] :is(button,[role=button],a):is(.bg-primary-solid,.bg-neutral-solid,.bg-token-foreground,.bg-text,.bg-background-primary-solid,.bg-background-neutral-solid,.bg-foreground){background-color:var(--ir-ink)!important}
html[data-iris] :is(button,[role=button],a).bg-white{color:#16131e!important}
html[data-iris] :is(button,[role=button],a).bg-black{color:#fffaff!important}
html[data-iris] :is(button,[role=button],a):is(.bg-primary-solid,.bg-neutral-solid,.bg-composer-primary,.bg-token-foreground,.bg-background-primary-solid,.bg-background-neutral-solid) :is(svg,span){color:inherit!important}
html[data-iris] [data-ir-contrast=dark],html[data-iris] [data-ir-contrast=dark] :is(span,svg){color:#16141f!important;-webkit-text-fill-color:#16141f!important}
html[data-iris] [data-ir-contrast=light],html[data-iris] [data-ir-contrast=light] :is(span,svg){color:#fffaff!important;-webkit-text-fill-color:#fffaff!important}
html[data-iris] [data-ir-contrast] svg [fill]:not([fill=none]):not([fill^=url]){fill:currentColor}
html[data-iris] :is(.sidebar-navigation,.app-shell-left-panel,[data-sidebar-navigation-root]){
 --wallpaper-sidebar-text:var(--ir-ink);
 --app-shell-sidebar-docked-background:var(--ir-sidebar)!important;
 --color-text:var(--ir-ink)!important;
 background:var(--ir-sidebar)!important;color:var(--ir-ink);
 scrollbar-color:color-mix(in srgb,var(--ir-ink) 32%,var(--ir-sidebar)) transparent;
}
/* Paint the tint once. Fade to the list's opaque fill before the scroll boundary. */
html[data-iris] :is(.sidebar-navigation,.app-shell-left-panel,[data-sidebar-navigation-root]):not(:is(.sidebar-navigation,.app-shell-left-panel,[data-sidebar-navigation-root]) *){
 background-image:radial-gradient(ellipse 115% 96px at 15% 0%,color-mix(in srgb,var(--ir-accent) 9%,transparent),transparent 98%)!important}
html[data-iris] :is(.sidebar-navigation,.app-shell-left-panel,[data-sidebar-navigation-root]) :is(.sidebar-navigation,[data-sidebar-navigation-root]){
 background:transparent!important}
html[data-iris] :is(.sidebar-navigation,.app-shell-left-panel,[data-sidebar-navigation-root]) :is(.overflow-y-auto,.overflow-auto,[data-radix-scroll-area-viewport]){
 scrollbar-color:inherit!important}

/* Only the outer interactive destination owns the selected surface. */
html[data-iris] :is([data-sidebar-navigation-root],.app-shell-left-panel,.sidebar-navigation) :is([data-sidebar-cycle-item],.sidebar-item,[data-sidebar-project-destination]){
 border-radius:9px;transition:background-color .16s,box-shadow .18s}
html[data-iris] :is([data-sidebar-navigation-root],.app-shell-left-panel,.sidebar-navigation) :is([data-sidebar-cycle-item],.sidebar-item,[data-sidebar-project-destination]):hover{
 background-color:var(--ir-wash)!important}
html[data-iris] :is([data-sidebar-navigation-root],.app-shell-left-panel,.sidebar-navigation) :is([data-sidebar-cycle-item],.sidebar-item,[data-sidebar-project-destination],[data-app-action-sidebar-thread-row]):is([aria-current=page],[aria-selected=true],[aria-pressed=true],[data-app-action-sidebar-thread-active=true],[data-active=true],[data-sidebar-active-conversation=true] *,[data-app-action-sidebar-thread-active=true] *):not(:is(.sidebar-item,[data-sidebar-cycle-item],[data-sidebar-project-destination]) *):not([data-app-action-sidebar-thread-row]:has([data-sidebar-cycle-item],.sidebar-item):not(.sidebar-item,[data-sidebar-cycle-item])){
 background:linear-gradient(110deg,var(--ir-wash) 34%,var(--ir-sheen),var(--ir-wash) 68%) 0% center/270% 100%,var(--ir-panel)!important;
 color:var(--ir-ink)!important;box-shadow:inset 2px 0 var(--ir-link)!important;border-radius:9px!important;animation:ir-nav var(--ir-nav-duration,0s) ease-out forwards;
 transition-property:box-shadow!important}
html[data-iris] :is([data-sidebar-navigation-root],.app-shell-left-panel,.sidebar-navigation) :is(.sidebar-item,[data-sidebar-cycle-item]) :is(.sidebar-item,[data-sidebar-cycle-item],[data-app-action-sidebar-thread-title],[data-app-action-sidebar-thread-active=true]):not(:focus-visible){
 background:transparent!important;box-shadow:none!important;animation:none!important;translate:none}
html[data-iris] [data-sidebar-navigation-root] :is([data-sidebar-project-kind],.sidebar-item-icon:has(svg)){color:var(--ir-link);transition:transform var(--ir-time) var(--ir-spring)}
html[data-iris] [data-sidebar-project-destination]:hover [data-sidebar-project-kind]{transform:rotate(-7deg) scale(1.08)}
html[data-iris] [data-sidebar-navigation-root] [data-sidebar-project-destination]:nth-child(3n+2) [data-sidebar-project-kind]{color:var(--ir-mint)}
html[data-iris] [data-sidebar-navigation-root] [data-sidebar-project-destination]:nth-child(3n+3) [data-sidebar-project-kind]{color:var(--ir-gold)}
html[data-iris] :is([data-sidebar-sticky-heading],[data-app-action-sidebar-section-heading]){font-size:12px;font-weight:600;color:var(--ir-muted);letter-spacing:.04em;background:var(--ir-sidebar)!important}
/* Keep the native spinner, labels, unread counts, and animation timing. */
html[data-iris] :is([data-sidebar-navigation-root],.app-shell-left-panel,[data-sidebar-section-status],[data-app-action-sidebar-thread-row]) [role=status]:has([data-loading-indicator]){
 color:var(--ir-link)!important;opacity:1!important;filter:drop-shadow(0 0 3px var(--ir-sheen))}
html[data-iris] :is([data-sidebar-navigation-root],.app-shell-left-panel,[data-sidebar-section-status],[data-app-action-sidebar-thread-row]) [role=status] [data-loading-indicator]{
 color:inherit!important;scale:1.16;transform-origin:center}
html[data-iris] :is([data-sidebar-navigation-root],.app-shell-left-panel,[data-sidebar-section-status],[data-app-action-sidebar-thread-row]) .bg-unread{
 background-color:var(--ir-mint)!important;scale:1.12;box-shadow:0 0 0 2px color-mix(in srgb,var(--ir-mint) 14%,transparent),0 0 6px color-mix(in srgb,var(--ir-mint) 28%,transparent)}
html[data-iris] :is([data-sidebar-indicator=unread],[data-sidebar-section-status],[data-app-action-sidebar-thread-row]) [class~="bg-text-accent/18"]:has(.sr-only){
 color:var(--ir-mint)!important;background:color-mix(in srgb,var(--ir-mint) 13%,var(--ir-panel))!important}
@keyframes ir-nav{to{background-position:100% center}}
/* Codex sets a separate foreground on Markdown, mentions and code. Scope the
   pair to the bubble so attachments and adjacent assistant messages keep theirs. */
html[data-iris] :is([data-user-message-bubble],.bg-user-message){
 --color-background-user-message:var(--ir-panel)!important;
 --color-text-user-message:var(--ir-ink)!important;
 --user-message-background-luminance:initial!important;
 background:linear-gradient(120deg,var(--ir-wash),transparent),var(--ir-panel)!important;
 color:var(--ir-ink)!important;-webkit-text-fill-color:currentColor;
 box-shadow:inset 0 0 0 1px var(--ir-line),inset 0 1px 0 #ffffff13;border-radius:16px 16px 5px 16px!important}
html[data-iris] :is([data-user-message-bubble],.bg-user-message) :is([data-markdown-text-tone=user-message],.text-user-message){
 --color-text-user-message:var(--ir-ink)!important;
 color:var(--ir-ink)!important;-webkit-text-fill-color:currentColor!important}
html[data-iris] :is([data-user-message-bubble],.bg-user-message) :is(a[href],[role=link]){
 color:var(--ir-link)!important;text-decoration:underline;text-underline-offset:3px}
html[data-iris] :is(.iris-editor,[class*="ComposerSurface-"]:not([class*="AnimateComposerSurface-"]),.composer-surface-chrome:not(:has([class*="ComposerSurface-"]))){
 --composer-layout-surface-fill:var(--ir-frost);--composer-border-radius:12px;
 background:linear-gradient(163deg,var(--ir-sub),transparent 80%),var(--ir-frost)!important;
 border-radius:12px!important;backdrop-filter:blur(20px) saturate(125%)!important;
 box-shadow:0 1px 2px #0003,0 12px 22px -8px #07021366,inset 0 1px 1px #ffffff19!important;
 transition:box-shadow .28s;caret-color:var(--ir-accent);color:var(--ir-ink)}
html[data-iris] :is([data-composer-model-picker] button,button:has([class*="ModelPickerTriggerContent-"]),.iris-editor #theme){
 background:linear-gradient(120deg,var(--ir-sub),transparent),var(--ir-panel)!important;
 border-radius:999px!important;box-shadow:inset 0 0 0 1px var(--ir-line)!important;
 color:var(--ir-ink)!important;gap:6px;padding-inline:10px!important}
html[data-iris] :is([class*="ModelPickerTriggerModelGroup-"],.iris-editor #theme)::before{
 content:"";display:inline-block;width:14px;height:10px;vertical-align:middle;
 background:var(--ir-orbit);border-radius:50%;transform:rotate(-28deg);
 box-shadow:0 0 7px var(--ir-sheen),inset 0 0 0 1px #e4d5ff80;flex:none}
html[data-iris] :is([data-composer-model-picker],[class*="ModelPickerTriggerContent-"]) [data-reasoning-effort]{color:var(--ir-link)!important;font-weight:600}
html[data-iris] [role=menu]:has([data-model-picker-view]),html[data-iris] [data-model-picker-view]{
 background:linear-gradient(165deg,var(--ir-sub),transparent 43%),var(--ir-panel)!important;
 color:var(--ir-ink);border-radius:13px;box-shadow:inset 0 0 0 1px var(--ir-line),0 8px 38px #0002}
html[data-iris] [data-model-picker-view] :is([aria-checked=true],[aria-selected=true],[data-highlighted]:not([data-highlighted=false])){background:var(--ir-wash)!important;border-radius:8px}
html[data-iris] [data-model-picker-view] :is([role=menuitemradio],[role=menuitemcheckbox],[role=option],[role=menuitem]){
 border-radius:8px!important;transition:background-color .16s,box-shadow .16s;color:var(--ir-ink)}
html[data-iris] [data-model-picker-view] [role=menuitemradio]:not([aria-disabled=true])::before{
 content:"";flex:none;width:13px;height:13px;margin-inline:2px 7px;display:inline-block;
 clip-path:polygon(50% 0,64% 34%,100% 50%,64% 64%,50% 100%,35% 65%,0% 50%,35% 35%);
 background:linear-gradient(135deg,var(--ir-link),var(--ir-muted));opacity:.65}
html[data-iris] [data-model-picker-view] [role=menuitemradio]:nth-child(3n+2)::before{background:linear-gradient(120deg,#fbc07d,#d972b1)}
html[data-iris] [data-model-picker-view] [role=menuitemradio]:nth-child(3n)::before{background:linear-gradient(120deg,#82ebff,#857bff)}
html[data-iris] [data-model-picker-view] :is([role=menuitemradio],[role=option]):is([data-model-selected=true],[aria-checked=true],[aria-selected=true]){
 background:linear-gradient(105deg,color-mix(in srgb,var(--ir-accent) 17%,var(--ir-panel)),var(--ir-raised))!important;
 box-shadow:inset 0 0 0 1px var(--ir-line)}
html[data-iris] [data-model-picker-view] [aria-checked=true]::before{opacity:1;background:linear-gradient(145deg,#fff,#77aaff 60%,#8d5ef9)!important}
html[data-iris] [data-model-picker-view] :is([role=menuitemradio],[role=menuitem],[role=option]):hover{background:var(--ir-wash)!important;box-shadow:inset 2px 0 var(--ir-link)}
html[data-iris] [data-model-picker-view] [data-reasoning-effort]{color:var(--ir-link)!important}
html[data-iris] [data-model-picker-power-slider]{border-radius:10px;background:linear-gradient(155deg,var(--ir-wash),transparent);
 box-shadow:0 0 18px var(--ir-sheen),inset 0 0 0 1px color-mix(in srgb,var(--ir-accent) 40%,transparent)}
html[data-iris] [data-model-picker-power-slider] :is([class^="Track-"],[class*=" Track-"]){
 border-radius:99px;background-color:color-mix(in srgb,var(--ir-accent) 18%,var(--ir-panel))!important;
 box-shadow:inset 0 1px 3px #180b4166}
html[data-iris] [data-model-picker-power-slider] :is([class^="Range-"],[class*=" Range-"]){
 border-radius:99px;box-shadow:0 0 13px #8649eb60;
 background:radial-gradient(circle,#fff9 0 1px,transparent 1.5px) 0 0/41px 17px,radial-gradient(circle,#fff8 0 .75px,transparent 1.3px) 8px 3px/31px 23px,linear-gradient(108deg,#482089,#8448ec 50%,#c489ff)!important}
html[data-iris] [data-model-picker-power-slider] :is([class^="Thumb-"],[class*=" Thumb-"]){
 background:linear-gradient(135deg,#fff,#e5d9ff)!important;box-shadow:0 1px 8px #40208094,0 0 13px #dfdbff99!important}
html[data-iris] [data-model-picker-power-slider][data-ir-level=matrix] [class*="Range-"]{
 background:repeating-linear-gradient(90deg,#381e6655 0 1px,transparent 1px 5px),repeating-linear-gradient(#31195855 0 1px,transparent 1px 5px),linear-gradient(101deg,#50356a,#9860cf,#c39eff)!important;
 background-size:5px 5px,5px 5px,100% 100%!important}
html[data-iris] [data-model-picker-power-slider][data-ir-level=crystal] [class*="Range-"]{
 background:linear-gradient(165deg,#fff9 15%,transparent 16% 58%,#fff4 59% 61%,transparent 62%) 0 0/36px 100%,
 linear-gradient(52deg,transparent 40%,#f4f6ff80 41%,transparent 46%) 0 0/49px 100%,linear-gradient(#fff,#baa7ff 26%,#534294 62%,#252453 83%,#a7bfff)!important;
 box-shadow:0 0 10px #aa93ff99,inset 0 0 0 1px #faf6ffcc}
html[data-iris] [data-model-picker-power-slider][data-ir-level=crystal] [class*="Thumb-"]{box-shadow:0 0 0 2px #9d86f8,0 0 18px #c9bbff!important}
html[data-iris] [data-model-picker-power-slider] [data-locked=true]{opacity:.72}
html[data-iris] :is([data-composer-model-picker] button,button:has([class*="ModelPickerTriggerContent-"]),.iris-editor #theme):hover{
 box-shadow:0 0 12px var(--ir-sheen),inset 0 0 0 1px var(--ir-link)!important}

html[data-iris] [data-model-picker-power-slider]{--ir-spark:#d1acff;position:relative;isolation:isolate;transition:box-shadow .2s}
html[data-iris] [data-model-picker-power-slider][data-ir-level=matrix]{--ir-spark:#b6a3ff}
html[data-iris] [data-model-picker-power-slider][data-ir-level=crystal]{--ir-spark:#caf4ff}
html[data-iris] [data-model-picker-power-slider] :is([class^="Track-"],[class*=" Track-"]){isolation:isolate}
html[data-iris] [data-model-picker-power-slider] :is([class^="Range-"],[class*=" Range-"],[class^="Fill-"]){overflow:hidden}
html[data-iris] [data-model-picker-power-slider] [class^="Fill-"]{background:linear-gradient(108deg,#47267d,#9862ed 60%,#d1adff)!important}
html[data-iris] [data-model-picker-power-slider][data-ir-motion] :is([class^="Range-"],[class*=" Range-"],[class^="Fill-"])::after{
 content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;
 background:linear-gradient(114deg,transparent 35%,#fff3 45%,#fff9 50%,transparent 63%) 115% 0 / 270% 100% no-repeat;animation:ir-lens 3.2s ease-in-out infinite}
html[data-iris] [data-model-picker-power-slider][data-ir-motion][data-ir-level=matrix] [class*="Range-"]::after{
 background:radial-gradient(circle,#fff9 1px,transparent 2px) 0 0/5px 5px;
 mask:linear-gradient(105deg,transparent 25%,black 48%,transparent 70%) 100% 0/250% 100%;animation:ir-matrix 1.95s linear infinite}
html[data-iris] [data-model-picker-power-slider][data-ir-motion][data-ir-level=crystal] [class*="Range-"]::after{animation-duration:1.95s;mix-blend-mode:screen}
html[data-iris] [data-model-picker-power-slider][data-ir-motion] [class*="Range-"]{animation:ir-stars 7s linear infinite}
html[data-iris] [data-model-picker-power-slider][data-ir-motion] [class*="Thumb-"]{transition:box-shadow .18s,filter .18s}
html[data-iris] [data-model-picker-power-slider][data-ir-motion]:is(:active,:has([data-dragging=true],[data-pointer-down=true])){box-shadow:0 0 19px var(--ir-sheen),inset 0 0 0 1px var(--ir-spark)}
html[data-iris] [data-model-picker-power-slider][data-ir-motion]:is(:active,:has([data-dragging=true])) [class*="Thumb-"]{filter:drop-shadow(0 0 6px var(--ir-spark))}
@media(prefers-reduced-motion:no-preference){
/* Three independent speeds, all flowing from the thumb toward the left.
   The chip uses just the rim, so even a short model label stays legible. */
html[data-iris] [data-ir-relative]{position:relative}
html[data-iris] [data-ir-chip]:is(:hover,:focus-visible,[data-ir-chip=open],[data-ir-burst]){
 box-shadow:inset 0 0 0 1px var(--ir-link),0 0 12px var(--ir-sheen)!important}
html[data-iris] [data-ir-chip]:is(:hover,:focus-visible,[data-ir-chip=open],[data-ir-burst])::after,
html[data-iris] [data-model-picker-power-slider][data-ir-motion]:not(:has([data-fast-mode=true] [class*="FastTrackParticlePath-"])) :is([class^="Range-"],[class*=" Range-"],[class^="Fill-"])::before{
 content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
 background:
 radial-gradient(ellipse 2.3px 1.45px at 17px var(--ir-y1,29%),#fff 32%,#dff6ff90 64%,transparent 99%) 0 0/109px 100%,
 radial-gradient(ellipse 11px 1px at 24px var(--ir-y1,29%),#deecffa1,transparent) 0 0/109px 100%,
 radial-gradient(ellipse 1.7px 1.4px at 66px var(--ir-y2,73%),#fff 36%,transparent) 0 0/87px 100%,
 radial-gradient(ellipse 2.8px 1.4px at 125px var(--ir-y3,49%),#fff 22%,#e0dbff98 61%,transparent) 0 0/167px 100%,
 radial-gradient(ellipse 15px 1.3px at 135px var(--ir-y3,49%),#e6edffba,transparent) 0 0/167px 100%,
 radial-gradient(ellipse 1.5px 1.3px at 32px var(--ir-y4,86%),#f5eaff 35%,transparent) 0 0/131px 100%;
 animation:ir-streaks var(--ir-flow,1.42s) linear infinite}
html[data-iris] [data-ir-chip]::after{
 --ir-y1:10%;--ir-y2:86%;--ir-y3:93%;--ir-y4:16%;--ir-flow:1.18s;
 box-shadow:inset 0 0 6px var(--ir-sheen);mask:linear-gradient(90deg,transparent,#000 9% 91%,transparent)}
html[data-iris] [data-ir-chip][data-ir-burst]::after,
html[data-iris] [data-model-picker-power-slider]:is(:active,:has([data-fast-mode=true],[data-dragging=true])){--ir-flow:.64s}
html[data-iris] [data-ir-chip][data-ir-burst] [class*="ModelPickerTriggerModelGroup-"]::before{animation:ir-orbit-flare .75s ease-out}
@keyframes ir-streaks{to{background-position:-109px 0,-109px 0,-87px 0,-167px 0,-167px 0,-131px 0}}
@keyframes ir-orbit-flare{25%{scale:1.18;box-shadow:0 0 9px #d3c5ffcc,inset 0 0 3px 2px #f8ecff}100%{scale:1}}
}
@keyframes ir-stars{to{background-position:41px 0,-23px 3px,0 0}}
@keyframes ir-lens{0%{background-position:-20% 0}65%,100%{background-position:120% 0}}
@keyframes ir-matrix{from{mask-position:-10% 0}to{mask-position:110% 0}}

/* Keep native caption hit testing on the two Windows title rows. The top
   menu lives outside the shell header. Tabs and actions keep their own input. */
html[data-iris][data-codex-window-type=electron] :is(
 .h-toolbar-sm[class~="[-webkit-app-region:drag]"],.h-toolbar-sm:has(>[role=menubar]),
 [class~="h-(--app-shell-application-menu-height)"][class~="[-webkit-app-region:drag]"],
 header[data-app-shell-titlebar=true][data-app-shell-application-menu-bar=true]:not([data-app-shell-tab-row=true])
){-webkit-app-region:drag!important}
html[data-iris][data-codex-window-type=electron] :is(
 .h-toolbar-sm[class~="[-webkit-app-region:drag]"],.h-toolbar-sm:has(>[role=menubar]),
 [class~="h-(--app-shell-application-menu-height)"][class~="[-webkit-app-region:drag]"],
 header[data-app-shell-titlebar=true][data-app-shell-application-menu-bar=true]
) :is(button,a,input,select,textarea,[contenteditable=true],[role=menubar],[role=menu],[role=menuitem],[role=button],[role=tab],[role=tablist],[role=slider],[role=separator],[draggable=true],[aria-haspopup],[data-app-shell-tab-strip-controller],.no-drag){
 -webkit-app-region:no-drag!important}
/* The menu flag on the conversation header describes the row ABOVE it.
   Only the actual Windows menu needs contrast with native caption glyphs. */
@media(prefers-color-scheme:dark){
 html[data-iris="1"]{--ir-menu-bg:#716863;--ir-menu-ink:#fffefa}
 html[data-iris="3"]{--ir-menu-bg:#5d687e;--ir-menu-ink:#fff}
}
@media(prefers-color-scheme:light){
 html[data-iris="0"]{--ir-menu-bg:#afadc0;--ir-menu-ink:#16141f}
 html[data-iris="2"]{--ir-menu-bg:#bbb2a6;--ir-menu-ink:#201914}
}
html[data-iris][data-codex-window-type=electron] :is(
 .h-toolbar-sm[class~="[-webkit-app-region:drag]"],.h-toolbar-sm:has(>[role=menubar]),
 [class~="h-(--app-shell-application-menu-height)"][class~="[-webkit-app-region:drag]"]
){
 --app-color-background-application-menu:var(--ir-menu-bg,var(--ir-sidebar))!important;
 --app-color-foreground-application-menu:var(--ir-menu-ink,var(--ir-ink))!important;
 --color-text:var(--ir-menu-ink,var(--ir-ink))!important;
 --color-text-secondary:var(--color-text)!important;
 background:var(--ir-menu-bg,var(--ir-sidebar))!important;color:var(--color-text)!important}
html[data-iris][data-codex-window-type=electron] :is(.h-toolbar-sm,[class~="h-(--app-shell-application-menu-height)"]):has([role=menubar]) :is(button,[role=menuitem]):not([role=menu] *,[role=dialog] *){
 color:var(--ir-menu-ink,var(--ir-ink))!important}
html[data-iris][data-codex-window-type=electron] header[data-app-shell-application-menu-bar=true]{
 --app-color-background-application-menu:var(--ir-bg)!important;
 --app-color-foreground-application-menu:var(--ir-ink)!important;
 --color-text:var(--ir-ink)!important;
 background:var(--ir-bg)!important;color:var(--ir-ink)!important}
html[data-iris][data-codex-window-type=electron] header[data-app-shell-application-menu-bar=true] :is(button,[role=menuitem]):not([role=menu] *,[role=dialog] *){
 color:var(--ir-ink)!important}
html[data-iris] [data-ir-tip-shift]{translate:0 var(--ir-tip-shift)!important}
html[data-iris] [data-composer-input]{caret-color:var(--ir-accent)}
html[data-iris] [data-composer-input] :is(p,div){caret-color:inherit}
html[data-iris] :is([data-composer-trailing-controls],.iris-editor) button:not(:disabled){transition:scale var(--ir-time) var(--ir-spring)}
html[data-iris] :is([data-composer-trailing-controls],.iris-editor) button:not(:disabled):active{scale:.94}
html[data-iris] :is(.markdown-body,.prose) pre{border:1px solid var(--ir-line);border-radius:12px}
html[data-iris] :is(.markdown,.markdown-body,.prose,.vscode-markdown,.message-markdown) :is(a,[role=link],.text-accent),html[data-iris] :is(.text-link-primary,.text-token-text-link-foreground,a.text-accent){
 color:var(--ir-link)!important;text-underline-offset:3px}
html[data-iris] :is(.markdown,.markdown-body,.prose,.vscode-markdown) a:hover{color:var(--ir-ink)!important;text-decoration:underline}
html[data-iris] .mb-2:has([class~="group/turn-diff-header"]),
html[data-iris] div:has(>[class~="group/turn-diff-header"]){
 background:var(--ir-panel)!important;color:var(--ir-ink)!important;
 --color-surface-card:var(--ir-panel);--color-surface:var(--ir-panel);--color-surface-secondary:var(--ir-raised);
 --color-surface-tertiary:var(--ir-bg);--color-background-secondary-ghost-hover:var(--ir-wash);
 border-color:var(--ir-line)!important}
html[data-iris] .mb-2:has([class~="group/turn-diff-header"]){box-shadow:inset 0 0 0 1px var(--ir-line);border-radius:11px}
html[data-iris] [class~="group/turn-diff-header"]{background:linear-gradient(115deg,var(--ir-wash),transparent),var(--ir-panel)!important;border-radius:10px 10px 0 0}
html[data-iris] [class~="group/turn-diff-file-row"]{background:var(--ir-bg)!important;color:var(--ir-ink)!important;border-top:1px solid var(--ir-line)}
html[data-iris] [class~="group/turn-diff-file-row"]:hover{background:var(--ir-raised)!important}
html[data-iris] .mb-2:has([class~="group/turn-diff-header"]) :is(.text-default,.text-codex-description){color:var(--ir-ink)!important}
html[data-iris] .mb-2:has([class~="group/turn-diff-header"]) button:disabled{color:var(--ir-muted)!important;opacity:.78}
html[data-iris] :is([data-composer-trailing-controls],.iris-editor) :is(button.bg-composer-primary,button.bg-text,button[aria-label*="发送"],button[aria-label^="Send"]):not(:disabled){
 background:var(--ir-link)!important;color:var(--ir-bg)!important}
html[data-iris] :is([data-composer-trailing-controls],.iris-editor) :is(button.bg-composer-primary,button[aria-label*="发送"],button[aria-label^="Send"]):disabled{background:var(--ir-raised)!important;color:var(--ir-muted)!important}

html[data-iris] :is([data-composer-placement=home],.home-composer-anchor,[data-composer-utility-rail],[data-responsive-home-utility-bar]){
 --color-background-composer-action-bar:transparent!important;--app-color-background-composer-action-bar:transparent!important}
html[data-iris] :is([data-composer-utility-rail],.bg-background-composer-action-bar,[data-responsive-home-utility-bar],[data-composer-rail]:has([data-composer-utility-rail]):not(:has([data-composer-rail-item]:not([data-composer-utility-rail])))){
 background:transparent!important;border-color:transparent!important;box-shadow:none!important;color:var(--ir-ink)!important;backdrop-filter:none!important}
html[data-iris] :is([data-composer-utility-rail],[data-composer-rail]:has([data-composer-utility-rail]):not(:has([data-composer-rail-item]:not([data-composer-utility-rail]))))::after{display:none!important}
html[data-iris] [data-composer-utility-rail] {padding-inline:2px!important}
html[data-iris] :is([data-composer-utility-rail],[data-composer-utility-bar-scroll-area],[data-responsive-home-utility-bar]) :is(button,[role=button]):not([role=menu] *,[role=dialog] *){
 background:linear-gradient(155deg,var(--ir-sub),transparent),var(--ir-panel)!important;box-shadow:inset 0 0 0 1px var(--ir-line),0 2px 8px #08071020!important;
 border-color:transparent!important;border-radius:30px!important;padding-inline:11px!important;color:var(--ir-ink)!important;min-height:27px;font-size:12px}
html[data-iris] :is([data-composer-utility-rail],[data-composer-utility-bar-scroll-area],[data-responsive-home-utility-bar]) :is(button,[role=button]) :is(span,svg){color:inherit!important;-webkit-text-fill-color:currentColor!important}
html[data-iris] :is([data-composer-utility-rail],[data-composer-utility-bar-scroll-area],[data-responsive-home-utility-bar]) :is(button,[role=button]):is(:hover,[aria-expanded=true]){
 box-shadow:inset 0 0 0 1px var(--ir-link),0 0 12px var(--ir-sheen)!important;color:var(--ir-link)!important}
html[data-iris] [data-ir-hello]{translate:var(--ir-dx,0) var(--ir-dy,0);color:var(--ir-ink)}
html[data-iris] [data-ir-hello=title] :is(.heading-xl,h1){font-size:clamp(17px,1.45vw,21px)!important;line-height:1.45!important;letter-spacing:.005em;font-weight:600}
html[data-iris] [data-ir-hello=logo]{scale:.45;color:var(--ir-link)!important;opacity:.96!important}
html[data-iris] :is([role=menu],[role=listbox],[data-radix-popper-content-wrapper],[data-composer-overlay-floating-ui]){--color-background-menu:var(--ir-panel)}
html[data-iris] .home-composer-anchor{isolation:isolate}
html[data-iris] .home-composer-anchor::before{content:"";position:absolute;inset:0;pointer-events:none;z-index:-1;background:radial-gradient(ellipse at 50% 58%,var(--ir-sheen),transparent 65%)}
@media (prefers-reduced-motion:reduce){html[data-iris] :is(.sidebar-item,[data-sidebar-nav-list] a):hover{translate:none}}
`
export const local=`
:host{font:13px/1.5 "Segoe UI Variable","Microsoft YaHei UI",system-ui,sans-serif;color:var(--ir-ink);letter-spacing:0;text-align:left;
 display:contents!important;pointer-events:none!important;-webkit-app-region:initial!important}
/* Electron drag regions are independent of DOM mouse hit testing. Only small
   interactive controls may exclude space from the native drag map. */
#decor,#walkway,#caption,#sky,#aura,#dawn,.floating,.wave{-webkit-app-region:initial!important}
.pal,.meter,.gem,.box,#insight{-webkit-app-region:no-drag}
*{box-sizing:border-box}
button,input,select{font:inherit;color:inherit;accent-color:var(--ir-accent)}
button,select{cursor:pointer;border:0;background:none;padding:0}
button{transition:transform var(--ir-time) var(--ir-spring)}
button:hover{background-color:var(--ir-sub)}
button:active{transform:scale(.96)}
button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--ir-accent);outline-offset:2px}
[hidden]{display:none!important}
.floating{position:fixed;pointer-events:none;z-index:55;left:0;top:0;line-height:1;font-size:12px}

/* Geometry only. The host paints both the caption and its hover states. */
#caption{position:fixed;top:0;right:0;pointer-events:none;opacity:0}
#walkway{position:fixed;inset:0;pointer-events:none;z-index:54}
#decor{position:fixed;inset:0;pointer-events:none;z-index:55}
#insight{position:fixed;pointer-events:auto;z-index:7;box-sizing:border-box;user-select:none;
 padding:15px;border-radius:14px;border:1px solid color-mix(in srgb,var(--ir-link) 17%,var(--ir-line));
 background:linear-gradient(165deg,var(--ir-sub),transparent 48%),color-mix(in srgb,var(--ir-panel) 89%,var(--ir-bg));
 box-shadow:inset 0 1px #ffffff12,0 16px 34px #08071625;font-size:12px;color:var(--ir-ink);font-variant-numeric:tabular-nums}
.insHead,.insNote,.insSwitch,.insTitle,.legend{display:flex;align-items:center}
.insHead,.insNote{justify-content:space-between;gap:6px}
.insTitle{gap:8px;font-size:13px;font-weight:620}
.insTitle svg{color:var(--ir-link);width:17px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round}
.insSwitch{gap:2px;border-radius:18px;padding:2px;background:var(--ir-bg);border:1px solid var(--ir-line)}
.insSwitch button{border-radius:16px;font-size:11.5px;color:var(--ir-muted);padding:3px 11px;line-height:16px}
.insSwitch [aria-pressed=true]{background:var(--ir-raised);box-shadow:inset 0 0 0 1px var(--ir-line);color:var(--ir-ink);font-weight:600}
.insHead #fold{width:24px;height:24px;border-radius:9px;color:var(--ir-muted);margin-left:3px}
#insBody{margin-top:12px}
#figures{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
#figures div{border-radius:7px;padding:8px 10px;background:var(--ir-sub);box-shadow:inset 0 0 0 1px var(--ir-line)}
#figures small,.insNote,.legend{font-size:11.5px;color:var(--ir-muted)}
#figures b{display:block;font-size:16px;font-weight:650;line-height:1.55;letter-spacing:.01em}
#figures div:nth-child(2) b{color:var(--ir-link)}
#grid{display:grid;grid-auto-flow:column;grid-template-rows:repeat(7,1fr);grid-auto-columns:minmax(0,1fr);gap:3px;height:116px;margin:13px 0 10px}
#grid i,.legend i{border-radius:2px;background:color-mix(in srgb,var(--ir-link) var(--q,0%),var(--ir-sub))}
#grid i:hover{outline:1px solid var(--ir-link);outline-offset:1px}
#grid i[data-dim]{opacity:.25}
.insNote{min-height:18px}.legend{gap:3px;white-space:nowrap}.legend i{width:9px;height:9px}
#dayInfo{font-size:11.5px;line-height:18px;color:var(--ir-muted)}
#insight.compact #grid,#insight.compact .legend{display:none}
#insight.compact .insNote{margin-top:8px}
#insight.compact #figures div{padding:5px 8px}
#insight.tight #figures{grid-template-columns:repeat(3,minmax(0,1fr))}
#insight.tight #figures div:nth-child(n+4),#insight.tight .insNote{display:none}
#insight.tight .insSwitch button{padding:3px 7px}
#insight.tight{padding:10px}
#insight[data-folded] #insBody,#insight[data-folded] .insSwitch{display:none}
#insight[data-folded]{padding:8px 12px}
#insight[data-folded] .insHead{cursor:pointer}
#insight button:focus-visible{outline:2px solid var(--ir-link)}
#dawn[data-home=true]{mask:linear-gradient(to top,black 4%,#000b 40%,transparent 96%)}
#dawn[data-home=true] i{background:radial-gradient(ellipse 35% 64% at 53% 100%,#e7a2dbab,transparent),radial-gradient(ellipse 52% 80% at 32% 114%,#7356e5da,transparent),radial-gradient(ellipse 72% 90% at 73% 106%,#9982d9db,transparent)}

#sky{position:fixed;z-index:2;pointer-events:none;bottom:0;mix-blend-mode:normal;opacity:.77}
#aura{z-index:20;isolation:isolate;border-radius:12px;opacity:1}
#dawn{pointer-events:none;position:fixed;z-index:18;right:0;bottom:0;overflow:hidden;opacity:var(--ir-haze);
 mask:linear-gradient(to top,black 9%,#000b 43%,transparent 98%);clip-path:var(--cutout,none)}
#dawn i{position:absolute;inset:0 -9%;background:
 radial-gradient(ellipse 35% 83% at 38% 104%,#ebbcaf85,transparent),
 radial-gradient(ellipse 39% 104% at 71% 115%,#b48def9e,transparent),
 radial-gradient(ellipse 80% 102% at 49% 106%,#9371bdb0,transparent),
 linear-gradient(transparent 14%,#795cac46);
 translate:var(--drift,0) 0;transition:translate 1s ease-out}
#dawn[data-animate=true] i{animation:ir-tide 14s ease-in-out infinite alternate}
@keyframes ir-tide{from{transform:translate(-4%,3%) scale(1.08);opacity:.76}to{transform:translate(4%,-2%) scale(1.08);opacity:1}}
#aura::before{content:"";position:absolute;inset:0;border-radius:inherit;opacity:var(--ir-haze);
 box-shadow:0 4px 18px 3px #0c06186b,0 0 60px 2px #9066dc4d}
#aura::after,#aura .bloom,#aura .shine{content:"";position:absolute;inset:-1px;border-radius:13px;padding:1px;
 mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask-composite:exclude}
#aura::after{background:linear-gradient(117deg,#718caa88,#b1a4d595,#8259e0bb,#4f587792,#8291ae72)}
#aura .bloom{z-index:1;background:radial-gradient(ellipse 210px 164px at var(--px,50%) var(--py,50%),#fff 0%,#e5cfffee 35%,#9b78ff9e 63%,transparent 100%);opacity:var(--shine,0);transition:opacity .28s}
#aura .shine{inset:auto;left:var(--cx);top:var(--cy);width:var(--cw);height:var(--ch);border-radius:100px;opacity:0;
 background:radial-gradient(ellipse 95px 33px at calc(var(--px) - var(--cx)) calc(var(--py) - var(--cy)),#fff,#c394ff77,transparent);transition:opacity .15s}
#aura.on-chip .shine{opacity:1}
#aura .dust{position:absolute;width:200px;height:80px;right:-30px;bottom:100%;opacity:var(--ir-haze);
 background:radial-gradient(circle,#b09aff 0 .8px,transparent 1.1px) 0 0/6px 6px;
 mask-image:radial-gradient(ellipse at 48% 100%,#0008,transparent 70%);transform:skewX(-16deg)}
#aura.home::before{box-shadow:0 8px 23px #0807127d,0 18px 118px 27px #9675da5e}
#bar{z-index:58}
#bar.inline .meter{cursor:pointer}
#bar.inline .meter{background:color-mix(in srgb,var(--ir-bg) 44%,transparent);backdrop-filter:none;box-shadow:inset 0 1px 0 #ffffff08}
#bar.inline .meter:hover{background:var(--ir-wash);box-shadow:inset 0 0 0 1px var(--ir-line)}
#bar .meter{gap:6px;font-size:11.5px;line-height:1.2;padding:0 10px;border:1px solid color-mix(in srgb,var(--ir-link) 19%,transparent);border-radius:10px;
 background:linear-gradient(115deg,var(--ir-wash),transparent 68%),var(--ir-panel);box-shadow:inset 0 1px #ffffff0d,0 3px 12px #16073326}
#more,#more .unit{display:inline-flex;align-items:center}
#more .unit{gap:4px;position:relative;color:var(--ir-muted);height:15px;margin-right:8px;padding-right:9px;border-right:1px solid var(--ir-line)}
#more .unit:last-child{margin-right:0}
#more .unit svg{display:block;width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#more .rate svg,#rates>div:first-child strong{color:var(--ir-gold)}
#more .cache svg,#rates>div:last-child strong{color:var(--ir-mint)}
#more .unit b,#bar #ct{font-weight:650;letter-spacing:.01em;font-size:12px}
#more em,#rates em{font-size:10px;color:var(--ir-muted);font-style:normal;font-weight:400;margin-right:3px}
#bar #ct{color:var(--ir-link)}
#scopeNote{font-size:10px;border-radius:4px;padding:2px 4px;color:var(--ir-muted);background:var(--ir-sub)}
#rates{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0 8px}
#rates>div{background:var(--ir-sub);padding:7px 9px 8px;border-radius:8px}
#rates small,#rates strong{display:block}
#rates strong{font-size:15px;margin-top:2px;font-weight:650;line-height:1.3;white-space:nowrap}
#rates em{margin:0}
.readout #source{display:block;line-height:1.6}
#quotaLine .miniQuota{display:grid;grid-template-columns:70px auto 36px;gap:8px;align-items:center;font-size:11px;color:var(--ir-muted)}
#quotaLine .miniQuota b{text-align:right;color:var(--ir-ink)}
#quotaLine .track{height:4px;margin:8px 0}
#bar .readout{width:min(348px,calc(100vw - 24px));gap:15px;padding:16px;background:radial-gradient(ellipse at 0 0,var(--ir-wash),transparent 60%),var(--ir-panel)}
#bar .readout .rs>strong{font-size:14px}
#bar .readout .track i{background:linear-gradient(90deg,#734de3,#ba91ff,#dcbdff)}
#usageText{margin-top:6px;font-weight:600}
#bar .vial{height:124px;width:36px}
#bar .readout .tube{position:relative;padding-right:14px}
#bar .readout .tube:before{content:"CTX";position:absolute;bottom:100%;left:0;width:40px;text-align:center;font-weight:bold;font-size:10px;color:var(--ir-link);letter-spacing:.12em}
#bar .vial span{box-shadow:inset 0 -12px 16px #10094438,0 0 12px #9857e865}
@media(max-width:380px){#bar .readout{padding:12px;gap:9px}#bar .readout .tube{padding-right:9px}#rates strong{font-size:12px}}

.meter,.pet,.gem,.box{pointer-events:auto}
.meter,.gem,.box,.bubble{border:1px solid var(--ir-line);background:color-mix(in srgb,var(--ir-panel) 94%,transparent);backdrop-filter:blur(20px);box-shadow:inset 0 1px 0 #ffffff12,0 6px 20px #0001}
.meter{display:flex;align-items:center;gap:10px;height:30px;padding:0 11px;border-radius:15px;font-variant-numeric:tabular-nums;white-space:nowrap;font-size:11.5px;color:var(--ir-muted)}
.meter:hover,.gem:hover{background:var(--ir-raised);border-color:var(--ir-accent)}
.meter b{color:var(--ir-ink);font-weight:600}.meter i{height:12px;border-left:1px solid var(--ir-line)}
.meter,.gem{height:26px;border-radius:15px;display:flex;align-items:center;justify-content:center;gap:7px}
.meter #more:empty{display:none}
.gem{width:32px}
.jewel{display:inline-block;background:var(--ir-orbit);width:14px;height:11px;transform:rotate(-28deg);
 border-radius:50%;box-shadow:0 0 9px #8b5cf688,inset 0 0 0 1px #e4d5ff99}
.dial{width:13px;height:13px;background:conic-gradient(var(--ir-link) var(--fill),var(--ir-line) 0);mask:radial-gradient(circle,transparent 4px,#000 4.7px);border-radius:50%}
.readout{pointer-events:none;display:flex;gap:16px;align-items:center;position:absolute;width:min(292px,calc(100vw - 36px));padding:15px 17px;
 border:1px solid var(--ir-line);border-radius:14px;background:linear-gradient(148deg,var(--ir-sub),transparent),var(--ir-panel);
 box-shadow:inset 0 1px #ffffff0d,0 10px 40px #08041944;line-height:1.55;font-variant-numeric:tabular-nums}
.rs{flex:1;min-width:0}.rs strong{font-size:13px}.rs #modelText{color:var(--ir-link);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rs small{color:var(--ir-muted);font-size:11px}.rs .track{margin:9px 0}
.tube{padding:2px 17px 2px 3px;border-right:1px solid var(--ir-line)}
.vial{display:flex;position:relative;align-items:end;overflow:hidden;width:30px;height:92px;border:1px solid #7790c1;
 border-radius:12px 12px 13px 13px;padding:3px;background:linear-gradient(90deg,#768ad124,transparent 36%,#6079bf08 76%,#8094cc35);
 box-shadow:inset 0 1px 3px #b6deff58,inset 0 -3px 6px #5059ea40}
.vial::after{content:"";position:absolute;inset:0;
 background:linear-gradient(90deg,transparent 10%,#e7eeff88 14%,transparent 18%,transparent 80%,#b6c6ff48 84%,transparent 86%),repeating-linear-gradient(0deg,#8195bbae 0 1px,transparent 1px 14px) right center/4px 100% no-repeat}
.vial span{display:block;position:relative;width:100%;border-radius:2px 2px 9px 9px;
 background:radial-gradient(ellipse 100% 80% at 38% 0%,#e4d1ff73,transparent),linear-gradient(#ac82ff,#633acb 51%,#2d296e)}
.vial span::after{content:"";position:absolute;top:-2px;left:0;width:100%;height:5px;border-radius:50%;
 background:linear-gradient(170deg,#fbf6ff,#b99ffc 62%,#8e86fa);box-shadow:inset 0 1px #fff,0 1px 7px #e3cfff88}
.foam{position:absolute;inset:0;overflow:hidden;border-radius:inherit}
.foam i{position:absolute;top:0;height:100%;width:var(--size);left:var(--x);transform:translateY(var(--start))}
.foam i::before{content:"";display:block;width:100%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 30% 25%,white 14%,#d3e8ff32 55%,#eee6ffb0 80%);box-shadow:0 0 3px #c6edffad}
@media(prefers-reduced-motion:no-preference){
.readout[data-ir-animate]:not([hidden]){animation:ir-reveal .18s ease-out}
.readout[data-ir-animate] .vial span{transform-origin:bottom;animation:ir-charge .7s cubic-bezier(.18,.75,.3,1) both;transition:height .55s ease}
.readout[data-ir-animate] .vial span::after{animation:ir-surface 2.3s ease-in-out infinite alternate}
.readout[data-ir-animate] .foam i{animation:ir-fizz var(--period) var(--delay) linear infinite}
.readout[data-ir-animate] .rs .track i{position:relative;transform-origin:left;animation:ir-fill .62s .04s cubic-bezier(.18,.75,.3,1) both;transition:width .5s ease}
.readout[data-ir-animate] .miniQuota:nth-child(1) .track i{animation-delay:.13s}
.readout[data-ir-animate] .miniQuota:nth-child(2) .track i{animation-delay:.2s}
.readout[data-ir-animate] .rs .track i::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 38%,#fff9 50%,transparent 62%) 120% 0 / 240% 100% no-repeat;animation:ir-glint 4.8s .58s ease-in-out infinite}
.readout[data-ir-animate] #rates>div{animation:ir-reveal .26s .1s ease-out backwards}
.readout[data-ir-animate] #rates>div+div{animation-delay:.17s}
@keyframes ir-reveal{from{opacity:0;translate:0 4px}}
@keyframes ir-fill{from{transform:scaleX(0)}}
@keyframes ir-charge{from{transform:scaleY(0)}}
@keyframes ir-surface{0%{transform:rotate(-4deg) translateY(.6px)}48%{transform:rotate(1deg) translateY(-.8px)}100%{transform:rotate(4deg) translateY(.2px)}}
@keyframes ir-fizz{
 0%{transform:translate(0,100%);opacity:0}13%{opacity:.69}36%{transform:translate(1.4px,63%);opacity:.96}
 65%{transform:translate(-1px,32%)}88%{opacity:.8}100%{transform:translate(1px,-3%);opacity:0}}
@keyframes ir-glint{0%{background-position:120% 0}32%,100%{background-position:-20% 0}}
}
.pal{display:block;position:relative;background:none!important;pointer-events:auto;touch-action:none;cursor:grab;
 user-select:none;-webkit-user-select:none;transition:filter .18s;filter:drop-shadow(0 2px 2px #28124c54)}
.pal canvas{width:100%;height:100%;display:block;image-rendering:pixelated;pointer-events:none}
.pal:active{transform:none;cursor:grabbing}
.pal:hover{filter:drop-shadow(0 0 5px var(--ir-sheen))}
.note{position:absolute;top:-10px;left:72%;color:var(--ir-link);font-size:14px;font-weight:bold;text-shadow:0 1px 6px var(--ir-panel);pointer-events:none}
@media(prefers-reduced-motion:no-preference){
 .pal:is([data-pose=hum],[data-pose=joy],[data-pose=nap],[data-pose=sneeze])+.note{animation:ir-note 1.1s steps(6) both}
 @keyframes ir-note{from{translate:-5px 6px;opacity:0}30%{opacity:1}85%{opacity:1}to{translate:4px -7px;opacity:0}}
}
.note:empty{display:none}
.pal[data-pose=love]+.note{color:#ff91be;top:-9px;width:2px;height:2px;font-size:0;box-shadow:2px 0,4px 0,8px 0,10px 0,0 2px,2px 2px,4px 2px,6px 2px,8px 2px,10px 2px,12px 2px,0 4px,2px 4px,4px 4px,6px 4px,8px 4px,10px 4px,12px 4px,2px 6px,4px 6px,6px 6px,8px 6px,10px 6px,4px 8px,6px 8px,8px 8px,6px 10px;filter:drop-shadow(0 1px 3px #f06598aa);animation:ir-note 1.3s steps(6) both}
.pal[data-pose=type] canvas{filter:drop-shadow(0 3px 2px #9b7bfa52)}
.pal[data-pose=ember] canvas{filter:drop-shadow(0 1px 3px #f59a5e45)}
.bubble{position:absolute;right:90%;top:-3px;font-size:12px;padding:7px 11px;border-radius:13px 13px 2px 13px;white-space:nowrap;line-height:1.4}
.box{padding:16px;border-radius:19px;position:fixed;z-index:100020;width:min(336px,calc(100vw - 24px));max-height:calc(100vh - 40px);overflow:auto;scrollbar-width:thin;box-shadow:0 12px 60px #0003,0 0 0 1px var(--ir-line)}
.head,.line,.metrics{display:flex;align-items:center;justify-content:space-between;gap:10px}
.head{font-size:16px;font-weight:650}.head span{color:var(--ir-accent);margin-right:6px}
.head button{border-radius:8px;width:26px;font-size:19px;color:var(--ir-muted)}
.small{color:var(--ir-muted);font-size:11.5px;margin:4px 0 8px}
.line{padding:7px 0;min-height:35px}
.choices{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:10px 0}
.choices button{background:var(--ir-sub);border:1px solid var(--ir-line);border-radius:11px;font-size:12px;display:flex;align-items:center;gap:8px;padding:8px}
.choices button[aria-pressed=true]{border-color:var(--ir-accent);background:var(--ir-wash)}
.dot{width:16px;height:16px;border-radius:50%;display:inline-block;border:1px solid #80808066;box-shadow:inset -5px -4px 0 #a58af886}
.line select,.soft{border-radius:7px;background:var(--ir-sub);border:1px solid var(--ir-line);padding:4px 8px;font-size:12px}
#transfer{margin-top:8px;border-top:1px solid var(--ir-line);padding-top:12px}
#transfer summary{cursor:pointer;color:var(--ir-link);font-weight:600}
#transfer textarea{width:100%;height:66px;resize:vertical;border:1px solid var(--ir-line);border-radius:9px;padding:7px;background:var(--ir-bg);color:var(--ir-ink);font:12px/1.45 Consolas,monospace}
#transfer textarea:focus{outline:2px solid var(--ir-link)}
#transfer .soft:disabled{color:var(--ir-muted);cursor:default}
#transfer .small{white-space:normal}
option{background:var(--ir-panel);color:var(--ir-ink)}
input[type=range]{width:122px;margin:0}output{width:38px;text-align:right;display:inline-block;margin-left:6px;color:var(--ir-muted);font-size:12px}
input[type=checkbox]{cursor:pointer;appearance:none;border-radius:14px;background:var(--ir-line);position:relative;width:33px;height:19px;margin:0}
input[type=checkbox]:checked{background:var(--ir-accent)}
input[type=checkbox]::after{content:"";position:absolute;width:13px;height:13px;left:3px;top:3px;background:var(--ir-ink);border-radius:50%;transition:transform var(--ir-time) var(--ir-spring)}
input[type=checkbox]:checked::after{background:var(--ir-bg);transform:translateX(14px)}
.sep{border-top:1px solid var(--ir-line);margin:8px 0}
.stats{padding:12px;border-radius:12px;background:var(--ir-sub);margin-top:10px}
.metrics{font-size:12px;line-height:1.85;font-variant-numeric:tabular-nums}.metrics b{font-weight:550}
.track{height:4px;overflow:hidden;background:var(--ir-line);border-radius:5px;margin:6px 0}
.track i{display:block;height:100%;background:var(--ir-accent)}
.wave{position:fixed;pointer-events:none;width:22px;height:22px;margin:-11px;border-radius:50%;box-shadow:0 0 0 1px var(--ir-accent),inset 0 0 6px var(--ir-sheen);z-index:52}
`

