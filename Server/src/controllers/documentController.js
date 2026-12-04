import Document from "../models/Document.js";

export const createDocument= async(req,res)=>{

    try{
        const { title } =req.body;
        const newDocument= new Document({title});
        const savedDocument= await newDocument.save();
        res.status(201).json(savedDocument);
        }
        catch(error){
            res.status(500).json({message: "Failed to create document", error: error.message});
        }
}