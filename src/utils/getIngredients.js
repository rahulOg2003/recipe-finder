export function getIngredients(recipe) {
    const list = []

    for(let i = 1;i<=20;i++){
        const ingredient = recipe["strIngredient" + i];
        const measure = recipe["strMeasure" + i];
        if(ingredient && ingredient.trim()){
            list.push(`${measure} ${ingredient}`)
        }
    }

    return list
    
}