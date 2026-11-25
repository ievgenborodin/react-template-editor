import { HeightHelper, CellWrap, RenderedCellWrap, RenderedCellImage,
         RenderedLabel, RenderedTextCellWrap, RenderedTextLine, TextColumn } from './Styled'

export default function CellRenderer({ cell, openCell, ic, ir, is, modifyCell }) {
    return (
        <CellWrap padding={cell.params && cell.params.padding}>
            <div onClick={event => openCell(event, ic, ir, is, modifyCell)}>
                {renderContent(cell)}
            </div>
        </CellWrap>
    )
}

function renderContent(cell) {
    const params = cell.params || {}
    if (cell.type === 'image') return <ImageCell {...params} />
    if (cell.type === 'video') return <VideoCell {...params} />
    return <TextCell {...params} />
}

function ImageCell(props) {
    const ratioParts = String(props.ratio || '1:1').split(':')
    const height = 100 * ratioParts[1] / ratioParts[0]
    const align = props.align === 'center' ? 'none' : props.align

    return (
        <RenderedCellWrap {...props}>
            <HeightHelper {...props} height={height}>
                <span />
            </HeightHelper>
            <div>
                <RenderedCellImage {...props} align={align}>
                    <RenderedLabel>{props.label || ''}</RenderedLabel>
                </RenderedCellImage>
            </div>
        </RenderedCellWrap>
    )
}

function TextCell(props) {
    const align = props.align === 'center' ? 'none' : props.align
    const columns = Number(props.columns) || 1
    const lines = Number(props.lines) || 1
    const columnSize = 100 / columns

    return (
        <RenderedTextCellWrap {...props}>
            {Array.from({ length: columns }, (_, columnIndex) => (
                <TextColumn key={`column-${columnIndex}`} width={columnSize}>
                    {Array.from({ length: lines }, (_, lineIndex) => (
                        <RenderedTextLine key={`column-${columnIndex}-line-${lineIndex}`} {...props} align={align}>
                            <div />
                        </RenderedTextLine>
                    ))}
                </TextColumn>
            ))}
        </RenderedTextCellWrap>
    )
}

function VideoCell(props) {
    const ratioParts = String(props.ratio || '1:1').split(':')
    const height = 100 * ratioParts[1] / ratioParts[0]
    const align = props.align === 'center' ? 'none' : props.align

    return (
        <RenderedCellWrap {...props}>
            <HeightHelper {...props} height={height}>
                <span />
            </HeightHelper>
            <div>
                <RenderedCellImage {...props} align={align}>
                    <RenderedLabel>VIDEO</RenderedLabel>
                </RenderedCellImage>
            </div>
        </RenderedCellWrap>
    )
}
