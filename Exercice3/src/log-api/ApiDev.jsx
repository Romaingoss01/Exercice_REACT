import { useEffect, useState } from "react";
import { fetchPost } from "./MonApi";

export default function ApiDev() {

    const [post,setPost] = useState(null);
    const [error, setError] = useState("");

    const copyToClipboard = async () => {
    if (!post) return;
    try {
      await navigator.clipboard.writeText(`"${post.quote}" - ${post.author}`);
    } catch (e) {
      console.error("Erreur lors de la copie", e);
    }
  };

    useEffect(() => {
        fetchPost(1)
            .then(data => {setPost(data)})
            .catch(e => setError(e.message))
    },[])

    if(error) return <p>Erreur : {error}</p>
    if(!post) return <p>Chargement...</p>



  return (
    <div style={{ padding: "1rem", border: "1px solid #ccc", borderRadius: "8px", maxWidth: "500px", margin: "auto" }}>
      <p>Citation : "{post.quote}"</p>
      <p>{post.author}</p>
      <button onClick={copyToClipboard}>Copier</button>
    </div>
  )
}