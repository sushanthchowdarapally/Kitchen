import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { FaCheckCircle } from "react-icons/fa"
import Header from "../Header"
import Footer from "../Footer"
import "./index.css"

const Cart = () => {

    const [isOrderPlaced, setIsOrderPlaced] = useState(false)
    const [cartItems, setCartItems] = useState(() => {
        const storedCart = localStorage.getItem("cartData")
        return storedCart ? JSON.parse(storedCart) : []
    })

    useEffect(() => {
        localStorage.setItem("cartData", JSON.stringify(cartItems))
    }, [cartItems])

    const updateLocalStorage = updatedCart => {
        localStorage.setItem("cartData", JSON.stringify(updatedCart))
        setCartItems(updatedCart)
    }

    const incrementQuantity = id => {

        const updatedCart = cartItems.map(item => {
            if (item.id === id) {
                return { ...item, quantity: item.quantity + 1 }
            }
            return item
        })

        updateLocalStorage(updatedCart)

    }

    const decrementQuantity = id => {

        const updatedCart = cartItems
            .map(item => {
                if (item.id === id) {
                    return { ...item, quantity: item.quantity - 1 }
                }
                return item
            })
            .filter(item => item.quantity > 0)

        updateLocalStorage(updatedCart)

    }

    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.cost * item.quantity,
        0
    )



    const onClickPlaceOrder = () => {
        setIsOrderPlaced(true)
        setCartItems([])
        localStorage.removeItem("cartData")
    }

    if (isOrderPlaced) {
        return (
            <>
                <Header />
                <div className="payment-successful-container">
                    <FaCheckCircle className="success-icon" />
                    <h1 className="success-heading">Payment Successful</h1>
                    <p className="success-description">
                        Thank you for ordering<br />
                        Your payment is successfully completed.
                    </p>
                    <Link to="/">
                        <button type="button" className="home-btn-success">
                            Go To Home Page
                        </button>
                    </Link>
                </div>
            </>
        )
    }

    if (cartItems.length === 0) {
        return (
            <> <Header /> <div className="empty-cart"> <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
                alt="empty cart"
            /> <h2>Your cart is empty</h2> </div>
            </>
        )
    }

    return (
        <> <Header />

            <div className="cart-page-body">
                <div className="cart-container">

                    {/* Table Headers */}
                    <div className="cart-table-header">
                        <p className="header-cell item-header">Item</p>
                        <p className="header-cell qty-header">Quantity</p>
                        <p className="header-cell price-header">Price</p>
                    </div>

                    <ul className="cart-list">

                        {cartItems.map(item => (
                            <li key={item.id} testid="cartItem" className="cart-item">

                                <div className="cart-item-info">
                                    <img src={item.imageUrl} alt={item.name} className="cart-item-image" />
                                    <h3 className="cart-item-name">{item.name}</h3>
                                </div>

                                <div className="cart-quantity-section">
                                    <div className="quantity-controls">
                                        <button
                                            testid="decrement-quantity"
                                            className="qty-btn"
                                            onClick={() => decrementQuantity(item.id)}
                                        >
                                            -
                                        </button>
                                        <p testid="item-quantity" className="qty-value">
                                            {item.quantity}
                                        </p>
                                        <button
                                            testid="increment-quantity"
                                            className="qty-btn"
                                            onClick={() => incrementQuantity(item.id)}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="cart-price-section">
                                    <p className="cart-item-price">₹ {item.cost}.00</p>
                                </div>

                            </li>
                        ))}

                    </ul>

                    <hr className="dashed-line" />

                    <div className="total-container">
                        <h2 className="total-label">Order Total :</h2>
                        <div className="total-value-container">
                            <h2 testid="total-price" className="total-value">
                                ₹{totalPrice}.00
                            </h2>
                            <button className="place-order-btn" onClick={onClickPlaceOrder}>
                                Place Order
                            </button>
                        </div>
                    </div>

                </div>
            </div>

            <Footer />

        </>

    )
}

export default Cart
