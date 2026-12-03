import mongoose from "mongoose";

const documentSchema= new mongoose.Schema(
    {
       title: { 
        type: String,
        default: 'Untitled',
        trim: true
     },
    },
    {timestamps: true}
)

export default mongoose.model("Document", documentSchema)