import { HeightHelper, CellWrap, RenderedCellWrap, RenderedCellImage, RenderedLabel, RenderedTextCellWrap, RenderedTextLine, TextColumn } from './Styled';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function CellRenderer({
  cell,
  openCell,
  ic,
  ir,
  is,
  modifyCell
}) {
  return /*#__PURE__*/_jsx(CellWrap, {
    padding: cell.params && cell.params.padding,
    children: /*#__PURE__*/_jsx("div", {
      onClick: event => openCell(event, ic, ir, is, modifyCell),
      children: renderContent(cell)
    })
  });
}
function renderContent(cell) {
  const params = cell.params || {};
  if (cell.type === 'image') return /*#__PURE__*/_jsx(ImageCell, {
    ...params
  });
  if (cell.type === 'video') return /*#__PURE__*/_jsx(VideoCell, {
    ...params
  });
  return /*#__PURE__*/_jsx(TextCell, {
    ...params
  });
}
function ImageCell(props) {
  const ratioParts = String(props.ratio || '1:1').split(':');
  const height = 100 * ratioParts[1] / ratioParts[0];
  const align = props.align === 'center' ? 'none' : props.align;
  return /*#__PURE__*/_jsxs(RenderedCellWrap, {
    ...props,
    children: [/*#__PURE__*/_jsx(HeightHelper, {
      ...props,
      height: height,
      children: /*#__PURE__*/_jsx("span", {})
    }), /*#__PURE__*/_jsx("div", {
      children: /*#__PURE__*/_jsx(RenderedCellImage, {
        ...props,
        align: align,
        children: /*#__PURE__*/_jsx(RenderedLabel, {
          children: props.label || ''
        })
      })
    })]
  });
}
function TextCell(props) {
  const align = props.align === 'center' ? 'none' : props.align;
  const columns = Number(props.columns) || 1;
  const lines = Number(props.lines) || 1;
  const columnSize = 100 / columns;
  return /*#__PURE__*/_jsx(RenderedTextCellWrap, {
    ...props,
    children: Array.from({
      length: columns
    }, (_, columnIndex) => /*#__PURE__*/_jsx(TextColumn, {
      width: columnSize,
      children: Array.from({
        length: lines
      }, (_, lineIndex) => /*#__PURE__*/_jsx(RenderedTextLine, {
        ...props,
        align: align,
        children: /*#__PURE__*/_jsx("div", {})
      }, `column-${columnIndex}-line-${lineIndex}`))
    }, `column-${columnIndex}`))
  });
}
function VideoCell(props) {
  const ratioParts = String(props.ratio || '1:1').split(':');
  const height = 100 * ratioParts[1] / ratioParts[0];
  const align = props.align === 'center' ? 'none' : props.align;
  return /*#__PURE__*/_jsxs(RenderedCellWrap, {
    ...props,
    children: [/*#__PURE__*/_jsx(HeightHelper, {
      ...props,
      height: height,
      children: /*#__PURE__*/_jsx("span", {})
    }), /*#__PURE__*/_jsx("div", {
      children: /*#__PURE__*/_jsx(RenderedCellImage, {
        ...props,
        align: align,
        children: /*#__PURE__*/_jsx(RenderedLabel, {
          children: "VIDEO"
        })
      })
    })]
  });
}