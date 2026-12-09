/* Untitled UI — Mobile patterns (custom). Hand-maintained; NOT part of Untitled UI React and NOT built from the starter kit.
   Keep this file on re-sync. Classic script: reads window.React (and window.UntitledUI.Icons when present), assigns window.UntitledMobile.
   Styles use only Untitled UI tokens (CSS custom properties from tokens.css), with hex fallbacks for pages that don't load tokens.css. */
(function () {
  var React = window.React;
  if (!React) return;
  var h = React.createElement;

  function icons() { return (window.UntitledUI && window.UntitledUI.Icons) || {}; }
  function icon(C, size, extra) {
    if (!C) return null;
    return h(C, Object.assign({ width: size, height: size, 'aria-hidden': true, style: { width: size, height: size, flexShrink: 0 } }, extra || {}));
  }
  var T = {
    bg: 'var(--color-bg-primary, #ffffff)',
    bgHover: 'var(--color-bg-primary_hover, #fafafa)',
    overlay: 'rgba(10,13,18,.55)',
    text: 'var(--color-text-primary, #181d27)',
    text2: 'var(--color-text-secondary, #414651)',
    text3: 'var(--color-text-tertiary, #535862)',
    fg4: 'var(--color-fg-quaternary, #a4a7ae)',
    border2: 'var(--color-border-secondary, #e9eaeb)',
    border1: 'var(--color-border-primary, #d5d7da)',
    brand: 'var(--color-bg-brand-solid, #7f56d9)',
    success: 'var(--color-fg-success-secondary, #17b26a)',
    warning: 'var(--color-fg-warning-secondary, #f79009)',
    error: 'var(--color-fg-error-secondary, #f04438)',
    shadowLg: 'var(--shadow-lg, 0 12px 16px -4px rgba(10,13,18,.08), 0 4px 6px -2px rgba(10,13,18,.03))',
    shadowXl: 'var(--shadow-xl, 0 20px 24px -4px rgba(10,13,18,.08), 0 8px 8px -4px rgba(10,13,18,.03))',
    radius2xl: 'var(--radius-2xl, 16px)',
    radiusSm: 'var(--radius-sm, 4px)',
    font: "var(--font-body, Inter, -apple-system, 'Segoe UI', sans-serif)",
    bg2: 'var(--color-bg-secondary, #fafafa)',
    bgSolid: 'var(--color-bg-primary-solid, #0a0d12)',
    bgBrandSoft: 'var(--color-bg-brand-primary, #f9f5ff)',
    brandText: 'var(--color-text-brand-secondary, #6941c6)',
    brandBorder: 'var(--color-border-brand, #d6bbfb)',
    brand600: 'var(--color-brand-600, #7f56d9)',
    fg2: 'var(--color-fg-secondary, #414651)',
    successFg: 'var(--color-fg-success-primary, #079455)',
    successSolid: 'var(--color-bg-success-solid, #079455)',
    text4: 'var(--color-text-quaternary, #717680)'
  };
  function UB() { return (window.UntitledUI && window.UntitledUI.Button) || null; }
  /* Full-width primary/secondary button; falls back to a plain button when the Untitled UI bundle isn't loaded. */
  function wideButton(label, color, onPress, disabled, extraClass) {
    var B = UB();
    if (B) return h('div', { className: 'um-fullw ' + (extraClass || ''), style: { display: 'flex', flexDirection: 'column', width: '100%' } }, h(B, { className: 'w-full', color: color || 'primary', size: 'lg', isDisabled: !!disabled, onPress: onPress, style: { width: '100%' } }, label));
    return h('button', { type: 'button', disabled: !!disabled, onClick: onPress, style: { width: '100%', height: 44, borderRadius: 8, border: color === 'secondary' ? '1px solid ' + T.border1 : 0, background: color === 'secondary' ? T.bg : T.brand, color: color === 'secondary' ? T.text2 : '#fff', fontFamily: T.font, fontSize: 16, fontWeight: 600, opacity: disabled ? 0.5 : 1 } }, label);
  }
  function textButton(label, onPress, disabled, color) {
    var B = UB();
    if (B) return h(B, { color: 'tertiary', size: 'lg', isDisabled: !!disabled, onPress: onPress, style: color ? { color: color } : undefined }, label);
    return h('button', { type: 'button', disabled: !!disabled, onClick: onPress, style: { minHeight: 44, padding: '0 14px', border: 0, background: 'none', color: color || T.text3, fontFamily: T.font, fontSize: 16, fontWeight: 600 } }, label);
  }
  function iconButton(C, label, onPress, color) {
    return h('button', { type: 'button', 'aria-label': label, onClick: onPress, style: { width: 44, height: 44, border: 0, borderRadius: 8, background: 'none', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: color || T.fg4, cursor: 'pointer' } }, icon(C, 20));
  }

  /* BottomSheet — a half sheet anchored to the bottom of its positioned container (the phone frame).
     Opens with the iOS motion: the sheet slides up over 280ms, the overlay fades in over 200ms (none with reduced motion). Closing is instant for now.
     Two sizes only: size="half" (422pt, half an iPhone 13 screen) and size="full" (top at 56pt). Both keep their height whatever the content;
     the body scrolls. Buttons go in the footer: either the `footer` prop or, from markup, a child element with class "um-sheet-footer",
     which pins to the bottom of the sheet (stacked, full width, clear of the home indicator). No size = legacy content height. */
  function BottomSheet(p) {
    // Pinned footer (.um-sheet-footer) sits outside the scroll: it is positioned against the sheet, not the scrolling body,
    // so it never moves or bounces with the content. The body gets bottom padding equal to the footer's height.
    var R = window.React, sheetRef = R.useRef(null);
    R.useLayoutEffect(function () {
      var el = sheetRef.current; if (!el) return;
      var sync = function () {
        var body = el.querySelector('.um-sheet-body'), f = el.querySelector('.um-sheet-footer');
        if (body) body.style.paddingBottom = f ? f.offsetHeight + 'px' : '';
      };
      sync();
      var ro = window.ResizeObserver ? new ResizeObserver(sync) : null;
      if (ro) { ro.observe(el); var f0 = el.querySelector('.um-sheet-footer'); if (f0) ro.observe(f0); }
      var mo = new MutationObserver(sync); mo.observe(el, { childList: true, subtree: true });
      return function () { if (ro) ro.disconnect(); mo.disconnect(); };
    });
    if (p.open === false) return null;
    var size = p.size || (p.full ? 'full' : null);
    var I = icons();
    var head = p.title ? h('div', { style: { display: 'grid', gridTemplateColumns: '44px minmax(0,1fr) 44px', alignItems: 'center', padding: '8px 12px 12px', borderBottom: p.divider === false ? 0 : '1px solid ' + T.border2 } },
      h('div'),
      h('div', { style: { textAlign: 'center', fontSize: 18, lineHeight: '28px', fontWeight: 600, color: T.text } }, p.title),
      p.onClose ? h('button', { type: 'button', 'aria-label': 'Close', onClick: p.onClose, style: { width: 44, height: 44, border: 0, borderRadius: 8, background: 'transparent', color: T.fg4, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 } }, icon(I.XClose, 24)) : h('div')
    ) : null;
    return h('div', { style: { position: 'absolute', inset: 0, fontFamily: T.font, zIndex: p.zIndex || 40 } },
      h('button', { type: 'button', 'aria-label': 'Close', onClick: p.onClose, tabIndex: -1, className: 'um-sheet-scrim', style: { position: 'absolute', inset: 0, border: 0, padding: 0, background: T.overlay, cursor: 'default' } }),
      h('div', { ref: sheetRef, role: 'dialog', 'aria-modal': true, 'aria-label': p.title || p.ariaLabel, className: 'um-sheet', style: { position: 'absolute', left: 0, right: 0, bottom: 0, top: size === 'full' ? (p.top != null ? p.top : 56) : 'auto', height: size === 'half' ? 422 : undefined, maxHeight: size === 'full' ? undefined : '92%', background: T.bg, borderRadius: '16px 16px 0 0', display: 'flex', flexDirection: 'column', boxShadow: '0 -8px 24px rgba(10,13,18,.18)' } },
        p.showHandle === false ? null : h('div', { style: { display: 'flex', justifyContent: 'center', paddingTop: 8, paddingBottom: p.title ? 0 : 8 } }, h('div', { style: { width: 36, height: 4, borderRadius: 9999, background: T.border1 } })),
        head,
        h('div', { className: 'um-sheet-body', style: { flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', padding: p.padding != null ? p.padding : '16px 20px 0' } }, p.children),
        p.footer ? h('div', { style: { padding: '12px 20px 34px', borderTop: '1px solid ' + T.border2, display: 'flex', flexDirection: 'column', gap: 12 } }, p.footer) : null
      )
    );
  }

  /* Toast — the pill toast used over a camera view or screen content. */
  function Toast(p) {
    var I = icons();
    if (p.tone === 'dark') return DarkToast(p);
    var v = p.variant || 'success';
    var tone = { success: [T.success, I.CheckCircle], info: [T.fg4, I.InfoCircle], neutral: [T.fg4, I.InfoCircle], warning: [T.warning, I.InfoCircle], error: [T.error, I.AlertCircle] }[v] || [T.fg4, I.InfoCircle];
    var a = p.action;
    return h('div', { role: v === 'error' || v === 'warning' ? 'alert' : 'status', 'aria-live': 'polite', style: { display: 'inline-flex', alignItems: 'center', gap: 10, padding: a ? '6px 6px 6px 16px' : '12px 20px 12px 16px', borderRadius: 9999, background: T.bg, boxShadow: T.shadowLg, whiteSpace: 'nowrap', maxWidth: '100%', boxSizing: 'border-box', fontFamily: T.font } },
      h('span', { style: { color: tone[0], display: 'flex' } }, icon(p.icon || tone[1], 20)),
      h('span', { style: { fontSize: 14, lineHeight: '20px', fontWeight: 600, color: T.text, overflow: 'hidden', textOverflow: 'ellipsis' } }, p.text),
      a ? h('button', { type: 'button', 'aria-label': a.label, title: a.label, onClick: a.onPress, style: { marginLeft: 4, width: 40, height: 40, padding: 0, border: 0, borderRadius: 9999, background: T.brand, color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: 'inset 0 0 0 1px rgba(10,13,18,.18), inset 0 -2px 0 rgba(10,13,18,.05)' } }, icon(a.icon || I.ArrowRight, 20)) : null
    );
  }

  /* DarkToast — Toast with tone="dark": the screen-level toast (dark surface, white text, optional text action). */
  function DarkToast(p) {
    var I = icons();
    var v = p.variant || 'success';
    var tone = { success: ['#47cd89', I.CheckCircle], neutral: ['rgba(255,255,255,.7)', I.InfoCircle], info: ['rgba(255,255,255,.7)', I.InfoCircle], warning: ['#fdb022', I.AlertTriangle || I.InfoCircle], error: ['#f97066', I.AlertCircle] }[v] || ['rgba(255,255,255,.7)', I.InfoCircle];
    var a = p.action;
    return h('div', { role: v === 'error' || v === 'warning' ? 'alert' : 'status', 'aria-live': 'polite', style: { display: 'flex', alignItems: 'center', gap: 12, width: '100%', boxSizing: 'border-box', minHeight: 48, padding: a ? '4px 4px 4px 16px' : '12px 16px', borderRadius: 12, background: T.bgSolid, boxShadow: T.shadowLg, color: '#fff', fontFamily: T.font } },
      h('span', { style: { color: tone[0], display: 'flex' } }, icon(p.icon || tone[1], 20)),
      h('span', { style: { flex: 1, minWidth: 0, fontSize: 14, lineHeight: '20px', fontWeight: 600 } }, p.text),
      a ? h('button', { type: 'button', onClick: a.onPress, style: { minHeight: 40, padding: '0 12px', border: 0, borderRadius: 8, background: 'transparent', color: '#fff', fontFamily: T.font, fontSize: 14, fontWeight: 600, cursor: 'pointer' } }, a.label) : null);
  }

  /* GroupBand — a full-width gray band that starts a group of rows (e.g. items per owner in a proxy pickup). */
  function GroupBand(p) {
    var bleed = p.bleed != null ? p.bleed : 16;
    return h('div', { role: 'heading', 'aria-level': p.level || 3, style: { margin: '0 -' + bleed + 'px', padding: '8px ' + bleed + 'px 8px ' + (bleed + (p.indent || 0)) + 'px', background: T.bg2, borderTop: '1px solid ' + T.border2, borderBottom: p.bottomRule === false ? 0 : '1px solid ' + T.border2, fontFamily: T.font, fontSize: 13, lineHeight: '18px', fontWeight: 600, color: T.text2 } }, p.label, p.count != null ? ' \u00b7 ' + p.count : null);
  }

  /* StepHeader — numbered step marker + title + meta for multi-step tasks. state: current | done | upcoming. */
  function StepHeader(p) {
    var I = icons();
    var st = p.state || 'current';
    var mk = st === 'done' ? { bg: T.brand, fg: '#fff', ring: 'none' } : st === 'current' ? { bg: T.bg, fg: T.brandText, ring: 'inset 0 0 0 2px ' + T.brand600 + ', 0 0 0 4px ' + T.bgBrandSoft } : { bg: T.bg2, fg: T.text4, ring: 'inset 0 0 0 1px ' + T.border2 };
    return h('div', { style: { display: 'flex', alignItems: 'center', gap: 12, fontFamily: T.font } },
      h('span', { 'aria-hidden': st === 'done' ? undefined : true, style: { width: 32, height: 32, flex: '0 0 auto', borderRadius: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 600, background: mk.bg, color: mk.fg, boxShadow: mk.ring } }, st === 'done' ? icon(I.Check, 20, { 'aria-label': 'Done' }) : String(p.number || 1)),
      h('h2', { style: { flex: '1 1 auto', margin: 0, fontSize: 17, lineHeight: '24px', fontWeight: 600, color: st === 'upcoming' ? T.text3 : T.text } }, p.title),
      p.meta ? h('span', { style: { fontSize: 13, lineHeight: '20px', color: T.text3, fontVariantNumeric: 'tabular-nums' } }, p.meta) : null);
  }

  /* PersonCard — photo-led card for matching a person (Up next / You're serving). Photo fills the left edge; one action; optional move (⇄) icon top-right. */
  function PersonCard(p) {
    var I = icons();
    var photo = p.photo
      ? h('button', { type: 'button', 'aria-label': 'See a larger photo of ' + p.name, onClick: p.onPhoto, style: { position: 'relative', flex: '0 0 120px', alignSelf: 'stretch', minHeight: 184, padding: 0, border: 0, background: T.bg2, cursor: 'pointer' } },
          h('img', { src: p.photo, alt: 'Photo of ' + p.name, style: { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' } }),
          h('span', { 'aria-hidden': true, style: { position: 'absolute', right: 6, bottom: 6, width: 28, height: 28, borderRadius: 9999, background: 'rgba(255,255,255,.92)', boxShadow: '0 1px 2px rgba(10,13,18,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: T.text2 } }, icon(I.Expand01, 16)))
      : h('div', { role: 'img', 'aria-label': 'No photo on file', style: { flex: '0 0 120px', alignSelf: 'stretch', minHeight: 184, background: 'var(--color-bg-secondary_hover, #f5f5f5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 } },
          h('span', { style: { fontSize: 32, lineHeight: 1.2, fontWeight: 600, color: T.text4 } }, p.initials || ''),
          h('span', { style: { fontSize: 12, lineHeight: '18px', fontWeight: 500, color: T.text4 } }, 'No photo'));
    return h('section', { 'aria-label': p.ariaLabel || p.eyebrow, style: { position: 'relative', display: 'flex', borderRadius: 12, overflow: 'hidden', background: T.bg, boxShadow: '0 0 0 1px ' + (p.highlight ? T.brandBorder : T.border2), fontFamily: T.font } },
      photo,
      p.onMove ? h('div', { style: { position: 'absolute', top: 4, right: 4, zIndex: 1 } }, iconButton(I.SwitchHorizontal01, p.moveLabel || ('Move ' + (p.ticket || '') + ' to a window'), p.onMove)) : null,
      h('div', { style: { flex: '1 1 auto', minWidth: 0, padding: '14px 14px 14px 16px', display: 'flex', flexDirection: 'column' } },
        p.eyebrow ? h('div', { style: { paddingRight: p.onMove ? 32 : 0, fontSize: 13, lineHeight: '20px', fontWeight: 600, color: p.eyebrowColor || T.brandText } }, p.eyebrow) : null,
        p.ticket ? h('div', { style: { fontSize: 22, lineHeight: '28px', fontWeight: 600, letterSpacing: '-0.01em', fontVariantNumeric: 'tabular-nums', color: T.brandText } }, p.ticket) : null,
        h('div', { style: { fontSize: 20, lineHeight: '28px', fontWeight: 600, color: T.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, p.name),
        (p.lines || []).map(function (l, i) { return h('div', { key: i, style: { fontSize: 14, lineHeight: '20px', color: T.text3 } }, l); }),
        p.action ? h('div', { style: { marginTop: 'auto', paddingTop: 12 } }, wideButton(p.action.label, 'primary', p.action.onPress)) : null));
  }

  /* OptionRow — a selectable row (radio) with icon, label and a status dot, e.g. destination windows in a Move sheet. */
  function OptionRow(p) {
    var dot = { success: T.success, warning: T.warning, error: T.error, gray: T.fg4 }[p.statusTone || 'gray'];
    return h('button', { type: 'button', role: 'radio', 'aria-checked': !!p.selected, onClick: p.onPress, style: { display: 'flex', alignItems: 'center', gap: 12, width: '100%', minHeight: 56, padding: '0 14px', borderRadius: 10, border: 0, background: p.selected ? T.bgBrandSoft : T.bg, boxShadow: p.selected ? 'inset 0 0 0 2px ' + T.brand600 : 'inset 0 0 0 1px ' + T.border2, fontFamily: T.font, textAlign: 'left', cursor: 'pointer' } },
      p.icon ? h('span', { style: { display: 'flex', color: T.fg4 } }, icon(p.icon, 20)) : null,
      h('span', { style: { flex: '1 1 auto', fontSize: 15, lineHeight: '22px', fontWeight: 600, color: T.text } }, p.label),
      p.status ? h('span', { style: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, lineHeight: '20px', color: T.text3 } }, h('span', { 'aria-hidden': true, style: { width: 8, height: 8, borderRadius: 9999, background: dot } }), p.status) : null);
  }

  /* ScanSheet — the collapsible list sheet over a camera for multi-item scans. Collapsed: progress + Done + fallback. Expanded: To scan / Scanned lists. */
  function ScanSheet(p) {
    var I = icons();
    var U = window.UntitledUI || {};
    var total = p.total || 0, n = p.scanned || 0, all = total > 0 && n >= total, open = !!p.open;
    var bar = U.ProgressBar ? h(U.ProgressBar, { value: n, max: total || 1, progressClassName: all ? 'bg-fg-success-secondary' : undefined, style: { width: '100%' } })
      : h('div', { style: { height: 8, borderRadius: 9999, background: T.border2 } }, h('div', { style: { width: (total ? n / total * 100 : 0) + '%', height: '100%', borderRadius: 9999, background: all ? T.success : T.brand } }));
    function rows(list, kind) {
      var out = [], last = null;
      (list || []).forEach(function (it, i) {
        if (it.group && it.group !== last) { out.push(h(GroupBand, { key: 'g' + i, label: it.group, indent: 32, bottomRule: false })); last = it.group; }
        out.push(h('div', { key: i, style: { display: 'flex', alignItems: 'center', gap: 12, padding: '2px 0', borderTop: '1px solid ' + T.border2 } },
          h('span', { style: { display: 'flex', color: kind === 'done' ? T.successFg : T.fg4 } }, icon(kind === 'done' ? I.CheckCircle : I.Package, 20)),
          h('div', { style: { flex: '1 1 auto', minWidth: 0, padding: '8px 0' } },
            h('div', { style: { fontSize: 15, lineHeight: '22px', fontWeight: 600, color: kind === 'done' ? T.text3 : T.text } }, it.label),
            it.detail ? h('div', { style: { fontSize: 13, lineHeight: '20px', color: T.text3 } }, it.detail) : null),
          kind === 'done' ? (it.onRemove ? iconButton(I.XClose, 'Remove the scan for ' + it.label, it.onRemove) : null) : (it.onType ? iconButton(I.Edit05, 'Type the number for ' + it.label, it.onType) : null)));
      });
      return out;
    }
    var todo = p.todo || [], done = p.done || [];
    return h('div', { style: { position: open ? 'absolute' : 'relative', left: 0, right: 0, top: open ? (p.top != null ? p.top : 56) : 'auto', bottom: 0, zIndex: 5, display: 'flex', flexDirection: 'column', padding: '0 16px 34px', borderRadius: '20px 20px 0 0', background: T.bg, color: T.text, boxShadow: '0 -8px 24px rgba(10,13,18,.18)', fontFamily: T.font } },
      h('button', { type: 'button', 'aria-label': open ? 'Collapse the list' : 'Show all items', 'aria-expanded': open, onClick: p.onToggle, style: { height: 28, margin: '0 -16px', border: 0, background: 'none', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' } }, h('span', { 'aria-hidden': true, style: { width: 36, height: 5, borderRadius: 9999, background: T.border1 } })),
      h('div', { style: { fontSize: 18, lineHeight: '28px', fontWeight: 600, marginBottom: 12 } }, p.title),
      h('button', { type: 'button', onClick: p.onToggle, style: { border: 0, background: 'none', padding: 0, margin: 0, font: 'inherit', textAlign: 'left', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 6 } },
        bar,
        h('span', { style: { width: '100%', display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 13, lineHeight: '20px', fontWeight: 500, color: all ? T.successFg : T.text3 } },
          h('span', null, all ? 'Everything is scanned.' : open ? 'Can\u2019t scan one? Tap the pencil to type its number.' : 'Swipe up to see all items'),
          h('span', { style: { fontVariantNumeric: 'tabular-nums' } }, all ? 'All ' + total + ' scanned \u2713' : n + ' of ' + total))),
      open ? h('div', { style: { flex: '1 1 auto', minHeight: 0, overflowY: 'auto', margin: '12px -16px 0', padding: '0 16px', display: 'flex', flexDirection: 'column' } },
        todo.length ? h('div', { style: { padding: '6px 0', fontSize: 13, lineHeight: '18px', fontWeight: 600, color: T.text3 } }, 'To scan \u00b7 ' + todo.length) : null,
        rows(todo, 'todo'),
        done.length ? h('div', { style: { padding: '14px 0 6px', fontSize: 13, lineHeight: '18px', fontWeight: 600, color: T.text3 } }, 'Scanned \u00b7 ' + done.length) : null,
        rows(done, 'done')) : null,
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, marginTop: 16 } },
        h('div', { className: all ? 'um-done-pulse' : '', style: { borderRadius: 8, boxShadow: all ? '0 0 0 4px rgba(23,178,106,.2)' : 'none' } }, wideButton(p.doneLabel || 'Done', 'primary', p.onDone, n === 0)),
        p.onCantScan ? h('div', { style: { display: 'flex', justifyContent: 'center', marginBottom: -6 } }, textButton(p.cantScanLabel || 'Can\u2019t scan a label?', p.onCantScan)) : null));
  }

  /* CameraFallback — the one manual fallback for every camera: a plain white text link, "Can't scan? Type it instead",
     placed 24 pt under the scan frame (never in a sheet or at the bottom edge). */
  function CameraFallback(p) {
    return h('div', { style: { marginTop: p.gap != null ? p.gap : 24, display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 1 } },
      h('button', { type: 'button', onClick: p.onPress, style: { minHeight: 44, padding: '0 16px', border: 0, borderRadius: 8, background: 'transparent', color: '#ffffff', fontFamily: T.font, fontSize: 16, lineHeight: '24px', fontWeight: 600, cursor: 'pointer' }, onPointerDown: function (e) { e.currentTarget.style.opacity = '0.7'; }, onPointerUp: function (e) { e.currentTarget.style.opacity = ''; }, onPointerLeave: function (e) { e.currentTarget.style.opacity = ''; } }, p.label || 'Can\u2019t scan? Type it instead'));
  }

  /* PrintAction — print to the preset printer; after printing it reads "Print again" with a caption. */
  function PrintAction(p) {
    var I = icons();
    var B = UB();
    var label = p.printedTo ? (p.againLabel || 'Print again') : (p.label || 'Print');
    return h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: T.font } },
      B ? h(B, { color: 'tertiary', size: 'lg', iconLeading: I.Printer, onPress: p.onPress }, label) : textButton(label, p.onPress),
      p.printedTo ? h('div', { role: 'status', style: { marginTop: -4, fontSize: 13, lineHeight: '20px', color: T.text3, textAlign: 'center' } }, 'Sent to ' + p.printedTo + (p.printedAt ? ' \u00b7 ' + p.printedAt : '')) : null);
  }

  /* CameraControls — the dark capture bar: thumbnail with count, shutter, Done. */
  function CameraControls(p) {
    var count = p.count || 0;
    var ready = p.shutterEnabled !== false;
    var thumb = count > 0
      ? h('button', { type: 'button', 'aria-label': 'Review ' + count + ' captured ' + (count === 1 ? 'item' : 'items'), onClick: p.onThumbnail, style: { position: 'relative', width: 56, height: 56, borderRadius: 9999, border: '1px solid #ffffff', background: '#a2805a', padding: 0, cursor: 'pointer', overflow: 'visible' } },
          p.thumbnail ? h('span', { style: { position: 'absolute', inset: 0, borderRadius: 9999, overflow: 'hidden', display: 'block' } }, p.thumbnail) : null,
          h('span', { style: { position: 'absolute', top: -6, right: -8, minWidth: 24, height: 24, padding: '0 6px', boxSizing: 'border-box', borderRadius: 9999, background: '#ffffff', color: T.text, fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 3px rgba(10,13,18,.2)' } }, String(count)))
      : h('div', { 'aria-hidden': true, style: { width: 56, height: 56, boxSizing: 'border-box', borderRadius: 9999, border: '1px dashed rgba(255,255,255,.35)' } });
    var shutter = h('button', { type: 'button', 'aria-label': ready ? 'Capture label' : 'Capture label (codes not detected yet)', 'aria-disabled': ready ? 'false' : 'true', onClick: function (e) { if (ready && p.onCapture) p.onCapture(e); }, style: { width: 78, height: 78, borderRadius: 9999, border: '2.5px solid #ffffff', background: 'transparent', padding: 5, cursor: ready ? 'pointer' : 'not-allowed', opacity: ready ? 1 : 0.4, transition: 'opacity 150ms linear', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
      h('span', { style: { width: '100%', height: '100%', borderRadius: 9999, background: '#ffffff', display: 'block' } }));
    var done = h('button', { type: 'button', disabled: count === 0, onClick: p.onDone, style: { height: 48, padding: '0 24px', borderRadius: 9999, border: '1.5px solid ' + (count === 0 ? 'rgba(255,255,255,.35)' : '#ffffff'), background: 'transparent', color: count === 0 ? 'rgba(255,255,255,.45)' : '#ffffff', fontFamily: T.font, fontSize: 16, fontWeight: 600, cursor: count === 0 ? 'not-allowed' : 'pointer' } }, p.doneLabel || 'Done');
    return h('div', { style: { width: '100%', display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto minmax(0,1fr)', alignItems: 'center', fontFamily: T.font } },
      h('div', { style: { display: 'flex', justifyContent: 'flex-start' } }, thumb), shutter, h('div', { style: { display: 'flex', justifyContent: 'flex-end' } }, done));
  }

  /* PhotoTile — a captured photo in a review grid: hairline, check badge, status badge, caption. */
  function PhotoTile(p) {
    var I = icons();
    var sel = p.selected !== false;
    var selectable = p.selectable !== false;
    var badge = p.badge;
    var badgeColors = { warning: ['#fffaeb', '#b54708', '#fedf89'], error: ['#fef3f2', '#b42318', '#fecdca'], success: ['#ecfdf3', '#067647', '#abefc6'], gray: ['#fafafa', '#414651', '#e9eaeb'] };
    var bc = badge ? (badgeColors[badge.color] || badgeColors.gray) : null;
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 8, fontFamily: T.font } },
      h('button', { type: 'button', 'aria-pressed': selectable ? sel : undefined, 'aria-label': p.ariaLabel || p.caption, onClick: p.onPress, style: { position: 'relative', width: '100%', aspectRatio: '1 / 1', borderRadius: 4, padding: 0, border: 0, overflow: 'hidden', cursor: 'pointer', background: p.background || '#a2805a' } },
        h('div', { style: { position: 'absolute', inset: 0, opacity: selectable && !sel ? 0.4 : 1 } }, p.image || null),
        h('div', { 'aria-hidden': true, style: { position: 'absolute', inset: 0, borderRadius: 4, boxShadow: 'inset 0 0 0 1px rgba(10,13,18,.1)', pointerEvents: 'none' } }),
        selectable ? h('div', { style: { position: 'absolute', top: 8, right: 8, width: 22, height: 22, borderRadius: 9999, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', background: sel ? T.brand : 'rgba(10,13,18,.2)', border: '1.5px solid #ffffff', boxShadow: '0 1px 3px rgba(10,13,18,.25)' } }, sel ? icon(I.Check, 16) : null)
          : (p.editable ? h('div', { style: { position: 'absolute', top: 8, right: 8, width: 28, height: 28, borderRadius: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', color: T.text2, background: '#ffffff', boxShadow: '0 1px 3px rgba(10,13,18,.2)' } }, icon(I.Edit05, 16)) : null),
        badge ? h('span', { style: { position: 'absolute', left: 8, bottom: 8, display: 'inline-flex', alignItems: 'center', height: 22, padding: '0 8px', borderRadius: 9999, fontSize: 12, fontWeight: 500, background: bc[0], color: bc[1], border: '1px solid ' + bc[2] } }, badge.label) : null
      ),
      p.caption ? h('div', { style: { fontSize: 14, lineHeight: '20px', fontWeight: 500, color: p.captionColor || T.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', textAlign: 'left' } }, p.caption) : null
    );
  }

  /* ItemTile — an item's tile (icon or photo) at the start of a list row. With selectable, an Untitled UI checkbox sits on the
     tile's top-left corner and the tile itself is the toggle (role=checkbox); the rest of the row keeps its own action (open details).
     Not the photo review grid: that is PhotoTile. */
  function ItemTile(p) {
    var U = window.UntitledUI || {};
    var size = p.size || 48;
    var sel = !!p.selected;
    var check = U.CheckboxBase ? h(U.CheckboxBase, { size: 'md', isSelected: sel })
      : h('span', { style: { width: 20, height: 20, boxSizing: 'border-box', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', background: sel ? T.brand600 : T.bg, border: sel ? 0 : '1px solid ' + T.border1 } }, sel ? icon(icons().Check, 14) : null);
    var tile = h('span', { style: { position: 'relative', flex: '0 0 auto', width: size, height: size, boxSizing: 'border-box', borderRadius: 12, background: T.bg2, boxShadow: 'inset 0 0 0 1px ' + T.border2, display: 'flex', alignItems: 'center', justifyContent: 'center', color: T.fg4 } },
      p.image ? h('span', { style: { position: 'absolute', inset: 0, borderRadius: 12, overflow: 'hidden' } }, p.image) : icon(p.icon, 24),
      p.selectable ? h('span', { style: { position: 'absolute', left: -8, top: -8, display: 'flex', borderRadius: 6, background: T.bg, boxShadow: '0 0 0 2px ' + T.bg } }, check) : null);
    if (!p.selectable) return h('span', { 'aria-hidden': true, className: p.className, style: { display: 'flex', flex: '0 0 auto' } }, tile);
    return h('button', { type: 'button', role: 'checkbox', 'aria-checked': sel, 'aria-label': p.label, onClick: p.onToggle, className: p.className, style: { flex: '0 0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: size + 8, minHeight: Math.max(44, size + 8), padding: 0, border: 0, background: 'none', cursor: 'pointer' } }, tile);
  }

  /* ActionSheetRow — one 56px row in an action sheet. */
  function ActionSheetRow(p) {
    var color = p.destructive ? 'var(--color-text-error-primary, #d92d20)' : T.text;
    return h('button', { type: 'button', onClick: p.onPress, onMouseEnter: function (e) { e.currentTarget.style.background = T.bgHover; }, onMouseLeave: function (e) { e.currentTarget.style.background = 'transparent'; }, style: { width: '100%', height: 56, display: 'flex', alignItems: 'center', gap: 12, padding: '0 4px', border: 0, borderBottom: p.divider === false ? 0 : '1px solid ' + T.border2, background: 'transparent', fontFamily: T.font, fontSize: 16, lineHeight: '24px', fontWeight: 500, color: color, textAlign: 'left', cursor: 'pointer' } },
      p.icon ? h('span', { style: { color: p.destructive ? color : T.fg4, display: 'flex' } }, icon(p.icon, 20)) : null,
      h('span', { style: { flex: 1 } }, p.label),
      p.trailing ? h('span', { style: { fontSize: 14, color: T.text3, fontWeight: 400 } }, p.trailing) : null
    );
  }

  /* ---------- Dates (shared by DateRangeField and DateRangeSheet) ----------
     Dates are plain 'YYYY-MM-DD' strings. `today` is passed in (prototypes pin their own "today"), so labels and the
     calendar's earliest day follow the prototype, not the device clock. */
  var MON3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONF = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function realToday() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function fmtDay(iso) { var a = iso.split('-').map(Number); var dt = new Date(Date.UTC(a[0], a[1] - 1, a[2])); return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dt.getUTCDay()] + ', ' + MON3[a[1] - 1] + ' ' + a[2]; }
  /* The one wording for a range everywhere: "Today · no end date", "Today – Fri, Dec 18", "Tue, Dec 1 – Thu, Dec 10", "Tue, Dec 1 · no end date". */
  function rangeText(r, today, openEnd) {
    today = today || realToday();
    var s = r && r.start ? r.start : today;
    var start = s <= today ? 'Today' : fmtDay(s);
    return r && r.end ? start + ' – ' + fmtDay(r.end) : start + ' · ' + (openEnd || 'no end date');
  }

  /* DateRangeField — the field-style trigger for a date range on a phone: label, a left-aligned Untitled UI secondary
     button (lg, calendar icon) showing the range in words, and a hint. Opens DateRangeSheet; never a popover. */
  function DateRangeField(p) {
    var I = icons();
    var B = UB();
    var text = rangeText(p.value, p.today, p.openEndLabel);
    var trigger = B
      ? h('div', { className: 'um-fullw um-range-field' }, h(B, { className: 'w-full', color: 'secondary', size: 'lg', iconLeading: I.Calendar, onPress: p.onPress, 'aria-label': (p.label ? p.label + ': ' : '') + text }, text))
      : h('button', { type: 'button', onClick: p.onPress, style: { width: '100%', minHeight: 44, display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 8, border: '1px solid ' + T.border1, background: T.bg, fontFamily: T.font, fontSize: 16, fontWeight: 600, color: T.text2, textAlign: 'left' } }, icon(I.Calendar, 20, { style: { color: T.fg4 } }), text);
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, fontFamily: T.font } },
      p.label ? h('span', { style: { fontSize: 14, lineHeight: '20px', fontWeight: 500, color: T.text2 } }, p.label) : null,
      trigger,
      p.hint ? h('span', { style: { fontSize: 14, lineHeight: '20px', color: T.text3 } }, p.hint) : null);
  }

  /* DateRangeSheet — picking a date range on a phone. A full BottomSheet with:
     Start · End boxes (the outlined one is what the next tap sets), up to three preset chips (44pt), and Untitled UI's
     RangeCalendar resized for touch (one month, full width, ~48pt days, 44pt circles and arrows). It opens with Start = today
     and End waiting, so "from today until …" is one tap. Tapping Start or End re-picks only that date. Done and the open-end
     button are stacked in the footer. onDone gets { start, end } ('YYYY-MM-DD', end may be null), or null for "from today, no end". */
  function DateRangeSheet(p) {
    if (p.open === false) return null;
    return h(DateRangeSheetBody, p);
  }
  function DateRangeSheetBody(p) {
    var U = window.UntitledUI || {};
    var today = p.today || realToday();
    var init = p.value && p.value.start ? { s: p.value.start, e: p.value.end || '' } : { s: today, e: '' };
    var st = React.useState({ d: init, edge: p.value && p.value.end ? null : 'end', focus: init.s, cd: window.__umCD || null });
    var s = st[0], set = st[1];
    var ref = React.useRef(null);
    function patch(x) { set(function (o) { return Object.assign({}, o, x); }); }
    /* RangeCalendar needs its own date objects and the bundle doesn't export the type, so borrow it from a rendered day. */
    React.useLayoutEffect(function () {
      if (s.cd || !ref.current) return;
      var els = ref.current.querySelectorAll('[role="gridcell"], [role="gridcell"] *');
      for (var i = 0; i < els.length; i++) {
        var k = Object.keys(els[i]).filter(function (x) { return x.indexOf('__reactFiber$') === 0; })[0];
        var f = k ? els[i][k] : null;
        while (f) { var dv = f.memoizedProps && f.memoizedProps.date; if (dv && dv.calendar) { window.__umCD = dv.constructor; patch({ cd: dv.constructor }); return; } f = f.return; }
      }
    });
    function cd(iso) { if (!s.cd || !iso) return null; var a = iso.split('-').map(Number); return new s.cd(a[0], a[1], a[2]); }
    function iso(v) { return v ? v.year + '-' + String(v.month).padStart(2, '0') + '-' + String(v.day).padStart(2, '0') : ''; }
    /* A tap on a day sets whichever box is outlined; with neither outlined it starts a new range. */
    function tap(d) {
      if (d < today) return;
      var a = s.d.s, b = s.d.e, edge = s.edge;
      if (edge === 'start') { a = d; if (b && b < d) b = ''; edge = 'end'; }
      else if (edge === 'end') { if (d < a) a = d; else { b = d; edge = null; } }
      else { a = d; b = ''; edge = 'end'; }
      patch({ d: { s: a, e: b }, edge: edge });
    }
    function onClickCapture(ev) {
      var el = ev.target && ev.target.closest && ev.target.closest('td [role="button"][aria-label]');
      if (!el || el.getAttribute('aria-disabled') === 'true') return;
      var m = (el.getAttribute('aria-label') || '').match(/(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2}), (\d{4})/);
      if (m) tap(m[3] + '-' + String(MONF.indexOf(m[1]) + 1).padStart(2, '0') + '-' + m[2].padStart(2, '0'));
    }
    function box(label, value, on, placeholder, go) {
      return h('button', { type: 'button', onClick: go, 'aria-pressed': on, style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2, minHeight: 56, padding: '8px 12px', border: 0, borderRadius: 8, background: T.bg, boxShadow: on ? '0 0 0 2px ' + T.brand600 : '0 0 0 1px ' + T.border1, fontFamily: T.font, textAlign: 'left', cursor: 'pointer' } },
        h('span', { style: { fontSize: 12, lineHeight: '18px', color: T.text3 } }, label),
        h('span', { style: { fontSize: 16, lineHeight: '24px', fontWeight: 500, color: placeholder ? 'var(--color-text-placeholder, #717680)' : T.text } }, value));
    }
    var d = s.d;
    var B = UB();
    var presets = (p.presets || []).slice(0, 3);
    var cal = U.RangeCalendar && s.cd
      ? h(U.RangeCalendar, { 'aria-label': p.title || 'Dates', isReadOnly: true, visibleDuration: { months: 1 }, value: { start: cd(d.s), end: cd(d.e || d.s) }, minValue: cd(today), focusedValue: cd(s.focus || today), onFocusChange: function (v) { patch({ focus: iso(v) }); } })
      : U.RangeCalendar ? h(U.RangeCalendar, { 'aria-label': p.title || 'Dates', isReadOnly: true, visibleDuration: { months: 1 } }) : h('div', { style: { padding: 24, color: T.text3, fontSize: 14, textAlign: 'center' } }, 'Load the Untitled UI bundle to show the calendar.');
    var body = h('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } },
      h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 } },
        box(p.startLabel || 'Start', d.s === today ? 'Today' : fmtDay(d.s), s.edge === 'start', false, function () { patch({ edge: 'start', focus: d.s }); }),
        box(p.endLabel || 'End', d.e ? fmtDay(d.e) : (p.openEndText || 'No end date'), s.edge === 'end', !d.e, function () { patch({ edge: 'end', focus: d.e || d.s }); })),
      presets.length ? h('div', { style: { display: 'flex', gap: 8 } }, presets.map(function (pr) {
        var go = function () { patch({ d: { s: pr.start || today, e: pr.end }, edge: null, focus: pr.start || today }); };
        return h('div', { key: pr.label, className: 'um-chip', style: { flex: '1 1 0', minWidth: 0 } }, B ? h(B, { className: 'w-full', color: 'secondary', size: 'md', onPress: go }, pr.label) : h('button', { type: 'button', onClick: go, style: { width: '100%', minHeight: 44, borderRadius: 8, border: '1px solid ' + T.border1, background: T.bg, fontFamily: T.font, fontSize: 14, fontWeight: 600, color: T.text2 } }, pr.label));
      })) : null,
      h('div', { ref: ref, className: 'um-range-cal', onClickCapture: onClickCapture, style: { margin: '0 -20px' } }, cal));
    function done() { if (p.onDone) p.onDone(d.s <= today && !d.e ? null : { start: d.s, end: d.e || null }); }
    function openEnd() { if (p.onDone) p.onDone(d.s <= today ? null : { start: d.s, end: null }); }
    return h(BottomSheet, { open: true, size: 'full', top: p.top, zIndex: p.zIndex, title: p.title || 'Choose dates', onClose: p.onClose,
      footer: [h('div', { key: 'd' }, wideButton(p.doneLabel || 'Done', 'primary', done)), h('div', { key: 'o' }, wideButton(p.openEndLabel || 'No end date', 'secondary', openEnd))] }, body);
  }

  /* Keyboard — the drawn iPhone keyboard for phone prototypes (device chrome, not product UI). 336pt tall including the
     home-indicator area: suggestion bar, letters (123 for numbers and @ . -), shift, delete, space and a return key named for
     the task. Keys don't take focus (mousedown is prevented), so the field being typed into stays focused. */
  function Keyboard(p) {
    if (p.open === false) return null;
    return h(KeyboardBody, p);
  }
  function KeyboardBody(p) {
    var auto = p.autoCapitalize != null ? p.autoCapitalize : p.kind !== 'email';
    var st = React.useState({ shift: auto, num: false });
    var s = st[0], set = st[1];
    var L = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'], N = ['1234567890', '-/:;()$&@', '.,?!\'"#'];
    var caps = s.shift && !s.num;
    var hold = function (e) { if (e && e.preventDefault) e.preventDefault(); };
    var keyStyle = { flex: '0 0 32px', height: 42, border: 0, borderRadius: 5, background: '#FFFFFF', boxShadow: '0 1px 0 #898A8D', font: 'inherit', fontSize: 22, color: '#000000', padding: 0, cursor: 'pointer' };
    var grayKey = Object.assign({}, keyStyle, { background: '#ABB0BA' });
    function type(ch) { var c = caps ? ch.toUpperCase() : ch; if (p.onKey) p.onKey(c); if (s.shift) set({ shift: false, num: s.num }); }
    function row(chars, key) {
      return h('div', { key: key, style: { display: 'flex', gap: 6, justifyContent: 'center', alignItems: 'center' } },
        key === 'r3' ? h('button', { type: 'button', className: 'um-kk', 'aria-label': 'Shift', onMouseDown: hold, onClick: function () { set({ shift: !s.shift, num: s.num }); }, style: Object.assign({}, grayKey, { flex: '0 0 42px', marginRight: 8, fontSize: 17, background: caps ? '#FFFFFF' : '#ABB0BA' }) }, s.num ? '#+=' : '⇧') : null,
        chars.split('').map(function (c) { return h('button', { key: c, type: 'button', className: 'um-kk', onMouseDown: hold, onClick: function () { type(c); }, style: keyStyle }, caps ? c.toUpperCase() : c); }),
        key === 'r3' ? h('button', { type: 'button', className: 'um-kk', 'aria-label': 'Delete', onMouseDown: hold, onClick: function () { if (p.onDelete) p.onDelete(); }, style: Object.assign({}, grayKey, { flex: '0 0 42px', marginLeft: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }) },
          h('svg', { width: 23, height: 17, viewBox: '0 0 23 17', 'aria-hidden': true }, h('path', { d: 'M7.3 1h13.2A1.5 1.5 0 0 1 22 2.5v12a1.5 1.5 0 0 1-1.5 1.5H7.3L1 8.5z', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinejoin: 'round' }), h('path', { d: 'm11 5.5 6 6m0-6-6 6', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }))) : null);
    }
    var rows = s.num ? N : L;
    var sugs = (p.suggestions || []).slice(0, 3);
    while (sugs.length < 3) sugs.push('');
    var ret = p.returnLabel || 'return';
    var primary = p.returnPrimary != null ? p.returnPrimary : ret !== 'return';
    return h('div', { className: 'um-kb', role: 'group', 'aria-label': 'Keyboard', onMouseDown: hold, style: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 336, zIndex: p.zIndex || 76, boxSizing: 'border-box', padding: '6px 3px 0', display: 'flex', flexDirection: 'column', gap: 12, background: '#D1D4DA', fontFamily: '-apple-system, Inter, sans-serif', color: '#000000', userSelect: 'none' } },
      h('div', { style: { display: 'flex', height: 36, margin: '0 -3px -2px', alignItems: 'center' } }, sugs.map(function (label, i) {
        return h('button', { key: i, type: 'button', className: 'um-kk', onMouseDown: hold, onClick: function () { if (label && p.onSuggestion) p.onSuggestion(label); }, style: { flex: '1 1 0', height: 36, border: 0, borderLeft: i ? '1px solid #B5B8BE' : 0, background: 'none', font: 'inherit', fontSize: 16, color: '#000000', cursor: 'pointer', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, label);
      })),
      row(rows[0], 'r1'), row(rows[1], 'r2'), row(rows[2], 'r3'),
      h('div', { style: { display: 'flex', gap: 6 } },
        h('button', { type: 'button', className: 'um-kk', onMouseDown: hold, onClick: function () { set({ shift: s.shift, num: !s.num }); }, style: Object.assign({}, grayKey, { flex: '0 0 88px', fontSize: 16 }) }, s.num ? 'ABC' : '123'),
        h('button', { type: 'button', className: 'um-kk', onMouseDown: hold, onClick: function () { if (p.onKey) p.onKey(' '); }, style: Object.assign({}, keyStyle, { flex: '1 1 auto', fontSize: 16 }) }, 'space'),
        h('button', { type: 'button', className: 'um-kk', onMouseDown: hold, onClick: function () { if (p.onReturn) p.onReturn(); }, style: Object.assign({}, keyStyle, { flex: '0 0 88px', fontSize: 16, fontWeight: 500, background: primary ? T.brand : '#ABB0BA', color: primary ? '#FFFFFF' : '#000000' }) }, ret)),
      h('div', { 'aria-hidden': true, style: { display: 'flex', justifyContent: 'space-between', padding: '4px 24px 0', color: '#4B4F57' } },
        h('svg', { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }, h('circle', { cx: 12, cy: 12, r: 9.5 }), h('path', { d: 'M8 14.5c1 1.3 2.4 2 4 2s3-.7 4-2' }), h('circle', { cx: 9, cy: 10, r: 0.6, fill: 'currentColor' }), h('circle', { cx: 15, cy: 10, r: 0.6, fill: 'currentColor' })),
        h('svg', { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }, h('rect', { x: 9, y: 3, width: 6, height: 11, rx: 3 }), h('path', { d: 'M6 11a6 6 0 0 0 12 0M12 17v4' }))));
  }

  /* Leave motion — a card or row that goes away (answered, declined, removed) fades out, then its space closes so what's
     below slides up instead of jumping. Add the class, wait LEAVE.ms, then remove it from the data. Instant with reduced motion. */
  var LEAVE = { ms: 300, card: 'um-leave', row: 'um-leave-row' };

  // Styles for DateRangeField, DateRangeSheet, Keyboard and the leave motion (injected once).
  if (typeof document !== 'undefined' && !document.getElementById('um-mobile-css-2')) {
    var st2 = document.createElement('style'); st2.id = 'um-mobile-css-2';
    st2.textContent = '.um-range-field button{justify-content:flex-start !important}'
      + '.um-chip button{width:100%;min-height:44px;padding-left:8px !important;padding-right:8px !important}'
      + '.um-range-cal [role=application]{width:100%}.um-range-cal [role=application]>.flex-col{width:100%;padding:0 16px !important;gap:8px !important}'
      + '.um-range-cal .md\\:hidden{display:none !important}.um-range-cal table{width:100% !important}.um-range-cal th>div{width:100% !important;font-size:14px}'
      + '.um-range-cal td [role=button]{width:100% !important;height:48px !important;cursor:pointer}.um-range-cal td [role=button]>div{width:44px !important;height:44px !important;margin:2px auto;font-size:16px !important}'
      + '.um-range-cal [slot=previous],.um-range-cal [slot=next]{width:44px !important;height:44px !important}.um-range-cal header h2{font-size:16px !important;line-height:24px}'
      + '.um-range-cal [data-today]>div>div{display:none !important}.um-range-cal [data-today]:not([data-selected])>div{background:transparent !important;font-weight:400 !important}'
      + '.um-kk{transition:background-color 60ms linear}.um-kk:active{background:#B9BDC6 !important}@keyframes um-kb-up{from{transform:translateY(100%)}to{transform:translateY(0)}}.um-kb{animation:um-kb-up 220ms cubic-bezier(.2,.8,.2,1)}'
      + '@keyframes um-leave{0%{opacity:1;max-height:var(--um-leave-h,200px)}60%{opacity:0;max-height:var(--um-leave-h,200px)}100%{opacity:0;max-height:0;min-height:0;padding-top:0;padding-bottom:0;margin-bottom:calc(-1 * var(--um-leave-gap,16px))}}'
      + '.um-leave,.um-leave-row{animation:um-leave 300ms ease forwards;overflow:hidden;pointer-events:none}.um-leave-row{--um-leave-gap:0px}'
      + '@media (prefers-reduced-motion: reduce){.um-kb,.um-leave,.um-leave-row{animation:none}}';
    document.head.appendChild(st2);
  }

    // Done-pulse keyframes for ScanSheet (injected once).
  if (typeof document !== 'undefined' && !document.getElementById('um-mobile-css')) {
    var st = document.createElement('style'); st.id = 'um-mobile-css';
    st.textContent = '@keyframes um-done-breathe{from{box-shadow:0 0 0 0 rgba(23,178,106,.45)}to{box-shadow:0 0 0 7px rgba(23,178,106,.18)}}.um-done-pulse{animation:um-done-breathe 650ms ease-in-out infinite alternate}.um-fullw button{width:100% !important}@keyframes um-sheet-up{from{transform:translateY(100%)}to{transform:none}}@keyframes um-fade-in{from{opacity:0}to{opacity:1}}.um-sheet{animation:um-sheet-up 280ms cubic-bezier(.32,.72,0,1) both}.um-sheet-body>*{flex:1 0 auto;display:flex;flex-direction:column}.um-sheet-body>*:not(:has(.um-sheet-footer)){padding-bottom:34px}.um-sheet-footer{margin:0;position:absolute;left:0;right:0;bottom:0;z-index:1;display:flex;flex-direction:column;gap:12px;padding:12px 20px 34px;background:var(--color-bg-primary,#fff);border-top:1px solid var(--color-border-secondary,#e9eaeb)}.um-sheet-footer>*{width:100%}.um-sheet-footer button{width:100%}.um-sheet-scrim{animation:um-fade-in 200ms ease-out both}@media (prefers-reduced-motion: reduce){.um-done-pulse,.um-sheet,.um-sheet-scrim{animation:none}}';
    document.head.appendChild(st);
  }

  window.UntitledMobile = { BottomSheet: BottomSheet, Toast: Toast, DarkToast: DarkToast, CameraControls: CameraControls, PhotoTile: PhotoTile, ActionSheetRow: ActionSheetRow,
    GroupBand: GroupBand, StepHeader: StepHeader, PersonCard: PersonCard, OptionRow: OptionRow, ScanSheet: ScanSheet, CameraFallback: CameraFallback, PrintAction: PrintAction, ItemTile: ItemTile, DateRangeField: DateRangeField, DateRangeSheet: DateRangeSheet, Keyboard: Keyboard, leave: LEAVE, rangeText: rangeText,
    status: { DateRangeField: 'Draft', DateRangeSheet: 'Draft', Keyboard: 'Draft', ItemTile: 'Draft', BottomSheet: 'Draft', Toast: 'Draft', DarkToast: 'Draft', CameraControls: 'Draft', PhotoTile: 'Draft', ActionSheetRow: 'Draft', GroupBand: 'Draft', StepHeader: 'Draft', PersonCard: 'Draft', OptionRow: 'Draft', ScanSheet: 'Draft', CameraFallback: 'Draft', PrintAction: 'Draft' } };
})();
