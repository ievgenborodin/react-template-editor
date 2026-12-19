export function capitalize(value) {
    if (typeof value !== 'string' || !value) return value
    return value[0].toUpperCase() + value.slice(1)
}

export function getNextColumnId(columns) {
    return nextSuffix(columns, 2)
}

export function getNextRowId(rows) {
    return nextSuffix(rows, 3)
}

export function equalSizes(count) {
    const size = 100 / count
    return Array.from({ length: count }, () => size)
}

export function pointersFromSizes(sizes) {
    const pointers = []
    let sum = 0
    for (let i = 0; i < sizes.length - 1; i += 1) {
        sum += sizes[i]
        pointers.push(sum)
    }
    return pointers
}

export function sizesFromPointers(pointers) {
    const values = Array.isArray(pointers) ? pointers : [pointers]
    const bounds = [0, ...values, 100]
    const sizes = []
    for (let i = 1; i < bounds.length; i += 1) {
        sizes.push(bounds[i] - bounds[i - 1])
    }
    return sizes
}

export function sliderValue(pointers) {
    if (!pointers || !pointers.length || !pointers[0]) return null
    return pointers.length === 1 ? pointers[0] : pointers
}

function nextSuffix(items, segmentIndex) {
    if (!items.length) return 0
    const id = items[items.length - 1].id
    if (!id) return 0
    const part = String(id).split('_')[segmentIndex]
    if (!part) return 0
    return Number(part) + 1
}
