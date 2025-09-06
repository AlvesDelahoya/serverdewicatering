import User from "../models/User.js"

// Update User CartData : /api/cart/update

export const updateCart = async (req, res) => {
    try {
        const { userId, cartItems } = req.body
        if (cartItems !== undefined) {
            await User.findByIdAndUpdate(userId, { cartItems })
        }
        const user = await User.findById(userId)
        res.json({ success: true, message: "Cart Updated", cartItems: user.cartItems })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}
