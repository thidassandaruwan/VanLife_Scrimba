import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router"
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";
import CategoryBadge from "../../components/CategoryBadge";

function VanDetailPage(){
    const [vanDetails, setVanDetails] = useState(null)
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const {id} = useParams();
    // grabbing the typeFilers from the parent page
    const location = useLocation(); 
    const queryParamString = location.state?.search || "";
    const queryParams = queryParamString ? Object.fromEntries(new URLSearchParams(queryParamString)) : {};

    const backBtnText = queryParams.type ? `Back to ${queryParams.type} vans` : `Back to all vans`;

    useEffect(() => {
        async function loadVanDetails() {
            try{
                const response = await fetch(`/api/vans/${id}`);
                if (!response.ok){
                    throw new Error(`Error occured while fetching van details. Status : ${ response.status}`);
                }

                const responseData = await response.json();

                setVanDetails(responseData.vans);
            }
            catch(error){
                console.log("An error occured when loading van details", error);
                setError(error)
            }
            finally{
                setIsLoading(false);
            }
        }

        loadVanDetails();
    }, [id])


    if (isLoading){
        return <Loading/>
    }

    if (error){
        return <ErrorMessage error="An error occured when loading listing details. Please try again later!"/>
    }

    return (
        <main className="main van-detail-page">
            <Link 
                className="back-to-vans" 
                to={`..?${queryParamString}`}
                relative="path"
            >
                {`<- ${backBtnText}`}
            </Link>

            <div className="van-detail-style-wrapper">
                <div className="van-detail-img-container">
                    <img className="van-detail-img" src={vanDetails.img.imageUrl} alt={vanDetails.img.alt} />
                </div>
                <div className="van-detail-container">
                    <CategoryBadge varient={vanDetails.type}/>
                    <h1 className="van-detail-title">{vanDetails.name}</h1>
                    <p className="van-detail-price">{`$${vanDetails.price}/day`}</p>
                    <p className="van-detail-description">{vanDetails.description}</p>
                    <button className="btn btn-large btn-primary rent-van-btn">Rent this van</button>
                </div>
            </div>
        </main>
    )
}

export default VanDetailPage;