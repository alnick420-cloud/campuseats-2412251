//Week 6 feature finally moved out from VendorPage.jsx
function CategoryFilter({ categories, activeCategory, onChange }){
    return (
        <div className="category-bar">
            {categories.map((category) => (
                <button 
                    key={category}
                    className={`btn ${category === activeCategory ? 'active' : ''}`}
                    onClick={() => onChange(category)}
                    >
                    {category}
                </button>
            ))}
        </div>
    )
}

export default CategoryFilter