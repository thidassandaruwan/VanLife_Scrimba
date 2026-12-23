import { Star } from "lucide-react";
import { Link } from "react-router"


function DashBoard(){
    return (
        <>
            <section className="income-section">
                <div>
                    <h1>Welcome!</h1>
                    <p>Income last 30 days</p>
                    <h2>$2,260</h2>
                </div>
                <div>
                    <Link to={"income"}>Details</Link>
                </div>
            </section>
            <section className="review-section">
                <div>
                    <h1>
                        Review Score
                        <Star fill="#FF8C38" strokeWidth={0}/>
                    </h1>
                </div>
                <div>
                    <Link to="reviews">Details</Link>
                </div>
            </section>
            <section className="listed-vans-section">

            </section>
        </>
    )
}

export default DashBoard;