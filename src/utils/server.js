import { createServer, Model } from "miragejs"


createServer({
    models: {
        vans: Model,
    },

    seeds(server) {
        server.create("van", { 
            id: "1", name: "Modest Explorer", 
            hostId: "123",
            price: 60, 
            description: "The Modest Explorer is a van designed to get you out of the house and into nature. This beauty is equipped with solar panels, a composting toilet, a water tank and kitchenette. The idea is that you can pack up your home and escape for a weekend or even longer!",  
            type: "simple" ,
            img : {
                imageUrl: "https://assets.scrimba.com/advanced-react/react-router/modest-explorer.png",
                alt : "Tan and white vintage Volkswagen campervan with an extended pop-top roof parked near the coast"
            }
        })

        server.create("van", { 
            id: "2", 
            hostId: "456",
            name: "Beach Bum", 
            price: 80, 
            description: "Beach Bum is a van inspired by surfers and travelers. It was created to be a portable home away from home, but with some cool features in it you won't find in an ordinary camper.", 
            type: "rugged",
            img : {
                imageUrl: "https://assets.scrimba.com/advanced-react/react-router/beach-bum.png", 
                alt : "Teal and white vintage Volkswagen campervan parked on dry grass with a folding chair and closed beach umbrella"
            }
        })

        server.create("van", { 
            id: "3", 
            hostId: "123",
            name: "Reliable Red", 
            price: 100, 
            description: "Reliable Red is a van that was made for travelling. The inside is comfortable and cozy, with plenty of space to stretch out in. There's a small kitchen, so you can cook if you need to. You'll feel like home as soon as you step out of it.", 
            type: "luxury" ,
            img : {
                imageUrl: "https://assets.scrimba.com/advanced-react/react-router/reliable-red.png", 
                alt : "Red and white vintage Volkswagen campervan parked on a canyon overlook with hot air balloons in the sky"
            }
        })
        
        server.create("van", { 
            id: "4", 
            hostId: "456",
            name: "Dreamfinder", 
            price: 65, 
            description: "Dreamfinder is the perfect van to travel in and experience. With a ceiling height of 2.1m, you can stand up in this van and there is great head room. The floor is a beautiful glass-reinforced plastic (GRP) which is easy to clean and very hard wearing. A large rear window and large side windows make it really light inside and keep it well ventilated.", 
            type: "simple" ,
            img : {
                imageUrl: "https://assets.scrimba.com/advanced-react/react-router/dreamfinder.png", 
                alt : "Cream Volkswagen campervan with a popped-up roof and a surfboard strapped on top, parked overlooking clouds"
            }
        })

        server.create("van", { 
            id: "5", 
            hostId: "456",
            name: "The Cruiser", 
            price: 120, 
            description: "The Cruiser is a van for those who love to travel in comfort and luxury. With its many windows, spacious interior and ample storage space, the Cruiser offers a beautiful view wherever you go.", 
            type: "luxury" ,
            img : {
                imageUrl: "https://assets.scrimba.com/advanced-react/react-router/the-cruiser.png", 
                alt : "White modern campervan with a rooftop tent and front bull bar parked by the ocean with a couple sitting in the doorway"
            }
        })
        
        server.create("van", { 
            id: "6", 
            hostId: "123",
            name: "Green Wonder", 
            price: 70, 
            description: "With this van, you can take your travel life to the next level. The Green Wonder is a sustainable vehicle that's perfect for people who are looking for a stylish, eco-friendly mode of transport that can go anywhere.", 
            type: "rugged",
            img : {
                imageUrl: "https://assets.scrimba.com/advanced-react/react-router/green-wonder.png",
                alt : "Green and white high-top Volkswagen campervan parked by an alpine lake with pine trees and mountains behind it"
            }
        })
    },

    routes() {
        this.namespace = "api"
        this.logging = false

        this.get("/vans", (schema, request) => {
            return schema.vans.all()
        })

        this.get("/vans/:id", (schema, request) => {
            const id = request.params.id
            return schema.vans.find(id)
        })

        this.get("/host/vans", (schema, request) => {
            // Hard-code the hostId for now
            return schema.vans.where({ hostId: "123" })
        })

        this.get("/host/vans/:id", (schema, request) => {
            // Hard-code the hostId for now
            const id = request.params.id
            return schema.vans.findBy({ id, hostId: "123" })
        })
    }
})