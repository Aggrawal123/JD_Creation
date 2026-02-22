import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import jdRoutes from "./routes/jdRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Error handling middleware for JSON parsing errors
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        console.error("Invalid JSON received:", err.message);
        return res.status(400).json({ error: "Invalid JSON format: " + err.message });
    }
    next();
});
app.use("/api", jdRoutes);

app.get("/", (req, res) => {
    res.send("Hello I am a root Node");
})
app.listen(9090, () => {
    console.log("App is Listening to the port");
});