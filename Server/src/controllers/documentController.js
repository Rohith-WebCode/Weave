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

export const getDocuments= async(req,res)=>{
    try{
        const documents = await Document.find().sort({ updatedAt: -1 });
        res.status(200).json(documents);
    }
    catch(error){
        res.status(500).json({message: "Failed to retrieve documents", error: error.message});
    }
}