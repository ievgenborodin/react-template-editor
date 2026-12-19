import styled from 'styled-components';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const ICONS = {
  edit: Edit,
  remove: Remove,
  close: Close,
  left: Left,
  right: Right,
  down: Down,
  reorder: Reorder,
  resize: Resize
};
export function Icon({
  name,
  className,
  onClick,
  title,
  height,
  width,
  margin,
  selected,
  active,
  left,
  right
}) {
  const Glyph = ICONS[name];
  return /*#__PURE__*/_jsx(Wrap, {
    className: className,
    onClick: onClick,
    title: title,
    $height: height,
    $width: width,
    $margin: margin,
    $selected: selected,
    $active: active,
    $left: left,
    $right: right,
    children: Glyph ? /*#__PURE__*/_jsx(Glyph, {}) : null
  });
}
const Wrap = styled.div`
    cursor: pointer;
    height: ${props => props.$height || '40px'};
    width: ${props => props.$width || '40px'};
    border-radius: 50%;
    margin: ${props => props.$margin || 'auto'};
    text-align: center;
    ${props => props.$selected ? 'background: #eee;' : null}
    ${props => props.$active ? `
        background: #555 !important;
        box-shadow: none;
    ` : null}
    display: flex;
    align-items: center;
    ${props => props.$left ? 'float: left;' : null}
    ${props => props.$right ? 'float: right;' : null}
`;
const SVG = styled.svg`
    display: block;
    margin: auto;
`;
function Edit() {
  return /*#__PURE__*/_jsxs(SVG, {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    children: [/*#__PURE__*/_jsx("path", {
      d: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
    }), /*#__PURE__*/_jsx("path", {
      d: "M0 0h24v24H0z",
      fill: "none"
    })]
  });
}
function Remove() {
  return /*#__PURE__*/_jsxs(SVG, {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    children: [/*#__PURE__*/_jsx("path", {
      d: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"
    }), /*#__PURE__*/_jsx("path", {
      fill: "none",
      d: "M0 0h24v24H0z"
    })]
  });
}
function Close() {
  return /*#__PURE__*/_jsxs(SVG, {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    children: [/*#__PURE__*/_jsx("path", {
      d: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
    }), /*#__PURE__*/_jsx("path", {
      d: "M0 0h24v24H0z",
      fill: "none"
    })]
  });
}
function Right() {
  return /*#__PURE__*/_jsxs(SVG, {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    children: [/*#__PURE__*/_jsx("path", {
      d: "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"
    }), /*#__PURE__*/_jsx("path", {
      d: "M0 0h24v24H0z",
      fill: "none"
    })]
  });
}
function Left() {
  return /*#__PURE__*/_jsxs(SVG, {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    children: [/*#__PURE__*/_jsx("path", {
      d: "M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"
    }), /*#__PURE__*/_jsx("path", {
      d: "M0 0h24v24H0z",
      fill: "none"
    })]
  });
}
function Down() {
  return /*#__PURE__*/_jsxs(SVG, {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    children: [/*#__PURE__*/_jsx("path", {
      d: "M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"
    }), /*#__PURE__*/_jsx("path", {
      d: "M0 0h24v24H0z",
      fill: "none"
    })]
  });
}
function Reorder() {
  return /*#__PURE__*/_jsxs(SVG, {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    children: [/*#__PURE__*/_jsx("path", {
      d: "M0 0h24v24H0z",
      fill: "none"
    }), /*#__PURE__*/_jsx("path", {
      d: "M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"
    })]
  });
}
function Resize() {
  return /*#__PURE__*/_jsx(SVG, {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    children: /*#__PURE__*/_jsx("path", {
      d: "M9.01 14H2v2h7.01v3L13 15l-3.99-4v3zm5.98-1v-3H22V8h-7.01V5L11 9l3.99 4z"
    })
  });
}