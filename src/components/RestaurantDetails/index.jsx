import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import Cookies from "js-cookie"

import Header from "../Header"
import "./index.css"

const RestaurantDetails = () => {

    const { id } = useParams()

    const [restaurantData, setRestaurantData] = useState({})
    const [foodItems, setFoodItems] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [cartData, setCartData] = useState(() => {
        const localData = localStorage.getItem("cartData")
        return localData ? JSON.parse(localData) : []
    })

    const getRestaurantDetails = async () => {

        try {

            const jwtToken = Cookies.get("jwt_token")

            const apiUrl = `https://apis.ccbp.in/restaurants-list/${id}`

            const options = {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${jwtToken}`,
                },
            }

            const response = await fetch(apiUrl, options)

            if (!response.ok) {
                setIsLoading(false)
                return
            }

            const data = await response.json()

            const foodItemsData = data.food_items || []

            const updatedFoodItems = foodItemsData.map(each => ({
                id: each.id,
                name: each.name,
                cost: each.cost,
                imageUrl: each.image_url,
                foodType: each.food_type,
            }))

            const updatedRestaurantData = {
                name: data.name,
                cuisine: data.cuisine,
                rating: data.rating,
                costForTwo: data.cost_for_two,
                imageUrl: data.image_url,
            }

            setRestaurantData(updatedRestaurantData)
            setFoodItems(updatedFoodItems)

        } catch (error) {

            console.log(error)

        } finally {

            setIsLoading(false)

        }
    }

    useEffect(() => {
        getRestaurantDetails()
    }, [id])

    const onIncrementQuantity = (id) => {
        const updatedCart = cartData.map(each => {
            if (each.id === id) {
                return { ...each, quantity: each.quantity + 1 }
            }
            return each
        })
        setCartData(updatedCart)
        localStorage.setItem("cartData", JSON.stringify(updatedCart))
    }

    const onDecrementQuantity = (id) => {
        const item = cartData.find(each => each.id === id)
        if (item.quantity === 1) {
            const updatedCart = cartData.filter(each => each.id !== id)
            setCartData(updatedCart)
            localStorage.setItem("cartData", JSON.stringify(updatedCart))
        } else {
            const updatedCart = cartData.map(each => {
                if (each.id === id) {
                    return { ...each, quantity: each.quantity - 1 }
                }
                return each
            })
            setCartData(updatedCart)
            localStorage.setItem("cartData", JSON.stringify(updatedCart))
        }
    }

    const addToCart = item => {

   const existingItem = cartData.find(each => each.id === item.id)

   if (existingItem) {
      onIncrementQuantity(item.id)
   } else {
      const newItem = { ...item, quantity: 1 }
      const updatedCart = [...cartData, newItem]

      setCartData(updatedCart)
      localStorage.setItem("cartData", JSON.stringify(updatedCart))
   }
}


    return (
        <>
            <>
                <Header />

                {isLoading ? (
                    <div testid="restaurant-details-loader" className="loader">
                        <p>Loading...</p>
                    </div>
                ) : (
                    <div className="restaurant-details-container">

                        {/* Restaurant Banner */}
                        <div className="restaurant-banner">

                            <img
                                src={restaurantData.imageUrl}
                                alt="restaurant"
                                className="restaurant-image"
                            />

                            <div className="restaurant-info">

                                <h1 className="restaurant-name">
                                    {restaurantData.name}
                                </h1>

                                <p className="restaurant-cuisine">
                                    {restaurantData.cuisine}
                                </p>

                                <p className="restaurant-rating">
                                    ⭐ {restaurantData.rating}
                                </p>

                                <p className="restaurant-cost">
                                    ₹ {restaurantData.costForTwo} Cost for two
                                </p>

                            </div>

                        </div>


                        {/* Food Items */}
                        <ul className="food-items-list">

                            {foodItems.map(each => {
                                const cartItem = cartData.find(item => item.id === each.id)
                                const quantity = cartItem ? cartItem.quantity : 0


                                return (
                                    <li
                                        key={each.id}
                                        testid="foodItem"
                                        className="food-card"
                                    >

                                        <img
                                            src={each.imageUrl}
                                            alt={each.name}
                                            className="food-image"
                                        />

                                        <div className="food-details">

                                            <h3 className="food-name">
                                                {each.name}
                                            </h3>

                                            <p className="food-cost">
                                                ₹ {each.cost}
                                            </p>

                                            {quantity === 0 ? (
                                                <button
                                                    className="add-button"
                                                    onClick={() => addToCart(each)}
                                                >
                                                    ADD
                                                </button>
                                            ) : (
                                                <div className="quantity-controls">
                                                    <button testid="decrement-count" className="qty-btn" onClick={() => onDecrementQuantity(each.id)}>-</button>
                                                    <span testid="active-count" className="qty-count">{quantity}</span>
                                                    <button testid="increment-count" className="qty-btn" onClick={() => onIncrementQuantity(each.id)}>+</button>
                                                </div>
                                            )}

                                        </div>

                                    </li>
                                )
                            })}

                        </ul>

                    </div>
                )}
            </>
        </>

    )
}

export default RestaurantDetails
