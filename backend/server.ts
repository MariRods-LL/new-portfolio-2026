import "dotenv/config";
import express from "express";
import cors from "cors";

import contactRoutes from "./src/routes/contact.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;


const allowedOrigins = [
  "http://localhost:5173",
  "https://marirods-ll.github.io/new-portfolio-2026/",
  "https://marirods-ll.github.io/",
  "https://new-portfolio-2026-orf9.onrender.com/api/contact",
  "https://new-portfolio-2026-orf9.onrender.com/",
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Origem não autorizada pelo CORS"));
    }
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());

app.get("/", (_req, res) => {
    res.json({
        mensagem: "API website is working."
    });
});

app.use("/api/contact", contactRoutes);

app.listen(PORT, () => {
    console.log(`Server => localhost/${PORT}`);
});