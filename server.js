const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend Connected Successfully");
});

// Sample API
app.get("/products", (req, res) => {
    res.json([
        {
            name: "Tomato",
            price: 40
        },
        {
            name: "Potato",
            price: 30
        }
    ]);
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});