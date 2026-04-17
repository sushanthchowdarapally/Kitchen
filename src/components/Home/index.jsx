import { useState, useEffect } from "react"
import Cookies from "js-cookie"
import Slider from "react-slick"
import { Link } from "react-router-dom"
import Header from "../Header"
import Footer from "../Footer"
import "./index.css"

const Home = () => {

    const [offersList, setOffersList] = useState([])
    const [restaurantsList, setRestaurantsList] = useState([])

    const [offersLoading, setOffersLoading] = useState(true)
    const [restaurantsLoading, setRestaurantsLoading] = useState(true)

    const [activePage, setActivePage] = useState(1)
    const [sortBy, setSortBy] = useState("Lowest")

    const limit = 9

    const getOffers = async () => {

        const jwtToken = Cookies.get("jwt_token")

        const apiUrl = "https://apis.ccbp.in/restaurants-list/offers"

        const options = {
            method: "GET",
            headers: {
                Authorization: `Bearer ${jwtToken}`,
            },
        }

        try {
            const response = await fetch(apiUrl, options)

            if (!response.ok) {
                setOffersLoading(false)
                return
            }

            const data = await response.json()

            const updatedData = data.offers.map(each => ({
                id: each.id,
                imageUrl: each.image_url,
            }))

            setOffersList(updatedData)
            setOffersLoading(false)

        } catch (error) {
            console.log(error)
            setOffersLoading(false)
        }

    }

    const getRestaurants = async () => {

        const jwtToken = Cookies.get("jwt_token")

        const offset = (activePage - 1) * limit

        const apiUrl = `https://apis.ccbp.in/restaurants-list?offset=${offset}&limit=${limit}&sort_by_rating=${sortBy}`

        const options = {
            method: "GET",
            headers: {
                Authorization: `Bearer ${jwtToken}`,
            },
        }

        try {
            const response = await fetch(apiUrl, options)

            if (!response.ok) {
                setRestaurantsLoading(false)
                return
            }

            const data = await response.json()

            const updatedRestaurants = data.restaurants.map(each => ({
                id: each.id,
                name: each.name,
                imageUrl: each.image_url,
                rating: each.user_rating.rating,
                cuisine: each.cuisine,
            }))

            setRestaurantsList(updatedRestaurants)
            setRestaurantsLoading(false)

        } catch (error) {
            console.log(error)
            setRestaurantsLoading(false)
        }


    }

    useEffect(() => {
        getOffers()
        getRestaurants()
    }, [activePage, sortBy])

    const settings = {
        dots: true,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
    }

    return (
        <> <Header />
            <div className="offers-container">

                {offersLoading ? (
                    <div testid="restaurants-offers-loader">
                        <p>Loading...</p>
                    </div>
                ) : (
                    <Slider {...settings}>
                        {offersList.map(each => (
                            <img
                                key={each.id}
                                src={each.imageUrl}
                                alt="offer"
                                className="offer-image"
                            />
                        ))}
                    </Slider>
                )}

            </div>

            <div className="restaurants-section">

                <div className="restaurants-header">
                    <h2>Popular Restaurants</h2>

                    <select
                        value={sortBy}
                        onChange={e => setSortBy(e.target.value)}
                    >
                        <option value="Lowest">Lowest</option>
                        <option value="Highest">Highest</option>
                    </select>
                </div>

                {restaurantsLoading ? (

                    <div testid="restaurants-list-loader">
                        <p>Loading...</p>
                    </div>

                ) : (

                    <ul className="restaurants-list">

                        {restaurantsList.map(each => (
                            <Link to={`/restaurant/${each.id}`} key={each.id} className="restaurant-link">
                                <li
                                    key={each.id}
                                    testid="restaurant-item"
                                    className="restaurant-card"
                                >

                                    <img src={each.imageUrl} alt="restaurant" />

                                    <div>
                                        <h3>{each.name}</h3>
                                        <p>{each.cuisine}</p>
                                        <p>⭐ {each.rating}</p>
                                    </div>

                                </li>
                            </Link>
                        ))}

                    </ul>

                )}

                <div className="pagination">

                    <button
                        testid="pagination-left-button"
                        onClick={() =>
                            activePage > 1 && setActivePage(activePage - 1)
                        }
                    >
                        ←
                    </button>

                    <span testid="active-page-number">
                        {activePage}
                    </span>

                    <button
                        testid="pagination-right-button"
                        onClick={() => setActivePage(activePage + 1)}
                    >
                        →
                    </button>

                </div>

            </div>

            <Footer />

        </>

    )
}

export default Home
