import { Link } from "react-router";
import vanUnderStarrySky from "../assets/van-under-starry-sky.png";

function AboutPage(){
    return(
        <main className="main aboutpage">
            <img 
                className="aboutpage-main-image" 
                src={vanUnderStarrySky} 
                alt="man starring at beautify sky on rooftop of a van under the night outdoor sky" 
            />
            <section className="aboutpage-text-section">
                <h1> Don’t squeeze in a sedan when you could relax in a van. </h1>
                <p>
                    Our mission is to enliven your road trip with the perfect travel van rental.
                    Our vans are recertified before each trip to ensure your travel plans can go off without a hitch.(Hitch costs extra 😉)
                </p>
                <p>
                    Our team is full of vanlife enthusiasts who know firsthand the magic of touring the world on 4 wheels.
                </p>
                
                <div className="aboutpage-banner">
                    <h2>Your destination is waiting. Your van is ready.</h2>
                    <Link
                        className="btn btn-secondary"
                        to="/vans"
                    >Explore our vans</Link>
                </div>
            </section>
        </main>
    )
}

export default AboutPage;