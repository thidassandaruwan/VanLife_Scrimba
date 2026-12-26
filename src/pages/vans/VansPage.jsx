import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import FilterButton from "../../components/vans/FilterButton.jsx"
import VanListingCard from "../../components/vans/VanListingCard.jsx";
import Loading from "../../components/Loading.jsx";
import "../../utils/server.js"
import ErrorMessage from "../../components/ErrorMessage.jsx";

function VansPage(){
    const [vanListings, setVanListings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchParams, setSearchParams] = useSearchParams();

    const typeFilter = searchParams.get("type");
    const filteredListings = typeFilter ?  vanListings.filter(van => van.type === typeFilter) : vanListings;

    useEffect(() => {
        async function getListings() {
            try{
                const response = await fetch("api/vans/");
            
                if (!response.ok){
                    throw new Error(`HTTP Error!, Error loading vanlistings! Status: ${response.status}`)
                }

                const responseData = await response.json();
                const vansData = responseData.vans;

                setVanListings(vansData);
            }
            catch(error){
                console.log(error);
                setError(error)
            }
            finally{
                setIsLoading(false)
            }
        }

        getListings();
    }, [])

    function filterResults(value){
        setSearchParams(prevParams => {
            if (!value){
                prevParams.delete("type");
                return prevParams;
            }

            prevParams.set("type", value);
            return prevParams;
        })
    }

    if (isLoading){
        return <Loading/>
    }
    
    if (error){
        return <ErrorMessage error={`Error : An error occured when loading vanlistings. Please try again later!`}/>
    }

    return (
        <main className="main vanspage">
            <h1 className="vanpage-title">Explore our van options</h1>
            <div className="filter-section">
                {
                    ["simple", "luxury", "rugged"].map((filter, index) => <FilterButton
                        key={index}
                        varient={filter} 
                        onClick={filterResults}
                        isSelected={typeFilter === filter}
                    />)
                }

                <button
                    className="clear-filters-btn"
                    onClick={() => filterResults(null)}
                >Clear filters</button>
            </div>
            
            <section className="van-listing-section">
                {filteredListings.map(listing => <VanListingCard key={listing.id} listing={listing} queryParams={{search : searchParams.toString()}}/>)}
            </section>
            
        </main>
    )
}

export default VansPage;