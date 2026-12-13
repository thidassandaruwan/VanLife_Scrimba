import { useState } from "react";
import CategoryBadge from "../components/CategoryBadge";
import FilterButton from "../components/FilterButton"
import vanListings from "../data/vanListings.js"

function VansPage(){
    const [filters, setFilters] = useState([]);

    function toggleFilters(filter){
        setFilters(prevFilters => {
            if (prevFilters.includes(filter)){
                return prevFilters.filter(prevFilter => prevFilter !== filter);
            }
            
            return [...prevFilters, filter];
        })
    }

    return (
        <main className="main vanspage">
            <h1 className="vanpage-title">Explore our van options</h1>
            <div className="filter-section">
                {
                    ["simple", "luxury", "rugged"].map((filter, index) => <FilterButton
                        key={index}
                        varient={filter} 
                        toggleFilters={toggleFilters} 
                        isSelected={filters.includes(filter)}
                    />)
                }

                <button
                    className="clear-filters-btn"
                    onClick={() => setFilters([])}
                >Clear filters</button>
            </div>
            
            
        </main>
    )
}

export default VansPage;