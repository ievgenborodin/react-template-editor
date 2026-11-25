import { useEffect, useRef, useState } from 'react'
import dragula from 'dragula'
import { createGlobalStyle } from 'styled-components'
import Block from './components/Block'
import { EditorWrap, LocalContainer, AddBlockButton, ToolsWrap, Tool } from './components/Styled'

const DragulaStyles = createGlobalStyle`
    .gu-mirror {
        position: fixed !important;
        margin: 0 !important;
        z-index: 9999 !important;
        opacity: 0.8;
    }
    .gu-hide {
        display: none !important;
    }
    .gu-unselectable {
        user-select: none !important;
    }
    .gu-transit {
        opacity: 0.2;
    }
`

export const defaultTheme = {
    colors: {
        primary: '#3f2b4f',
        secondary: '#b40766',
        textDark: '#333',
        textLight: '#eee',
        textSuccess: '#137913',
        textError: '#ef3846'
    },
    fonts: {
        h1Family: 'Roboto',
        h2Family: 'Roboto',
        h3Family: 'Roboto',
        h4Family: 'Roboto',
        h5Family: 'Roboto',
        h6Family: 'Roboto',
        pFamily: 'Roboto'
    }
}

function maxBlockNumber(structure) {
    if (!structure || !structure.length) return 0
    return Math.max(...structure.map(item => Number(String(item.id).split('_')[1]) || 0))
}

export default function TemplateEditor({ theme = defaultTheme, structure = null, onChange }) {
    const idRef = useRef(maxBlockNumber(structure))
    const [blocks, setBlocks] = useState(structure || [{ id: `_${idRef.current}` }])
    const [isReorderMode, setIsReorderMode] = useState(false)
    const [isResizeMode, setIsResizeMode] = useState(false)
    const containerRef = useRef(null)
    const blocksRef = useRef(blocks)
    const onChangeRef = useRef(onChange)
    blocksRef.current = blocks
    onChangeRef.current = onChange

    useEffect(() => {
        if (!isReorderMode || !containerRef.current) return undefined
        const parent = containerRef.current
        const drake = dragula([parent])

        function onDrop() {
            const newOrder = Array.from(parent.children).map(node => node.dataset.id)
            const current = blocksRef.current
            const oldOrder = current.map(block => block.id)
            current.forEach(block => {
                const node = parent.querySelector(`[data-id="${block.id}"]`)
                if (node) parent.appendChild(node)
            })
            if (oldOrder.join(',') === newOrder.join(',')) return

            const byId = new Map(current.map(block => [block.id, block]))
            const next = newOrder.map(id => byId.get(id)).filter(Boolean)
            blocksRef.current = next
            setBlocks(next)
            if (onChangeRef.current) onChangeRef.current(next)
        }

        drake.on('drop', onDrop)
        return () => drake.destroy()
    }, [isReorderMode])

    function commit(next) {
        blocksRef.current = next
        setBlocks(next)
        if (onChange) onChange(next)
    }

    function handleSync(blockId, data) {
        commit(blocksRef.current.map(block => block.id === blockId ? data : block))
    }

    function addBlock() {
        idRef.current += 1
        commit([...blocksRef.current, { id: `_${idRef.current}` }])
    }

    function removeBlock(blockId) {
        commit(blocksRef.current.filter(block => block.id !== blockId))
    }

    function disableResizeMode() {
        setIsResizeMode(false)
    }

    return (
        <EditorWrap>
            <DragulaStyles />
            <ToolsWrap>
                <Tool
                    name="reorder"
                    active={isReorderMode}
                    onClick={() => setIsReorderMode(current => !current)}
                />
                <Tool
                    name="resize"
                    active={isResizeMode}
                    onClick={() => setIsResizeMode(current => !current)}
                />
            </ToolsWrap>
            <div ref={containerRef}>
                {blocks.map(block => (
                    <div key={block.id} data-id={block.id}>
                        <Block
                            isResizeMode={isResizeMode}
                            isReorderMode={isReorderMode}
                            disableResizeMode={disableResizeMode}
                            theme={theme}
                            blockId={block.id}
                            onDelete={removeBlock}
                            isOnlyBlock={blocks.length === 1}
                            defaults={block}
                            onSync={handleSync}
                        />
                    </div>
                ))}
            </div>
            <LocalContainer>
                <AddBlockButton onClick={addBlock} name="down" />
            </LocalContainer>
        </EditorWrap>
    )
}
