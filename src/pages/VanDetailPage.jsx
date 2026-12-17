import { useEffect, useState } from "react";
import { useParams } from "react-router"
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

function VanDetailPage(){
    const [vanDetails, setVanDetails] = useState(null)
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const {id} = useParams();

    useEffect(() => {
        async function loadVanDetails() {
            try{
                const response = await fetch(`api/vans/${id}`);
                if (!response.ok){
                    throw new Error("Error occured while fetching van details", error);
                }

                const responseData = await response.json();

                console.log(responseData)
            }
            catch(error){
                console.log("An error occured when loading van details", error);
                setError(error)
            }
            finally{
                setIsLoading(false);
            }
        }
    })


    if (isLoading){
        return <Loading/>
    }

    if (error){
        return <ErrorMessage error="An error occured when loading listing details. Please try again later!"/>
    }

    return (
        <main className="main van-detail-page">
            
        </main>
    )
}

export default VanDetailPage;