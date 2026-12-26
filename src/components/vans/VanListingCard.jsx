import { Link } from "react-router";
import CategoryBadge from "../CategoryBadge";

function VanListingCard({listing, queryParams}){
    return(
        <Link 
            to={`/vans/${listing.id}`} 
            state={queryParams}
            aria-label={`Listing title ${listing.name}, priced at $${listing.price} a day. Click to view more details`}
            >
            <div className="van-listing-card">
                <img className="card-img" src={listing.img.imageUrl} alt={listing.img.alt} />
                <div className="card-title-row">
                    <p className="card-title">{listing.name}</p>
                    <p className="rate-details">
                        <span>{listing.price}</span>
                        <span>/day</span>
                    </p>
                </div>
                <CategoryBadge varient={listing.type}/>
            </div>
        </Link>
    )
}

export default VanListingCard;