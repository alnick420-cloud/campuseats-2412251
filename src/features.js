//Personal feature: Filter by category

export function filterMenuByCategory(items, activeCategory) {
    if (!Array.isArray(items)) return []
    if (!activeCategory || activeCategory == 'All') return items
    return items.filter((item) => item.category === activeCategory)
}

//build the category list from the menu
export function getCategories(items){
    if (!Array.isArray(items)) return ['All']
    return ['All', ...new Set(items.map((item) => item.category).filter(Boolean))]
}

