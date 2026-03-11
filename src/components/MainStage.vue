<script setup lang="ts">
import type { Ingredient, Burger } from './Ingredient.ts'

const {burger} = defineProps<{
    burger: Burger
}>()

const emit = defineEmits<{
    'ingredient-dropped': [ingredient: Ingredient]
    'ingredient-removed': [payload: { slot: 'topBun' | 'bottomBun' | 'inner'; index?: number }]
}>()

function onStageDragOver(e: DragEvent) {
    e.preventDefault()
    if (e.dataTransfer?.types?.includes('application/json')) {
        e.dataTransfer.dropEffect = 'copy'
    }
}

function onStageDrop(e: DragEvent) {
    e.preventDefault()
    const data = e.dataTransfer?.getData('application/json')
    if (data) {
        const ingredient = JSON.parse(data) as Ingredient
        emit('ingredient-dropped', ingredient)
    }
}

function onTrashDragOver(e: DragEvent) {
    e.preventDefault()
    e.stopPropagation()
    if (e.dataTransfer?.types?.includes('application/x-burger-slot')) {
        e.dataTransfer.dropEffect = 'move'
        if(e.currentTarget instanceof HTMLElement) {
            (e.currentTarget as HTMLElement)?.classList?.add('trash-drag-over')
        }
    }
}

function onTrashDragLeave(e: DragEvent) {
    (e.currentTarget as HTMLElement)?.classList.remove('trash-drag-over')
}

function onTrashDrop(e: DragEvent) {
    e.preventDefault()
    e.stopPropagation()
    ;(e.currentTarget as HTMLElement)?.classList.remove('trash-drag-over')
    const data = e.dataTransfer?.getData('application/x-burger-slot')
    if (data) {
        const payload = JSON.parse(data) as { slot: 'topBun' | 'bottomBun' | 'inner'; index?: number }
        emit('ingredient-removed', payload)
    }
}

function onBurgerLayerDragStart(e: DragEvent, slot: 'topBun' | 'bottomBun' | 'inner', index?: number) {
    e.dataTransfer?.setData('application/x-burger-slot', JSON.stringify({ slot, index }))
    e.dataTransfer!.effectAllowed = 'move'
}
</script>

<template>
    <div class="main-stage h-full w-full"
        @dragover="onStageDragOver"
        @drop="onStageDrop">
        <div class="trash-bin"
            :class="{ 'has-items': burger.topBun || burger.inner.length || burger.bottomBun }"
            @dragover="onTrashDragOver"
            @dragleave="onTrashDragLeave"
            @drop="onTrashDrop"
            title="Remove ingredient">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                <line x1="10" y1="11" x2="10" y2="17"/>
                <line x1="14" y1="11" x2="14" y2="17"/>
            </svg>
        </div>
        <div v-if="!burger.bottomBun && burger.inner.length === 0 && !burger.topBun" class="drop-hint">
            Drag ingredients here
        </div>
        <div class="burger-stack">
            <div v-if="burger.topBun" class="ingredient-layer top-bun draggable-from-burger" draggable="true"
                @dragstart="(e) => onBurgerLayerDragStart(e, 'topBun')">
                <img :src="burger.topBun.imageUrl" :alt="burger.topBun.name" />
            </div>
            <div v-for="(ing, i) in burger.inner" :key="i" class="ingredient-layer inner draggable-from-burger" draggable="true"
                @dragstart="(e) => onBurgerLayerDragStart(e, 'inner', i)">
                <img :src="ing.imageUrl" :alt="ing.name" />
            </div>
            <div v-if="burger.bottomBun" class="ingredient-layer bottom-bun draggable-from-burger" draggable="true"
                @dragstart="(e) => onBurgerLayerDragStart(e, 'bottomBun')">
                <img :src="burger.bottomBun.imageUrl" :alt="burger.bottomBun.name" />
            </div>
        </div>
    </div>
</template>

<style scoped>
.main-stage {
    min-height: 0;
    padding: 1.5rem;
    background: #f5f5f5;
    border: 2px dashed #ccc;
    border-radius: 8px;
    box-sizing: border-box;
    position: relative;
}

.trash-bin {
    position: absolute;
    top: 0.75rem;
    right: 0.75rem;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #9ca3af;
    background: #e5e7eb;
    border-radius: 6px;
    transition: color 0.2s, background 0.2s;
    pointer-events: none;
}

.trash-bin.has-items {
    pointer-events: auto;
    cursor: pointer;
}

.trash-bin.has-items:hover,
.trash-bin.trash-drag-over {
    color: #ef4444;
    background: #fecaca;
}

.draggable-from-burger {
    cursor: grab;
}

.draggable-from-burger:active {
    cursor: grabbing;
}

.draggable-from-burger img {
    pointer-events: none;
}

.drop-hint {
    color: #999;
    text-align: center;
    padding: 2rem;
}

.burger-stack {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0;
}

.ingredient-layer {
    min-height: 52px;
    height: auto;
    padding: 8px 12px;
    margin: 4px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    background: transparent;
}

.ingredient-layer img {
    max-height: 100%;
    max-width: 200px;
    object-fit: contain;
}
</style>
