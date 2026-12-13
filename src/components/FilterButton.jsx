function FilterButton({varient, isSelected, toggleFilters}){
    const categories = {
        "simple" : {text : "Simple", styleClass : "filter-btn-orange"},
        "luxury" : {text : "Luxury", styleClass : "filter-btn-black"},
        "rugged" : {text : "Rugged", styleClass : "filter-btn-green"}
    }

    if (!Object.keys(categories).includes(varient)){
        throw new Error("Invalid varient value for FilterButton. FilterButton expects(simple, rugged, luxury) as varient values");
    }

    function handlButtonClick(){
        toggleFilters(varient);
        console.log("button is clicked")
        console.log("button state is ", isSelected)
    }

    return (
        <button
            className={`btn filter-btn ${categories[varient].styleClass}`}
            aria-pressed={isSelected}
            onClick={handlButtonClick}
        >{categories[varient].text}</button>
    )
}

export default FilterButton;