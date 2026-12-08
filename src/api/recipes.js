export function searchUrl(name) {

    return `/search.php?s=${encodeURIComponent(name)}`
    
}

export function recipeUrl(id) {
    return `/lookup.php?i=${id}`
    
}

export function categoriesUrl() {
    return `/categories.php`
    
}

export function categoryUrl(category) {
    return `/filter.php?c=${encodeURIComponent(category)}`
    
}


