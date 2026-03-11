<script setup lang="ts">
import type { Ingredient } from './Ingredient.ts'

const props = defineProps(
    {
        ingredients: {
            type: Array<Ingredient>,
            required:
                true,
        },
    })
</script>

<template>
    <div class="sidebar-content p-3 flex flex-col gap-2" v-if="ingredients?.length">
        <div class="card draggable-card" v-for="ing of props.ingredients" draggable="true"
            @dragstart="(e) => { e.dataTransfer?.setData('application/json', JSON.stringify(ing)); e.dataTransfer!.effectAllowed = 'copy' }">
            <div class="card-body">
                <div class="image" v-if="ing.imageUrl">
                    <picture>
                        <img :src="ing.imageUrl">
                    </picture>
                </div>
                <div class="name">{{ ing.name }}</div>
                <div class="description">{{ ing.description }}</div>
                <div class="">{{ ing.it.toString() }}</div>
            </div>

        </div>
    </div>
</template>

<style scoped>
.sidebar-content :deep(.card) {
    padding: 0.75rem 1rem;
}
.draggable-card {
    cursor: grab;
}
.draggable-card:active {
    cursor: grabbing;
}
.image {
    width: 100%;
    height: auto;
    max-width: 100%;
}
</style>