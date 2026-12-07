import "dotenv/config";

import express from "express";
import cors from "cors";

import contactRoutes from "./src/routes/contact.routes.js";

const app = express();

const PORT = process.env.PORT || 3000;

// CORS
app.use(cors({
    origin: process.env.FRONTEND_URL
}));

// I JSON
app.use(express.json({
    limit: "10kb"
}));


app.get("/", (req, res) => {

    res.json({
        mensagem: "API website is working."
    });

});


app.use("/api/contact", contactRoutes);

app.listen(PORT, () => {

    console.log(`Server =>  localhost/${PORT}`);

});