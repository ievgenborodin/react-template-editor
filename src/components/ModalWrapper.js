import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import Grow from '@mui/material/Grow'

const titleStyle = {
    textAlign: 'center',
    paddingTop: '1.5rem',
    maxWidth: '24rem',
    margin: '0'
}

const baseContentStyle = {
    textAlign: 'center',
    width: '100%',
    maxWidth: '24rem'
}

const basePaperStyle = {
    margin: '48px auto',
    maxWidth: '24rem'
}

export default function EditorModal({ open, title, customProps = {}, onClose, children }) {
    const paperStyle = customProps.paperProps
        ? { ...basePaperStyle, ...customProps.paperProps }
        : basePaperStyle
    const contentStyle = customProps.contentStyle
        ? { ...baseContentStyle, ...customProps.contentStyle }
        : baseContentStyle

    return (
        <Dialog
            open={open}
            onClose={onClose}
            scroll="body"
            slots={{ transition: Grow }}
            slotProps={{ paper: { sx: paperStyle } }}
            sx={customProps.rootStyle || undefined}
            aria-labelledby="scroll-dialog-title"
        >
            {title ? <h2 id="scroll-dialog-title" style={titleStyle}>{title}</h2> : null}
            <DialogContent sx={contentStyle}>
                {open ? children : null}
            </DialogContent>
        </Dialog>
    )
}
