import CategoryBadge from "../components/CategoryBadge";
import getImage from "../utils/getImage.js"

function VanListingCard({listing}){
    return(
        <div className="van-listing-card">
            <img className="card-img" src={getImage(listing.img.imageUrl)} alt={listing.img.alt} />
            <div className="card-title-row">
                <h2 className="card-title">{listing.name}</h2>
                <p className="rate-details">
                    <span>{listing.price}</span>
                    <span>/day</span>
                </p>
            </div>
            <CategoryBadge varient={listing.type}/>
        </div>
    )
}

export default VanListingCard;