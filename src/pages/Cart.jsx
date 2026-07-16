import useCart from "../hooks/useCart";


function Cart() {

    const {
        cart,
        increaseQuantity,
        decreaseQuantity,
        removeItem
    } = useCart();

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * 85 * item.quantity,
        0
    );

    return (
        <div className="cart-page">

            <h1>Checkout Items</h1>
            {
                cart.length === 0 ? (
                    <div className="empty-cart">
                        <h2>
                            Your cart is empty 😔
                        </h2>

                        <p> Add some products from the store </p>
                    </div>
                ) :
                    <div className="cart-container">

                        <div className="cart-items">
                            {
                                cart.map((item) => (
                                    <div className="cart-card" key={item.id}>
                                        <img src={item.image} alt={item.title} className="cart-image" />

                                        <div className="cart-details">
                                            <h3>{item.title}</h3>

                                            <p className="price">
                                                {new Intl.NumberFormat("en-IN", {
                                                    style: "currency",
                                                    currency: "INR",
                                                }).format(item.price * 85)}
                                            </p>

                                            <div className="quantity">
                                                <button onClick={() => decreaseQuantity(item.id)}>-</button>
                                                <span>{item.quantity}</span>
                                                <button onClick={() => increaseQuantity(item.id)}>+</button>
                                            </div>
                                        </div>

                                        <div className="cart-actions">
                                            <button
                                                className="remove-btn"
                                                onClick={() => removeItem(item.id)}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>

                        <div className="cart-summary">
                            <h2>Order Summary</h2>
                            <hr />

                            <div className="summary-row">
                                <span>Products</span>
                                <span>{cart.length}</span>
                            </div>

                            <div className="summary-row">
                                <span>Total Items</span>
                                <span>{totalItems}</span>
                            </div>

                            <div className="summary-row">
                                <span>Delivery</span>
                                <span>FREE</span>
                            </div>

                            <hr />

                            <div className="summary-total">
                                <span>Total</span>

                                <span>
                                    {new Intl.NumberFormat("en-IN", {
                                        style: "currency",
                                        currency: "INR",
                                    }).format(totalPrice)}
                                </span>
                            </div>

                            <button className="checkout-btn">
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
            }
        </div>
    )
}

export default Cart;