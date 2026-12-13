import CategoryBadge from "../components/CategoryBadge";
import getImage from "../utils/getImage.js"

function VanListingCard({listing}){
    return(
        <div className="van-listing-card">
            <img className="card-img" src={getImage(listing.img.filename)} alt={listing.img.alt} />
            <div className="card-title-row">
                <h2 className="card-title">{listing.title}</h2>
                <p className="rate-details">
                    <span>{listing.rate}</span>
                    <span>/day</span>
                </p>
            </div>
            <CategoryBadge varient={listing.category}/>
        </div>
    )
}

export default VanListingCard;