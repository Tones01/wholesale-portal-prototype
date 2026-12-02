/* @ds-bundle: {"format":3,"namespace":"OpenFieldsDesignSystem_f61653","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"ICON_NAMES","sourcePath":"components/core/Icon.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"Logo","sourcePath":"components/core/Logo.jsx"},{"name":"Stat","sourcePath":"components/core/Stat.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"495ee84a2123","components/core/Button.jsx":"6fc3d8a63dc4","components/core/Card.jsx":"5f4ec79da335","components/core/Icon.jsx":"1a0acdadda92","components/core/Logo.jsx":"993297c93be6","components/core/Stat.jsx":"00b2edfa244c","components/forms/Input.jsx":"f723677ff36f","components/forms/Select.jsx":"a5369443a6b2"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.OpenFieldsDesignSystem_f61653 = window.OpenFieldsDesignSystem_f61653 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Open Fields badge — a small status or category label.
 * `soft` (tinted) or `solid` fill, in any brand tone. Pill shape.
 */

const TONES = {
  forest: {
    soft: ['var(--ivory-200)', 'var(--forest)'],
    solid: ['var(--forest)', 'var(--ivory)']
  },
  sage: {
    soft: ['var(--sage-200)', 'var(--forest)'],
    solid: ['var(--sage)', 'var(--forest)']
  },
  dusty: {
    soft: ['var(--dusty-200)', 'var(--forest)'],
    solid: ['var(--dusty-blue)', 'var(--forest)']
  },
  ochre: {
    soft: ['var(--ochre-100)', 'var(--ochre-600)'],
    solid: ['var(--ochre)', 'var(--forest)']
  },
  positive: {
    soft: ['#E4EDE4', 'var(--status-positive)'],
    solid: ['var(--status-positive)', 'var(--ivory)']
  },
  neutral: {
    soft: ['var(--ivory-200)', 'var(--text-muted)'],
    solid: ['var(--charcoal)', 'var(--ivory)']
  }
};
function Badge({
  children,
  tone = 'forest',
  variant = 'soft',
  dot = false,
  style,
  ...rest
}) {
  const pair = (TONES[tone] || TONES.forest)[variant] || TONES.forest.soft;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      background: pair[0],
      color: pair[1],
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      lineHeight: 1,
      letterSpacing: '0.02em',
      padding: '5px 11px',
      borderRadius: 'var(--radius-pill)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), dot ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: 'currentColor',
      flex: 'none'
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Open Fields button. Primary (Forest), Secondary (outline), Accent (Ochre — sparingly),
 * and Ghost. Medium weight label, modest radius, calm transitions.
 */
const SIZES = {
  sm: {
    padding: '8px 14px',
    fontSize: 14,
    gap: 7,
    icon: 16
  },
  md: {
    padding: '12px 22px',
    fontSize: 15,
    gap: 8,
    icon: 18
  },
  lg: {
    padding: '16px 28px',
    fontSize: 17,
    gap: 10,
    icon: 20
  }
};
function palette(variant, hover, active) {
  switch (variant) {
    case 'secondary':
      return {
        background: hover ? 'var(--ivory-200)' : 'transparent',
        color: 'var(--forest)',
        border: '1.5px solid var(--forest)',
        boxShadow: 'none'
      };
    case 'accent':
      return {
        background: active ? 'var(--ochre-600)' : hover ? 'var(--btn-accent-bg-hover)' : 'var(--ochre)',
        color: 'var(--forest)',
        border: '1.5px solid transparent',
        boxShadow: 'none'
      };
    case 'ghost':
      return {
        background: hover ? 'var(--ivory-200)' : 'transparent',
        color: 'var(--forest)',
        border: '1.5px solid transparent',
        boxShadow: 'none'
      };
    case 'primary':
    default:
      return {
        background: active ? 'var(--forest-900)' : hover ? 'var(--forest-700)' : 'var(--forest)',
        color: 'var(--ivory)',
        border: '1.5px solid transparent',
        boxShadow: 'none'
      };
  }
}
function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  fullWidth = false,
  disabled = false,
  style,
  onMouseEnter,
  onMouseLeave,
  onMouseDown,
  onMouseUp,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);
  const sz = SIZES[size] || SIZES.md;
  const pal = palette(variant, hover && !disabled, active && !disabled);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    onMouseEnter: e => {
      setHover(true);
      onMouseEnter && onMouseEnter(e);
    },
    onMouseLeave: e => {
      setHover(false);
      setActive(false);
      onMouseLeave && onMouseLeave(e);
    },
    onMouseDown: e => {
      setActive(true);
      onMouseDown && onMouseDown(e);
    },
    onMouseUp: e => {
      setActive(false);
      onMouseUp && onMouseUp(e);
    },
    style: {
      display: fullWidth ? 'flex' : 'inline-flex',
      width: fullWidth ? '100%' : undefined,
      alignItems: 'center',
      justifyContent: 'center',
      gap: sz.gap,
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: sz.fontSize,
      lineHeight: 1,
      letterSpacing: '0.01em',
      padding: sz.padding,
      borderRadius: 'var(--radius-md)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      transition: 'background 200ms cubic-bezier(0.22,0.61,0.36,1), transform 120ms',
      transform: active && !disabled ? 'translateY(0.5px)' : 'none',
      whiteSpace: 'nowrap',
      ...pal,
      ...style
    }
  }, rest), iconLeft ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flex: 'none'
    }
  }, iconLeft) : null, children, iconRight ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flex: 'none'
    }
  }, iconRight) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Open Fields card — a panel with thin border, generous padding, modest radius.
 * Surfaces drawn from the palette. Shadows stay soft (guide: avoid heavy shadows).
 */
const SURFACES = {
  raised: {
    background: 'var(--white)',
    color: 'var(--text-body)',
    border: '1px solid var(--border-hairline)'
  },
  ivory: {
    background: 'var(--ivory-200)',
    color: 'var(--text-body)',
    border: '1px solid var(--border-hairline)'
  },
  sage: {
    background: 'var(--sage)',
    color: 'var(--forest)',
    border: '1px solid var(--sage-600)'
  },
  dusty: {
    background: 'var(--dusty-blue)',
    color: 'var(--forest)',
    border: '1px solid var(--dusty-600)'
  },
  forest: {
    background: 'var(--forest)',
    color: 'var(--ivory)',
    border: '1px solid var(--forest)'
  }
};
function Card({
  children,
  surface = 'raised',
  interactive = false,
  bracket = false,
  padding,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const s = SURFACES[surface] || SURFACES.raised;
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => interactive && setHover(true),
    onMouseLeave: () => interactive && setHover(false),
    style: {
      position: 'relative',
      borderRadius: 'var(--radius-lg)',
      padding: padding != null ? padding : 'var(--space-5)',
      transition: 'box-shadow 200ms cubic-bezier(0.22,0.61,0.36,1), transform 200ms',
      boxShadow: interactive ? hover ? 'var(--shadow-md)' : 'var(--shadow-sm)' : 'none',
      transform: interactive && hover ? 'translateY(-2px)' : 'none',
      cursor: interactive ? 'pointer' : 'default',
      ...s,
      ...style
    }
  }, rest), bracket ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": true,
    style: {
      position: 'absolute',
      top: 14,
      left: 14,
      width: 14,
      height: 14,
      borderTop: '2px solid var(--ochre)',
      borderLeft: '2px solid var(--ochre)'
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Open Fields custom line-icon set, drawn on a Lucide base.
 * Monochrome — colour follows CSS `color` (currentColor). 1.6px optical stroke,
 * round caps & joins. One <Icon> renders any glyph in the brand set.
 */

// viewBox + raw inner SVG markup for each brand glyph.
const ICONS = {
  handshake: {
    vb: '0 0 21 21.57',
    d: '<circle cx="10.62" cy="5.62" r="5.62"></circle><path d="M9.5,16.95l2,2c.83.83,2.17.83,3,0,.83-.83.83-2.17,0-3"></path><path d="M12.5,13.95l2.5,2.5c.83.83,2.17.83,3,0,.83-.83.83-2.17,0-3l-3.88-3.88c-1.17-1.17-3.07-1.17-4.24,0l-.88.88c-.83.83-2.17.83-3,0-.83-.83-.83-2.17,0-3l2.81-2.81c1.88-1.87,4.78-2.23,7.06-.87l.47.28c.43.26.93.35,1.42.25l1.74-.35"></path><path d="M19.5,2.95l1,11h-2"></path><path d="M1.5,2.95L.5,13.95l6.5,6.5c.83.83,2.17.83,3,0s.83-2.17,0-3"></path><path d="M1.5,3.95h8"></path>'
  },
  truck: {
    vb: '0 0 24.63 17.89',
    d: '<rect width="12.04" height="10.74" rx=".7" ry=".7"></rect><path d="M15.13,3.39v5c0,.55.45,1,1,1h6.1c.27,0,.52.11.71.3l.9.91c.18.19.29.44.29.7v3.09c0,.55-.45,1-1,1h-3"></path><path d="M7.13,15.39h-2c-.55,0-1-.45-1-1V5.39c0-1.1.9-2,2-2h12c1.1,0,2.1.8,2.4,1.8l1.18,4.2"></path><path d="M11.13,15.39h5"></path><circle cx="18.13" cy="15.39" r="2"></circle><circle cx="9.13" cy="15.39" r="2"></circle>'
  },
  barcode: {
    vb: '0 0 20.93 19',
    d: '<path d="M8.87.63C3.97.63,0,4.6,0,9.5s3.97,8.87,8.87,8.87V.63Z"></path><path d="M2.43,4.5v-2c0-1.1.9-2,2-2h2"></path><path d="M16.43.5h2c1.1,0,2,.9,2,2v2"></path><path d="M20.43,14.5v2c0,1.1-.9,2-2,2h-2"></path><path d="M6.43,18.5h-2c-1.1,0-2-.9-2-2v-2"></path><path d="M7.43,4.5v10"></path><path d="M11.43,4.5v10"></path><path d="M16.43,4.5v10"></path>'
  },
  chart: {
    vb: '0 0 22.54 19.48',
    d: '<rect x="10.5" width="12.04" height="10.74" rx=".7" ry=".7"></rect><path d="M10.5,13.98v5"></path><path d="M14.5,12.62v6.36"></path><path d="M18.5,8.63v10.34"></path><path d="M20.5.98l-8.65,8.65c-.2.2-.51.2-.71,0,0,0,0,0,0,0l-3.29-3.29c-.2-.2-.51-.2-.71,0L.5,12.98"></path><path d="M2.5,16.44v2.54"></path><path d="M6.5,12.63v6.34"></path>'
  },
  clipboard: {
    vb: '0 0 18.92 21.02',
    d: '<path d="M8.87,3.29C3.97,3.29,0,7.26,0,12.15s3.97,8.87,8.87,8.87V3.29Z"></path><rect x="6.42" y=".5" width="8" height="4" rx="1" ry="1"></rect><path d="M14.42,2.5h2c1.1,0,2,.9,2,2v14c0,1.1-.9,2-2,2H4.42c-1.1,0-2-.9-2-2V4.5c0-1.1.9-2,2-2h2"></path><path d="M10.42,9.5h4"></path><path d="M10.42,14.5h4"></path><path d="M6.42,9.5h.01"></path><path d="M6.42,14.5h.01"></path>'
  },
  cycle: {
    vb: '0 0 20.73 22.08',
    d: '<circle cx="15.12" cy="16.47" r="5.62"></circle><path d="M.5,9.5C.5,4.53,4.53.5,9.5.5c2.52,0,4.93.99,6.74,2.74l2.26,2.26"></path><path d="M18.5.5v5h-5"></path><path d="M18.5,9.5c0,4.97-4.03,9-9,9h0c-2.52,0-4.93-.99-6.74-2.74l-2.26-2.26"></path><path d="M5.5,13.5H.5v5"></path>'
  },
  location: {
    vb: '0 0 16.75 20.08',
    d: '<rect x="4.2" y="8.84" width="12.04" height="10.74" rx=".7" ry=".7"></rect><path d="M16.25,8.13c0,4.76-5.45,9.72-7.28,11.26-.35.26-.83.26-1.18,0-1.83-1.53-7.28-6.49-7.28-11.26C.5,3.92,4.03.5,8.37.5s7.87,3.42,7.87,7.63"></path><circle cx="8.25" cy="8.5" r="3"></circle>'
  },
  store: {
    vb: '0 0 21.92 21.87',
    d: '<rect y="11.13" width="12.04" height="10.74" rx=".7" ry=".7"></rect><path d="M14.41,19.5v-5c0-.55-.45-1-1-1h-4c-.55,0-1,.45-1,1v5"></path><path d="M17.19,8.81c-.43-.41-1.12-.41-1.55,0-.97.92-2.49.92-3.45,0-.43-.41-1.12-.41-1.55,0-.97.92-2.49.92-3.45,0-.43-.41-1.12-.41-1.55,0-1,.95-2.58.92-3.53-.08-.82-.86-.92-2.19-.24-3.17L4.76,1.38c.37-.55.99-.88,1.66-.88h10c.66,0,1.28.33,1.65.87l2.9,4.19c.79,1.13.52,2.69-.61,3.48-.98.69-2.31.59-3.17-.24"></path><path d="M3.41,9.45v8.05c0,1.1.9,2,2,2h12c1.1,0,2-.9,2-2v-8.05"></path>'
  },
  warehouse: {
    vb: '0 0 23.9 20',
    d: '<circle cx="18.24" cy="7.24" r="5.66"></circle><path d="M16.5,19.5v-11c0-.55-.45-1-1-1H5.5c-.55,0-1,.45-1,1v11"></path><path d="M20.5,17.5c0,1.1-.9,2-2,2H2.5c-1.1,0-2-.9-2-2V6.5c0-.77.44-1.47,1.13-1.8L9.58.72c.58-.3,1.26-.3,1.84,0l7.95,3.97c.69.33,1.13,1.03,1.13,1.8v11Z"></path><path d="M4.5,11.5h12"></path><path d="M4.5,15.5h12"></path>'
  }
};
const ICON_NAMES = Object.keys(ICONS);
function Icon({
  name,
  size = 24,
  strokeWidth = 1.6,
  style,
  ...rest
}) {
  const def = ICONS[name];
  if (!def) return null;
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: def.vb,
    width: size,
    height: size,
    role: "img",
    "aria-hidden": rest['aria-label'] ? undefined : true,
    style: {
      display: 'block',
      flex: 'none',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: def.d
    }
  }, rest));
}
Object.assign(__ds_scope, { ICON_NAMES, Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Open Fields Distribution logo lockups. The mark is [ ○ ] — producers,
 * Open Fields, retailers. Colour follows the `tone` prop (single colour only;
 * never multi-colour the mark). Inlined SVG — no external asset needed.
 */

const MARKS = {
  "primary": {
    "vb": "0 0 345.76 51.24",
    "inner": "<g> <g> <path d=\"M102.46,13.46c0-8.32,4.98-13.46,12.92-13.46s12.88,5.14,12.88,13.46-4.98,13.5-12.88,13.5-12.92-5.06-12.92-13.5ZM122.02,13.46c0-5.25-2.26-8.44-6.63-8.44s-6.67,3.18-6.67,8.44,2.3,8.36,6.67,8.36,6.63-3.11,6.63-8.36Z\"></path> <path d=\"M133.51,26.46V.46h9.82c6.25,0,10.35,2.76,10.35,8.51s-4.14,8.7-10.31,8.7h-3.68v8.78h-6.17ZM142.87,12.81c2.76,0,4.56-1.23,4.56-3.83,0-2.8-1.92-3.68-4.99-3.68h-2.76v7.52h3.18Z\"></path> <path d=\"M158.82,26.46V.46h16.14v4.91h-9.97v5.6h9.24v4.64h-9.24v5.87h10.62v4.98h-16.8Z\"></path> <path d=\"M197.39,26.46l-10.43-16.37v16.37h-6.17V.46h6.33l10.62,16.8V.46h6.17v26h-6.52Z\"></path> <path d=\"M220.2,26.46V.46h15.99v4.91h-9.82v5.83h9.05v4.87h-9.05v10.39h-6.17Z\"></path> <path d=\"M241.32,26.46V.46h6.17v26h-6.17Z\"></path> <path d=\"M253.7,26.46V.46h16.14v4.91h-9.97v5.6h9.24v4.64h-9.24v5.87h10.62v4.98h-16.8Z\"></path> <path d=\"M275.67,26.46V.46h6.17v21.01h10.39v4.98h-16.57Z\"></path> <path d=\"M296.37,26.46V.46h9.74c8.7,0,13.84,5.37,13.84,12.81s-5.14,13.19-13.69,13.19h-9.89ZM306.11,21.44c5.02,0,7.59-3.6,7.59-8.17s-2.65-7.98-7.75-7.98h-3.57v16.14h3.72Z\"></path> <path d=\"M339.39,8.67c-.27-3.34-2.72-4.1-4.75-4.1s-3.95.69-3.95,2.53c0,5.29,15.07,1.96,15.07,11.66,0,4.56-3.45,8.21-11.12,8.21-3.07,0-10.66-.96-11-9.2h6.1c.15,3.49,2.95,4.52,5.56,4.52,2.22,0,4.14-.84,4.14-2.61,0-5.48-15.07-1.65-15.07-12.04,0-5.44,5.25-7.63,11.01-7.63,3.41,0,9.85,1.42,10.2,8.67h-6.17Z\"></path> <g> <path d=\"M104.18,46.5v-12.73h4.31c3.87,0,6.23,2.66,6.23,6.29s-2.36,6.44-6.23,6.44h-4.31ZM108.44,45.41c3.26,0,4.98-2.43,4.98-5.35s-1.74-5.21-5-5.21h-3.01v10.56h3.03Z\"></path> <path d=\"M121.32,46.5v-12.73h1.23v12.73h-1.23Z\"></path> <path d=\"M137.04,37.15c-.13-2.2-1.95-2.55-3.33-2.55-1.53,0-3.05.61-3.05,2.24,0,3.81,7.69,1.48,7.69,6.34,0,2.09-1.67,3.55-4.68,3.55-1.26,0-4.52-.38-4.7-3.83h1.25c.08,2.13,1.76,2.78,3.49,2.78,1.92,0,3.39-.63,3.39-2.41,0-3.87-7.69-1.48-7.69-6.36,0-2.32,2.24-3.32,4.35-3.32,1.46,0,4.33.42,4.49,3.56h-1.21Z\"></path> <path d=\"M147.47,46.5v-11.69h-4.33v-1.04h9.89v1.04h-4.33v11.69h-1.23Z\"></path> <path d=\"M166.26,46.5l-2.8-5.46h-3.3v5.46h-1.23v-12.73h4.14c2.7,0,4.37,1.21,4.37,3.53,0,1.76-1.09,3.09-2.78,3.53l2.91,5.67h-1.32ZM163.19,40.01c1.78,0,2.97-.92,2.97-2.7,0-1.63-1.04-2.45-3.05-2.45h-2.95v5.16h3.03Z\"></path> <path d=\"M173.97,46.5v-12.73h1.23v12.73h-1.23Z\"></path> <path d=\"M182.48,46.5v-12.73h3.62c2.97,0,4.7.9,4.7,3.14,0,1.65-1,2.68-2.63,2.95,1.76.21,2.99,1.38,2.99,3.09,0,1.88-1.34,3.55-4.16,3.55h-4.52ZM186,39.43c2.13,0,3.55-.61,3.55-2.43s-1.55-2.24-3.64-2.24h-2.2v4.68h2.3ZM186.73,45.51c1.99,0,3.1-.92,3.1-2.59s-1.38-2.55-3.83-2.55h-2.3v5.14h3.03Z\"></path> <path d=\"M205.96,33.78h1.19v8.28c0,3.09-1.97,4.68-4.81,4.68s-4.81-1.59-4.81-4.68v-8.28h1.23v8.26c0,2.41,1.46,3.58,3.58,3.58,2.24,0,3.62-1.17,3.62-3.58v-8.26Z\"></path> <path d=\"M217.23,46.5v-11.69h-4.33v-1.04h9.89v1.04h-4.33v11.69h-1.23Z\"></path> <path d=\"M228.7,46.5v-12.73h1.23v12.73h-1.23Z\"></path> <path d=\"M236.64,40.16c0-4.06,2.24-6.57,5.83-6.57s5.85,2.51,5.85,6.57-2.24,6.57-5.85,6.57-5.83-2.49-5.83-6.57ZM247.02,40.16c0-3.43-1.55-5.5-4.56-5.5s-4.54,2.07-4.54,5.5,1.55,5.48,4.54,5.48,4.56-2.05,4.56-5.48Z\"></path> <path d=\"M263.44,46.5l-7.19-10.9v10.9h-1.23v-12.73h1.44l7.28,11.13v-11.13h1.23v12.73h-1.53Z\"></path> </g> </g> <g> <path d=\"M22.9,11.58v-4.43H.53c-.29,0-.53.24-.53.53v35.87c0,.29.24.53.53.53h22.37v-4.43H4.43V11.64s.02-.05.05-.05h18.42Z\"></path> <circle cx=\"41.49\" cy=\"25.62\" r=\"14.78\"></circle> <path d=\"M60.07,39.66v4.43h22.37c.29,0,.53-.24.53-.53V7.68c0-.29-.24-.53-.53-.53h-22.37v4.43h18.47v28.02s-.02.05-.05.05h-18.42Z\"></path> </g> </g>"
  },
  "stacked": {
    "vb": "0 0 243.29 95.18",
    "inner": "<g> <g> <g> <path d=\"M0,57.4c0-8.32,4.98-13.46,12.92-13.46s12.88,5.14,12.88,13.46-4.98,13.5-12.88,13.5S0,65.84,0,57.4ZM19.56,57.4c0-5.25-2.26-8.44-6.63-8.44s-6.67,3.18-6.67,8.44,2.3,8.36,6.67,8.36,6.63-3.11,6.63-8.36Z\"></path> <path d=\"M31.05,70.4v-26h9.82c6.25,0,10.35,2.76,10.35,8.51s-4.14,8.7-10.31,8.7h-3.68v8.78h-6.17ZM40.41,56.75c2.76,0,4.56-1.23,4.56-3.83,0-2.8-1.92-3.68-4.99-3.68h-2.76v7.52h3.18Z\"></path> <path d=\"M56.36,70.4v-26h16.14v4.91h-9.97v5.6h9.24v4.64h-9.24v5.87h10.62v4.98h-16.8Z\"></path> <path d=\"M94.93,70.4l-10.43-16.37v16.37h-6.17v-26h6.33l10.62,16.8v-16.8h6.17v26h-6.52Z\"></path> <path d=\"M117.74,70.4v-26h15.99v4.91h-9.82v5.83h9.05v4.87h-9.05v10.39h-6.17Z\"></path> <path d=\"M138.86,70.4v-26h6.17v26h-6.17Z\"></path> <path d=\"M151.24,70.4v-26h16.14v4.91h-9.97v5.6h9.24v4.64h-9.24v5.87h10.62v4.98h-16.8Z\"></path> <path d=\"M173.21,70.4v-26h6.17v21.01h10.39v4.98h-16.57Z\"></path> <path d=\"M193.91,70.4v-26h9.74c8.7,0,13.84,5.37,13.84,12.81s-5.14,13.19-13.69,13.19h-9.89ZM203.65,65.38c5.02,0,7.59-3.6,7.59-8.17s-2.65-7.98-7.75-7.98h-3.57v16.14h3.72Z\"></path> <path d=\"M236.93,52.61c-.27-3.34-2.72-4.1-4.75-4.1s-3.95.69-3.95,2.53c0,5.29,15.07,1.96,15.07,11.66,0,4.56-3.45,8.21-11.12,8.21-3.07,0-10.66-.96-11-9.2h6.1c.15,3.49,2.95,4.52,5.56,4.52,2.22,0,4.14-.84,4.14-2.61,0-5.48-15.07-1.65-15.07-12.04,0-5.44,5.25-7.63,11.01-7.63,3.41,0,9.85,1.42,10.2,8.67h-6.17Z\"></path> </g> <g> <path d=\"M41.25,90.44v-12.73h4.31c3.87,0,6.23,2.66,6.23,6.29s-2.36,6.44-6.23,6.44h-4.31ZM45.51,89.35c3.26,0,4.98-2.43,4.98-5.35s-1.74-5.21-5-5.21h-3.01v10.56h3.03Z\"></path> <path d=\"M58.39,90.44v-12.73h1.23v12.73h-1.23Z\"></path> <path d=\"M74.11,81.09c-.13-2.2-1.95-2.55-3.33-2.55-1.53,0-3.05.61-3.05,2.24,0,3.81,7.69,1.48,7.69,6.34,0,2.09-1.67,3.54-4.68,3.54-1.26,0-4.52-.38-4.7-3.83h1.25c.08,2.13,1.76,2.78,3.49,2.78,1.92,0,3.39-.63,3.39-2.42,0-3.87-7.69-1.48-7.69-6.36,0-2.32,2.24-3.32,4.35-3.32,1.46,0,4.33.42,4.49,3.56h-1.21Z\"></path> <path d=\"M84.54,90.44v-11.69h-4.33v-1.04h9.89v1.04h-4.33v11.69h-1.23Z\"></path> <path d=\"M103.33,90.44l-2.8-5.46h-3.3v5.46h-1.23v-12.73h4.14c2.7,0,4.37,1.21,4.37,3.53,0,1.76-1.09,3.08-2.78,3.53l2.91,5.67h-1.32ZM100.26,83.95c1.78,0,2.97-.92,2.97-2.7,0-1.63-1.04-2.45-3.05-2.45h-2.95v5.16h3.03Z\"></path> <path d=\"M111.04,90.44v-12.73h1.23v12.73h-1.23Z\"></path> <path d=\"M119.55,90.44v-12.73h3.62c2.97,0,4.7.9,4.7,3.14,0,1.65-1,2.68-2.63,2.95,1.76.21,2.99,1.38,2.99,3.08,0,1.88-1.34,3.55-4.16,3.55h-4.52ZM123.07,83.37c2.13,0,3.55-.61,3.55-2.43s-1.55-2.24-3.64-2.24h-2.2v4.68h2.3ZM123.8,89.45c1.99,0,3.1-.92,3.1-2.59s-1.38-2.55-3.83-2.55h-2.3v5.14h3.03Z\"></path> <path d=\"M143.03,77.72h1.19v8.28c0,3.08-1.97,4.68-4.81,4.68s-4.81-1.59-4.81-4.68v-8.28h1.23v8.26c0,2.42,1.46,3.58,3.58,3.58,2.24,0,3.62-1.17,3.62-3.58v-8.26Z\"></path> <path d=\"M154.3,90.44v-11.69h-4.33v-1.04h9.89v1.04h-4.33v11.69h-1.23Z\"></path> <path d=\"M165.77,90.44v-12.73h1.23v12.73h-1.23Z\"></path> <path d=\"M173.71,84.1c0-4.06,2.24-6.57,5.83-6.57s5.85,2.51,5.85,6.57-2.24,6.57-5.85,6.57-5.83-2.49-5.83-6.57ZM184.09,84.1c0-3.43-1.55-5.5-4.56-5.5s-4.54,2.07-4.54,5.5,1.55,5.48,4.54,5.48,4.56-2.05,4.56-5.48Z\"></path> <path d=\"M200.5,90.44l-7.19-10.91v10.91h-1.23v-12.73h1.44l7.28,11.13v-11.13h1.23v12.73h-1.53Z\"></path> </g> </g> <g> <path d=\"M103.06,4.43V0h-22.37c-.29,0-.53.24-.53.53v35.87c0,.29.24.53.53.53h22.37v-4.43h-18.47V4.49s.02-.05.05-.05h18.42Z\"></path> <circle cx=\"121.65\" cy=\"18.47\" r=\"14.78\"></circle> <path d=\"M140.23,32.51v4.43h22.37c.29,0,.53-.24.53-.53V.53c0-.29-.24-.53-.53-.53h-22.37v4.43h18.47v28.02s-.02.05-.05.05h-18.42Z\"></path> </g> </g>"
  },
  "icon": {
    "vb": "0 0 137.33 61.14",
    "inner": "<g> <path d=\"M37.91,7.34V0H.88c-.49,0-.88.4-.88.88v59.38c0,.49.4.88.88.88h37.02v-7.34H7.34V7.43s.04-.09.09-.09h30.48Z\"></path> <circle cx=\"68.67\" cy=\"30.57\" r=\"24.46\"></circle> <path d=\"M99.43,53.8v7.34h37.02c.49,0,.88-.4.88-.88V.88c0-.49-.4-.88-.88-.88h-37.02v7.34h30.57v46.38s-.04.09-.09.09h-30.48Z\"></path> </g>"
  }
};
const TONES = {
  forest: 'var(--forest, #0D211B)',
  ivory: 'var(--ivory, #F6F2E9)',
  charcoal: 'var(--charcoal, #272D2A)',
  current: 'currentColor'
};
function Logo({
  variant = 'primary',
  tone = 'forest',
  height,
  style,
  ...rest
}) {
  const mark = MARKS[variant] || MARKS.primary;
  const [,, w, h] = mark.vb.split(/\s+/).map(Number);
  const defaultH = variant === 'primary' ? 32 : variant === 'stacked' ? 64 : 48;
  const hh = height != null ? height : defaultH;
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: mark.vb,
    height: hh,
    width: w / h * hh,
    role: "img",
    "aria-label": "Open Fields Distribution",
    style: {
      display: 'block',
      fill: TONES[tone] || TONES.forest,
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: mark.inner
    }
  }, rest));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Open Fields stat block — a single metric with eyebrow label and optional
 * supporting note or trend. For dashboards, marketing proof points, reports.
 */

function Stat({
  value,
  label,
  note,
  icon,
  align = 'left',
  onDark = false,
  style,
  ...rest
}) {
  const strong = onDark ? 'var(--ivory)' : 'var(--forest)';
  const muted = onDark ? 'var(--text-on-dark-muted)' : 'var(--text-muted)';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      alignItems: align === 'center' ? 'center' : 'flex-start',
      textAlign: align,
      ...style
    }
  }, rest), icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ochre-600)',
      marginBottom: 2,
      display: 'flex'
    }
  }, icon) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 300,
      fontSize: 44,
      lineHeight: 1,
      letterSpacing: '-0.02em',
      color: strong
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: muted
    }
  }, label), note ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: muted,
      fontWeight: 400,
      letterSpacing: 0,
      textTransform: 'none',
      maxWidth: 240
    }
  }, note) : null);
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Stat.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Open Fields text input. Thin border, modest radius, Ochre focus ring.
 * Optional label, helper/error text, and leading icon.
 */
function Input({
  label,
  helper,
  error,
  iconLeft,
  id,
  style,
  containerStyle,
  disabled = false,
  ...rest
}) {
  const [focus, setFocus] = useState(false);
  const inputId = id || (label ? `of-input-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const borderColor = error ? 'var(--status-error)' : focus ? 'var(--forest)' : 'var(--border-hairline)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...containerStyle
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 13,
      color: 'var(--forest)'
    }
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      background: disabled ? 'var(--ivory-200)' : 'var(--white)',
      border: `1.5px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      padding: '11px 14px',
      boxShadow: focus && !error ? 'var(--ring)' : 'none',
      transition: 'border-color 160ms, box-shadow 160ms',
      opacity: disabled ? 0.6 : 1
    }
  }, iconLeft ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      color: 'var(--text-muted)',
      flex: 'none'
    }
  }, iconLeft) : null, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    disabled: disabled,
    onFocus: e => {
      setFocus(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      rest.onBlur && rest.onBlur(e);
    }
  }, rest, {
    style: {
      flex: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      color: 'var(--text-body)',
      ...style
    }
  }))), error || helper ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: error ? 'var(--status-error)' : 'var(--text-caption)'
    }
  }, error || helper) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Open Fields select — native <select> styled to match Input, with a
 * custom chevron and Ochre focus ring.
 */
function Select({
  label,
  helper,
  error,
  id,
  children,
  options,
  containerStyle,
  disabled = false,
  style,
  ...rest
}) {
  const [focus, setFocus] = useState(false);
  const selId = id || (label ? `of-select-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const borderColor = error ? 'var(--status-error)' : focus ? 'var(--forest)' : 'var(--border-hairline)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      ...containerStyle
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: selId,
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 13,
      color: 'var(--forest)'
    }
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selId,
    disabled: disabled,
    onFocus: e => {
      setFocus(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      rest.onBlur && rest.onBlur(e);
    }
  }, rest, {
    style: {
      appearance: 'none',
      WebkitAppearance: 'none',
      width: '100%',
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      color: 'var(--text-body)',
      background: disabled ? 'var(--ivory-200)' : 'var(--white)',
      border: `1.5px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      padding: '11px 38px 11px 14px',
      outline: 'none',
      boxShadow: focus && !error ? 'var(--ring)' : 'none',
      transition: 'border-color 160ms, box-shadow 160ms',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.6 : 1,
      ...style
    }
  }), options ? options.map(o => {
    const val = typeof o === 'string' ? o : o.value;
    const lbl = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: val,
      value: val
    }, lbl);
  }) : children), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": true,
    style: {
      position: 'absolute',
      right: 14,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      color: 'var(--text-muted)',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 9l6 6 6-6"
  })))), error || helper ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: error ? 'var(--status-error)' : 'var(--text-caption)'
    }
  }, error || helper) : null);
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.ICON_NAMES = __ds_scope.ICON_NAMES;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

})();
