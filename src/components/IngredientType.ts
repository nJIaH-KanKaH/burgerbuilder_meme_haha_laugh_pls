export const IngredientType =  {
    TopBun: 'top bun',
    Inner: 'Inner Ingredient',
    BottomBun: 'bottom bun',
} as const;

export type IngredientType = typeof IngredientType[keyof typeof IngredientType];