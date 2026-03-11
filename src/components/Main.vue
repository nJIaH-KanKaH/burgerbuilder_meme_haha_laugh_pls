<script setup lang="ts">
import { ref } from 'vue'
import IngredientsList from './IngredientsList.vue'
import MainStage from './MainStage.vue'
import type { Ingredient, Burger } from './Ingredient.ts'
import { IngredientType } from './IngredientType.ts'

const burger = ref<Burger>({
    name:'',
    description:'',
    topBun:null,
    bottomBun:null,
    inner:[]
})

function addIngredientToBurger(ingredient: Ingredient) {
    if (ingredient.it === IngredientType.TopBun) {
        burger.value.topBun = ingredient
    } else if (ingredient.it === IngredientType.BottomBun) {
        burger.value.bottomBun = ingredient
    } else {
        burger.value.inner.push(ingredient)
    }
}

function removeIngredientFromBurger(payload: { slot: 'topBun' | 'bottomBun' | 'inner'; index?: number }) {
    if (payload.slot === 'topBun') burger.value.topBun = null
    else if (payload.slot === 'bottomBun') burger.value.bottomBun = null
    else if (payload.slot === 'inner' && payload.index !== undefined) burger.value.inner.splice(payload.index, 1)
}
const burgerIngredients: Ingredient[] = [
    {
        name: 'Top Bun Dark',
        description: '',
        imageUrl: new URL('../assets/topbun-dark.webp', import.meta.url).href,
        it: IngredientType.TopBun,
    },
    {
        name: 'Top Bun Light',
        description: '',
        imageUrl: new URL('../assets/topbun-light.webp', import.meta.url).href,
        it: IngredientType.TopBun,
    },
    {
        name: 'Mid Bun Dark',
        description: '',
        imageUrl: new URL('../assets/midbun-dark.webp', import.meta.url).href,
        it: IngredientType.Inner,
    },
    {
        name: 'Mid Bun Light',
        description: '',
        imageUrl: new URL('../assets/midbun-light.webp', import.meta.url).href,
        it: IngredientType.Inner,
    },
    {
        name: 'Bottom Bun Dark',
        description: '',
        imageUrl: new URL('../assets/botbun-dark.webp', import.meta.url).href,
        it: IngredientType.BottomBun,
    },
    {
        name: 'Bottom Bun Light',
        description: '',
        imageUrl: new URL('../assets/botbun-light.webp', import.meta.url).href,
        it: IngredientType.BottomBun,
    },
    {
        name: 'Ketchup',
        description: '',
        imageUrl: new URL('../assets/sauce-ketchup.webp', import.meta.url).href,
        it: IngredientType.Inner,
    },
    {
        name: 'Mayo',
        description: '',
        imageUrl: new URL('../assets/sauce-mayo.webp', import.meta.url).href,
        it: IngredientType.Inner,
    },
    {
        name: 'Mustard',
        description: '',
        imageUrl: new URL('../assets/souce-mustard.webp', import.meta.url).href,
        it: IngredientType.Inner,
    },
    {
        name: 'Patty Light',
        description: '',
        imageUrl: new URL('../assets/patty-light.webp', import.meta.url).href,
        it: IngredientType.Inner,
    },
    {
        name: 'Patty Medium',
        description: '',
        imageUrl: new URL('../assets/patty-mid.webp', import.meta.url).href,
        it: IngredientType.Inner,
    },
    {
        name: 'Patty Well Done',
        description: '',
        imageUrl: new URL('../assets/patty-wd.webp', import.meta.url).href,
        it: IngredientType.Inner,
    },
]

</script>

<template>
    <div class="w-full h-full flex overflow-hidden">
        <aside class="sidebar flex-shrink-0 w-52 h-full overflow-y-auto bg-gray-100 border-r border-gray-200 dark:bg-gray-800 dark:border-gray-700">
            <IngredientsList :ingredients="burgerIngredients" />
        </aside>
        <div class="main-stage flex-1 min-w-0 h-full overflow-hidden">
            <MainStage :burger="burger" @ingredient-dropped="addIngredientToBurger" @ingredient-removed="removeIngredientFromBurger" />
        </div>
    </div>

</template>

<style scoped>

</style>