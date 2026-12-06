import {createDocument,getDocuments} from "../controllers/documentController.js"; 
import express from "express";

const router= express.Router();


router.post("/createDocument",createDocument);
router.get("/getDocuments",getDocuments);

export default router;