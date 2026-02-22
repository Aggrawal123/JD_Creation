import express from "express";
import { generateJD } from "../jdGenerator.js";


const router = express.Router();

router.post("/generate", async (req, res) => {
    try {
        const jd = await generateJD(req.body);
        res.status(200).json({ jd });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to generate job description" });
    }

});

export default router;
