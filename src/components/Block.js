import { useEffect, useRef, useState } from 'react'
import EditorModal from './ModalWrapper'
import CellModal from './CellModal'
import CellRenderer from './CellRenderer'
import { BlockWrap, BlockInner, RemoveBlockButton, ResizerWrap, ResizeSlider, Ruler,
         Column, AddColumnButton,
         Row, AddRowWrap, RemoveRowButton,
         Cell, CreateCellWrap, AddCellWrap, AddCellButton, CellResizeButton, CellResizerWrap, CellRuler,
         Button } from './Styled'
import { equalSizes, getNextColumnId, getNextRowId, pointersFromSizes, sizesFromPointers, sliderValue } from '../helpers'

function initRow(id) {
    return {
        id,
        cells: [{ id: `${id}_0` }],
        cellSizes: [100]
    }
}

function initColumn(id) {
    return {
        id,
        rows: [initRow(`${id}_0`)]
    }
}

export default function Block({
    blockId,
    defaults = {},
    theme,
    isResizeMode,
    isReorderMode,
    isOnlyBlock,
    onDelete,
    onSync,
    disableResizeMode
}) {
    const [isHover, setIsHover] = useState(false)
    const [columnSizes, setColumnSizes] = useState(defaults.columnSizes || [100])
    const [resizePointers, setResizePointers] = useState(() => pointersFromSizes(defaults.columnSizes || [100]))
    const [columns, setColumns] = useState(defaults.columns || [initColumn(`${blockId}_0`)])
    const [isCellResizeMode, setIsCellResizeMode] = useState(false)
    const [currentResizeColumn, setCurrentResizeColumn] = useState(null)
    const [currentResizeRow, setCurrentResizeRow] = useState(null)
    const [cellResizePointers, setCellResizePointers] = useState([])
    const [modal, setModal] = useState(null)

    const columnsRef = useRef(columns)
    const columnSizesRef = useRef(columnSizes)
    columnsRef.current = columns
    columnSizesRef.current = columnSizes

    useEffect(() => {
        if (!isResizeMode) return
        setIsCellResizeMode(false)
        setCurrentResizeColumn(null)
        setCurrentResizeRow(null)
    }, [isResizeMode])

    function publish(nextColumns, nextColumnSizes = columnSizesRef.current) {
        columnsRef.current = nextColumns
        columnSizesRef.current = nextColumnSizes
        setColumns(nextColumns)
        setColumnSizes(nextColumnSizes)
        setResizePointers(pointersFromSizes(nextColumnSizes))
        onSync(blockId, { id: blockId, columnSizes: nextColumnSizes, columns: nextColumns })
    }

    function updateColumnResizeBars(nextValue) {
        const nextSizes = sizesFromPointers(nextValue)
        if (Math.min(...(Array.isArray(nextValue) ? nextValue : [nextValue])) <= 1) return
        if (Math.min(...nextSizes) <= 1) return
        publish(columnsRef.current, nextSizes)
    }

    function updateCellResizeBars(nextValue) {
        const nextSizes = sizesFromPointers(nextValue)
        if (Math.min(...nextSizes) <= 10) return

        const nextColumns = columnsRef.current.map((column, columnIndex) => {
            if (columnIndex !== currentResizeColumn) return column
            return {
                ...column,
                rows: column.rows.map((row, rowIndex) => (
                    rowIndex === currentResizeRow ? { ...row, cellSizes: nextSizes } : row
                ))
            }
        })
        setCellResizePointers(Array.isArray(nextValue) ? nextValue : [nextValue])
        publish(nextColumns)
    }

    function toggleCellsResize(columnIndex, rowIndex) {
        if (isCellResizeMode && currentResizeColumn === columnIndex && currentResizeRow === rowIndex) {
            setIsCellResizeMode(false)
            setCurrentResizeColumn(null)
            setCurrentResizeRow(null)
            return
        }
        const cellSizes = columnsRef.current[columnIndex].rows[rowIndex].cellSizes
        setCurrentResizeColumn(columnIndex)
        setCurrentResizeRow(rowIndex)
        setCellResizePointers(pointersFromSizes(cellSizes))
        setIsCellResizeMode(true)
        disableResizeMode()
    }

    function addColumn() {
        const current = columnsRef.current
        const count = columnSizesRef.current.length + 1
        publish(
            [...current, initColumn(`${blockId}_${getNextColumnId(current)}`)],
            equalSizes(count)
        )
    }

    function addRow(columnId) {
        const current = columnsRef.current
        const columnIndex = current.findIndex(column => column.id === columnId)
        const column = current[columnIndex]
        const nextRowId = getNextRowId(column.rows)
        const nextColumns = current.map((item, index) => (
            index === columnIndex
                ? { ...item, rows: [...item.rows, initRow(`${columnId}_${nextRowId}`)] }
                : item
        ))
        publish(nextColumns)
    }

    function addCell(side, row) {
        const idParts = row.id.split('_')
        const columnId = idParts.slice(0, 3).join('_')
        const current = columnsRef.current
        const columnIndex = current.findIndex(column => column.id === columnId)
        const column = current[columnIndex]
        const rowIndex = column.rows.findIndex(item => item.id === row.id)
        const target = column.rows[rowIndex]
        const nextCellNumber = Math.max(...target.cells.map(item => Number(item.id.split('_')[4]) || 0)) + 1
        const nextCell = { id: `${row.id}_${nextCellNumber}` }
        const cells = side == 'left' ? [nextCell, ...target.cells] : [...target.cells, nextCell]
        const nextColumns = current.map((item, index) => {
            if (index !== columnIndex) return item
            return {
                ...item,
                rows: item.rows.map((existing, existingIndex) => (
                    existingIndex === rowIndex
                        ? { ...existing, cells, cellSizes: equalSizes(cells.length) }
                        : existing
                ))
            }
        })
        publish(nextColumns)
    }

    function removeCell(columnIndex, rowIndex, cellIndex) {
        const current = columnsRef.current
        const column = current[columnIndex]
        const row = column.rows[rowIndex]
        let nextColumns
        let nextSizes = columnSizesRef.current

        if (row.cells.length > 1) {
            const cells = row.cells.filter((_, index) => index !== cellIndex)
            nextColumns = current.map((item, index) => {
                if (index !== columnIndex) return item
                return {
                    ...item,
                    rows: item.rows.map((existing, existingIndex) => (
                        existingIndex === rowIndex
                            ? { ...existing, cells, cellSizes: equalSizes(cells.length) }
                            : existing
                    ))
                }
            })
        } else if (column.rows.length > 1) {
            nextColumns = current.map((item, index) => (
                index === columnIndex
                    ? { ...item, rows: item.rows.filter((_, indexInColumn) => indexInColumn !== rowIndex) }
                    : item
            ))
        } else {
            nextColumns = current.filter((_, index) => index !== columnIndex)
            nextSizes = equalSizes(Math.max(nextColumns.length, 1))
        }

        if (isCellResizeMode && currentResizeColumn === columnIndex && currentResizeRow === rowIndex) {
            setIsCellResizeMode(false)
            setCurrentResizeColumn(null)
            setCurrentResizeRow(null)
        }
        publish(nextColumns, nextSizes)
    }

    function modifyCell(columnIndex, rowIndex, cellIndex, data) {
        const nextColumns = columnsRef.current.map((column, index) => {
            if (index !== columnIndex) return column
            return {
                ...column,
                rows: column.rows.map((row, existingRow) => {
                    if (existingRow !== rowIndex) return row
                    return {
                        ...row,
                        cells: row.cells.map((cell, existingCell) => existingCell === cellIndex ? data : cell)
                    }
                })
            }
        })
        publish(nextColumns)
    }

    function openCell(event, columnIndex, rowIndex, cellIndex) {
        event.preventDefault()
        setModal({ columnIndex, rowIndex, cellIndex })
    }

    function closeModal() {
        setModal(null)
    }

    const activeCell = modal
        ? columns[modal.columnIndex]?.rows[modal.rowIndex]?.cells[modal.cellIndex]
        : null
    const columnPointer = sliderValue(resizePointers)
    const cellPointer = sliderValue(cellResizePointers)
    const isLastCell = !(columns.length > 1 || columns[0].rows.length > 1 || columns[0].rows[0].cells.length > 1)

    return (
        <BlockWrap
            isReorderMode={isReorderMode}
            onMouseEnter={isOnlyBlock ? undefined : () => setIsHover(true)}
            onMouseLeave={isOnlyBlock ? undefined : () => setIsHover(false)}
        >
            <EditorModal
                open={Boolean(modal && activeCell)}
                title="New Cell"
                onClose={closeModal}
                customProps={{ contentStyle: { padding: '15px 0' } }}
            >
                {activeCell ? (
                    <CellModal
                        closeModal={closeModal}
                        columnId={modal.columnIndex}
                        rowId={modal.rowIndex}
                        cellId={modal.cellIndex}
                        cell={activeCell}
                        theme={theme}
                        onSelect={modifyCell}
                    />
                ) : null}
            </EditorModal>
            <BlockInner>
                <Ruler active={isResizeMode} />
                <AddColumnButton onClick={addColumn} name="right" />
                <RemoveBlockButton isVisible={isHover} onClick={() => onDelete(blockId)} name="remove" />
                {columns.map((column, columnIndex) => (
                    <Column key={column.id} size={columnSizes[columnIndex]} isResizeMode={isResizeMode}>
                        {column.rows.map((row, rowIndex) => {
                            const thisCellResize = isCellResizeMode && currentResizeColumn === columnIndex && currentResizeRow === rowIndex
                            const lastCellId = row.cells.length - 1
                            return (
                                <Row key={row.id}>
                                    {row.cells.map((cell, cellIndex) => (
                                        <Cell key={cell.id || `cell-${cellIndex}`} size={row.cellSizes[cellIndex]} isResizeMode={thisCellResize}>
                                            {cell.type ? (
                                                <CellRenderer
                                                    ic={columnIndex}
                                                    ir={rowIndex}
                                                    is={cellIndex}
                                                    modifyCell={modifyCell}
                                                    openCell={openCell}
                                                    cell={cell}
                                                />
                                            ) : (
                                                <CreateCellWrap>
                                                    {(!isLastCell && !thisCellResize) ? (
                                                        <RemoveRowButton
                                                            isLast={cellIndex == lastCellId}
                                                            className="column-hover"
                                                            onClick={() => removeCell(columnIndex, rowIndex, cellIndex)}
                                                            name="remove"
                                                        />
                                                    ) : null}
                                                    {thisCellResize ? null : (
                                                        <span onClick={event => openCell(event, columnIndex, rowIndex, cellIndex)}>
                                                            <span>+</span>
                                                        </span>
                                                    )}
                                                </CreateCellWrap>
                                            )}
                                        </Cell>
                                    ))}
                                    {thisCellResize && cellPointer != null ? (
                                        <>
                                            <CellRuler>
                                                <Ruler active={thisCellResize} />
                                            </CellRuler>
                                            <CellResizerWrap>
                                                <ResizeSlider
                                                    min={1}
                                                    max={99}
                                                    value={cellPointer}
                                                    onChange={(_, value) => updateCellResizeBars(value)}
                                                />
                                            </CellResizerWrap>
                                        </>
                                    ) : null}
                                    {row.cells.length > 1 ? (
                                        <CellResizeButton
                                            active={thisCellResize}
                                            name="resize"
                                            onClick={() => toggleCellsResize(columnIndex, rowIndex)}
                                        />
                                    ) : null}
                                    <AddCell side="left" addCell={addCell} row={row} />
                                    <AddCell side="right" addCell={addCell} row={row} />
                                </Row>
                            )
                        })}
                        <AddRow addRow={addRow} id={column.id} />
                    </Column>
                ))}
                {isResizeMode && columnPointer != null ? (
                    <ResizerWrap>
                        <ResizeSlider
                            min={1}
                            max={99}
                            value={columnPointer}
                            onChange={(_, value) => updateColumnResizeBars(value)}
                        />
                    </ResizerWrap>
                ) : null}
            </BlockInner>
        </BlockWrap>
    )
}

function AddRow({ addRow, id }) {
    return (
        <AddRowWrap className="column-hover">
            <Button type="button" onClick={() => addRow(id)} title="Add Row">
                <AddCellButton name="down" />
            </Button>
        </AddRowWrap>
    )
}

function AddCell({ side, addCell, row }) {
    return (
        <AddCellWrap side={side} className="column-hover">
            <Button type="button" onClick={() => addCell(side, row)} title="Add Cell">
                <AddCellButton name={side} />
            </Button>
        </AddCellWrap>
    )
}
