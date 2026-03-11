import { IngredientType } from './IngredientType.ts'

export type Ingredient = {
    name: string,
    description: string,
    imageUrl: string,
    it: typeof IngredientType[keyof typeof IngredientType],
}

export type Burger = {
    name: string,
    description: string,
    topBun: Ingredient | null,
    bottomBun: Ingredient | null,
    inner: Ingredient[],
}