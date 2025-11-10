const Checkout = () => {
    const [shippingInfo, setShippingInfo] = React.useState({
        name: '',
        address: '',
        city: '',
        postalCode: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setShippingInfo({ ...shippingInfo, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle order submission logic here
        console.log('Order submitted:', shippingInfo);
    };

    return (
        <div>
            <h2>Checkout</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input type="text" name="name" value={shippingInfo.name} onChange={handleChange} required />
                </div>
                <div>
                    <label>Address:</label>
                    <input type="text" name="address" value={shippingInfo.address} onChange={handleChange} required />
                </div>
                <div>
                    <label>City:</label>
                    <input type="text" name="city" value={shippingInfo.city} onChange={handleChange} required />
                </div>
                <div>
                    <label>Postal Code:</label>
                    <input type="text" name="postalCode" value={shippingInfo.postalCode} onChange={handleChange} required />
                </div>
                <button type="submit">Complete Order</button>
            </form>
        </div>
    );
};

export default Checkout;