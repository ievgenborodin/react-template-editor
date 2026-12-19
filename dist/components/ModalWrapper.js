import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Grow from '@mui/material/Grow';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const titleStyle = {
  textAlign: 'center',
  paddingTop: '1.5rem',
  maxWidth: '24rem',
  margin: '0'
};
const baseContentStyle = {
  textAlign: 'center',
  width: '100%',
  maxWidth: '24rem'
};
const basePaperStyle = {
  margin: '48px auto',
  maxWidth: '24rem'
};
export default function EditorModal({
  open,
  title,
  customProps = {},
  onClose,
  children
}) {
  const paperStyle = customProps.paperProps ? {
    ...basePaperStyle,
    ...customProps.paperProps
  } : basePaperStyle;
  const contentStyle = customProps.contentStyle ? {
    ...baseContentStyle,
    ...customProps.contentStyle
  } : baseContentStyle;
  return /*#__PURE__*/_jsxs(Dialog, {
    open: open,
    onClose: onClose,
    scroll: "body",
    slots: {
      transition: Grow
    },
    slotProps: {
      paper: {
        sx: paperStyle
      }
    },
    sx: customProps.rootStyle || undefined,
    "aria-labelledby": "scroll-dialog-title",
    children: [title ? /*#__PURE__*/_jsx("h2", {
      id: "scroll-dialog-title",
      style: titleStyle,
      children: title
    }) : null, /*#__PURE__*/_jsx(DialogContent, {
      sx: contentStyle,
      children: open ? children : null
    })]
  });
}