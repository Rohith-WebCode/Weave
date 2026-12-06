import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom"

const Dashboard = () => {
 const [Loading, setLoading] = useState(true);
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
      
      console.log(documents);
      
  return (
    <div>
        <h1>Dashboard</h1>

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