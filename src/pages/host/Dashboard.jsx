import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router"
import Loading from "../../components/Loading";
import ErrorMessage from "../../components/ErrorMessage";


function DashBoard(){
    const [vans, setVans] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function getHostVans() {
            try{
                const response = await fetch("/api/host/vans");
                
                if (!response.ok){
                    throw new Error("An error occured while fetching host listed vans", response.message);
                }

                const responseData = await response.json();
                setVans(responseData.vans);
            }   
            catch(err){
                console.log(err);
                setError(err);
            }
            finally{
                setIsLoading(false)
            }
        }

        getHostVans();
    }, [])

    if (isLoading){
        return <Loading/>
    }

    if (error){
        return <ErrorMessage error={`${error}`}/>
    }

    return (
        <>
            <section className="welcome-section">
                <div>
                    <h1>Welcome!</h1>
                    <h2>Income last 30 days</h2>
                    <p>$2,260</p>
                </div>
                <div>
                    <Link to="income">Details</Link>
                </div>
            </section>
            <section className="review-section">
                <h2>
                    Review Score
                    <Star fill="#FF8C38" strokeWidth={0}/> 5.0 / 5
                </h2>
                <Link to="reviews">Details</Link>
            </section>
            <section className="dashboard-vans-section">
                <div className="title-row">
                    <h2>Your listed vans</h2>
                    <Link to="vans">View all</Link>
                </div>
                <div className="listed-vans">
                    {
                        vans.map(van => {
                            return (
                                <div key={van.id} className="vancard-long">
                                    <img src={van.img.imageUrl} alt={van.img.alt} />

                                    <div className="vancard-long-details">
                                        <h3>{van.name}</h3>
                                        <p>{`$${van.price}/day`}</p>
                                    </div>

                                    <Link to={`vans/${van.id}`}>Edit</Link>
                                </div>
                            )
                        })
                    }
                </div>

            </section>
        </>
    )
}

export default DashBoard;