
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();


app.use(cors());
app.use(express.json());


app.use((req, res, next) => {
    console.log("REQUEST RECEIVED:", req.method, req.url);
    next();
});


const db = require("./config/db");



app.get("/api/test", (req, res) => {
    console.log("TEST ROUTE HIT!");

    res.status(200).json({
        success: true,
        message: "API is working!"
    });
});



const authRoutes = require("./routes/authroutes");
app.use("/api/auth", authRoutes);



app.post("/api/orders", async (req, res) => {

    try {
        const {
            customer_name,
            phone,
            address,
            note,
            items,
            total_amount
        } = req.body;

        
        if (
            !customer_name ||
            !phone ||
            !address ||
            !Array.isArray(items) ||
            items.length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide name, phone, address and cart items"
            });
        }

        
        const [orderResult] = await db.execute(
            `INSERT INTO orders
            (customer_name, phone, address, note, total_amount)
            VALUES (?, ?, ?, ?, ?)`,
            [
                customer_name,
                phone,
                address,
                note || null,
                total_amount
            ]
        );

        const orderId = orderResult.insertId;

        
        for (const item of items) {

            await db.execute(
                `INSERT INTO order_items
                (order_id, product_name, price, quantity)
                VALUES (?, ?, ?, ?)`,
                [
                    orderId,
                    item.name,
                    item.price,
                    item.qty
                ]
            );
        }

       
        console.log("ORDER PLACED SUCCESSFULLY:", orderId);

        return res.status(201).json({
            success: true,
            message: "Order placed successfully!",
            orderId: orderId
        });

    } catch (error) {

        console.error("Place Order Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error. Could not place order."
        });
    }
});



app.get("/", (req, res) => {
    res.send("Grocery Backend is Running!");
});



app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found",
        requestedUrl: req.originalUrl
    });
});



const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
   
    console.log("Grocery Backend Started");
    console.log("TEST ROUTE REGISTERED");
    console.log(`Server running on port ${PORT}`);
   
});
