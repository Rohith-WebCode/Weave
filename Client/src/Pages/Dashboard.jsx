import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom"

const Dashboard = () => {
 const [Loading, setLoading] = useState(true);
 const navigate = useNavigate()   
 const [documents, setDocuments] = useState([]);
 const [error, setError] = useState(null);

 useEffect(() => {
    const fetchDocuments = async () => {
        try {
            const response = await fetch("http://localhost:3000/api/documents/getDocuments");
            if(!response.ok){
              throw new Error("Failed to fetch documents");
            }
     const data = await response.json();
     setDocuments(data);
     setLoading(false);
          }
          catch(error){
            setError(error.message);
            setLoading(false);
          }
        }
        fetchDocuments();
      }, []);


  const handleNewDoc = async()=>{
    try{
      const response = await fetch("http://localhost:3000/api/documents/createDocument",{
        method:"POST",
        headers:{
          "content-type":"application/json"
        },
        body:JSON.stringify({})
      })
     if(!response.ok)throw new Error("Failed to create document");
     const newDoc= await response.json();
     navigate(`/doc/${newDoc._id}`);
    }
    catch(error){
      setError(error.message);
    }
  
  }
      
  return (
    <div>
        <h1>Dashboard</h1>

        <button onClick={handleNewDoc}>Create Document</button>

        {Loading && <p>Loading...</p>}
        {error && <p>Error: {error}</p>}
        <ul>
          {documents.map((doc) => (
            <li key={doc._id}>{doc.title}</li>
          ))}
        </ul>
    </div>
  )
}


export default Dashboard