import './SearchPage.css'
import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import Input from './search_input/input'

const API_URL = import.meta.env.VITE_API_URL

export default function SearchPage(){
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const { token } = useAuth()

    useEffect(()=>{
        async function loadPosts(){
            try{
                const res = await fetch (API_URL + "/api/posts", {
                    headers: { Authorization: `Bearer ${token}`}
                })
                const data = await res.json()
                if(!res.ok) return setError(data.error || "Nu s-au putut incarca videourile")
            
                setPosts(data)
            } catch(err){
                console.error(err)
                setError("Nu s-a putut contacta serverul")
            } finally{
                setLoading(false)
            }
        }

        loadPosts()
    }, [])



    return(
        <div className = "searchpage-wrapper">
            <div className = "searchbar-wrapper">
                <Input />
            </div>
            <div className = "video-container">
                <div className = "videos-wrapper">
                    {loading && <p className="videos-message">Loading...</p>}
                    {error && <p className="videos-message">{error}</p>}
                    {!loading && !error && posts.length === 0 && (
                        <p className='videos-message'>Nu exista inca nicio postare</p>
                    )}

                    <div className = "videos-list">
                        {posts.map((post)=> (
                            <div className = "video-card" key={post._id}>
                                <div className = "video-thumb">
                                    <span className="video-play">▶</span>
                                </div>
                                <p className="video-title">{post.title}</p>
                                <p className="video-meta">
                                    {post.author?.name}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className = "most-liked-wrapper">
                    <ul>
                        <li>Top 1</li>
                        <li>Top 2</li>
                        <li>Top 3</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}