import { useState } from "react";
import FilterButton from "../components/FilterButton"
import vanListings from "../data/vanListings.js"
import VanListingCard from "../components/VanListingCard.jsx";

function VansPage(){
    const [filters, setFilters] = useState([]);
    const filteredListings = filters.length === 0 
        ? vanListings 
        : vanListings.filter(listing => filters.includes(listing.category));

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
            
            <section className="van-listing-section">
                {filteredListings.map(listing => <VanListingCard key={listing.id} listing={listing}/>)}
            </section>
            
        </main>
    )
}

export default VansPage;