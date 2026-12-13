function CategoryBadge({varient}){
    const categories = {
        "simple" : {text : "Simple", styleClass : "category-badge-orange"},
        "luxury" : {text : "Luxury", styleClass : "category-badge-black"},
        "rugged" : {text : "Rugged", styleClass : "category-badge-green"}
    }

    if (!Object.keys(categories).includes(varient)){
        throw new Error("Invalid varient value for CategoryBadge. CategoryBadge expects(simple, rugged, luxury) as varient values");
    }

    return (
        <span
            className={`category-badge ${categories[varient].styleClass}`}
        >{categories[varient].text}</span>
    )
}

export default CategoryBadge;