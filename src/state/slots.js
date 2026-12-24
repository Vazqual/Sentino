export function saveSlot(slots, index, state) {
    const newSlots = [...slots]
    newSlots[index] = state
    return newSlots
}

export function nextFreeSlot(slots) {
    const index = slots.findIndex((s) => s === null)
    if (index !== -1) return index
    return slots.length - 1
}
