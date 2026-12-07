import "./Profile.css"
import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import placeholderAvatar from "../../assets/Person.svg"

const API_URL = import.meta.env.VITE_API_URL
const TAGS = ["Gaming", "Travel"]

export default function ProfilePage(){
    const { token, logout } = useAuth()

    const [profile, setProfile] = useState(null)
    const [name, setName] = useState("")
    const [error, setError] = useState("")
    const [message, setMessage] = useState("")
    const [saving, setSaving] = useState(false)

    const [posts, setPosts] = useState([])
    const [showForm, setShowForm] = useState(false)
    const [showEdit, setShowEdit] = useState(false)
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [selectedTags, setSelectedTags] = useState([])
    const [creating, setCreating] = useState(false)

    useEffect(() => {
        async function loadProfile(){
            try {
                const res = await fetch(API_URL + "/api/me", {
                    headers: { Authorization: `Bearer ${token}` }
                })
                if (res.status === 401) return logout()

                const data = await res.json()
                if (!res.ok) return setError(data.error || "Nu s-a putut incarca profilul")

                setProfile(data)
                setName(data.name)
            } catch (err) {
                console.error(err)
                setError("Nu s-a putut contacta serverul")
            }
        }

        async function loadPosts(){
            try{
                const res = await fetch(API_URL + "/api/posts/mine", {
                    headers: {Authorization: `Bearer ${token}`}
                })
                if(res.status === 401) return logout()

                const data = await res.json()
                if(!res.ok) return setError(data.error || "Nu s-au putut incarca postarile")

                setPosts(data)
            } catch (err){
                console.error(err)
                setError("Nu s-a putut contacta serverul")
            }
        }

        loadProfile()
        loadPosts()
    }, [token])

    async function handleCreatePost(){
        setError("")
        setMessage("")
        if(!title.trim()){
            return setError("Titlul nu poate fi gol")
        }

        setCreating(true)
        try{
            const res = await fetch (API_URL + "/api/posts", {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({title, description, tags: selectedTags})
            })
            if (res.status === 401) return logout()
            
            const data = await res.json()
            if(!res.ok){
                setError(data.error || "Ceva s-a intampat gresit")
            }else{
                setPosts([data, ...posts])
                closeForm()
                setMessage("Postare creata")
            }
        } catch(err){
            console.error(err)
            setError("Nu s-a putut contacta serverul")
        } finally{
            setCreating(false)
        }
    }

    async function handleSave(){
        setError("")
        setMessage("")
        if (!name.trim()) {
            return setError("Numele nu poate fi gol")
        }

        setSaving(true)
        try {
            const res = await fetch(API_URL + "/api/me", {
                method: "PUT",
                headers: {
                    "content-type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ name })
            })
            if (res.status === 401) return logout()

            const data = await res.json()
            if (!res.ok) {
                setError(data.error || "Ceva s-a intamplat gresit")
            } else {
                setProfile(data)
                setShowEdit(false)
                setMessage("Profi salvat")
            }
        } catch (err) {
            console.error(err)
            setError("Nu s-a putut contacta serverul")
        } finally {
            setSaving(false)
        }
    }

    function toggleTag(tag){
        setSelectedTags((prev)=>
            prev.includes(tag)
                ? prev.filter((t)=> t !== tag)
                : [...prev, tag]
        )
    }

    function closeForm(){
        setShowForm(false)
        setTitle("")
        setDescription("")
        setSelectedTags([])
        setError("")
    }

    function openEdit(){
        setName(profile.name)
        setError("")
        setMessage("")
        setShowEdit(true)
    }

    function closeEdit(){
        setShowEdit(false)
        setError("")
    }

    if (!profile) {
        return <p>{error || "Loading..."}</p>
    }

    return (
        <div className="profile-container">
            <div className="profile-wrapper">
                <img className="avatar" src={placeholderAvatar} />

                <div className="profile-fields">
                    <p className="profile-name">{profile.name}</p>
                    <p className="profile-email">{profile.email}</p>
                </div>

                <button className="edit-profile-button" onClick={openEdit}>
                    Edit profile
                </button>
            </div>
                <div className="videos-header">
                    <button
                    onClick={()=>{
                        setShowForm(true)
                    }}>
                        Create Post
                    </button>
                    <p>My Vlogs</p>
                    <button>Filters</button>
                </div>

            {showForm && (
                <div className="modal-overlay" onClick={closeForm}>
                    <div
                        className="modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-header">
                            <p>Create a post</p>
                            <button className="modal-close" onClick={closeForm}>×</button>
                        </div>

                        <input
                            placeholder="Video name"
                            value={title}
                            maxLength={100}
                            onChange={(e) => setTitle(e.target.value)}
                        />

                        <textarea
                            placeholder="Description"
                            value={description}
                            maxLength={500}
                            rows={4}
                            onChange={(e) => setDescription(e.target.value)}
                        />

                        <div className="tag-list">
                            {TAGS.map((tag) => (
                                <button
                                    key={tag}
                                    className={`tag ${selectedTags.includes(tag) ? "selected" : ""}`}
                                    onClick={() => toggleTag(tag)}
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>

                        {error && <p className="modal-error">{error}</p>}

                        <div className="modal-actions">
                            <button onClick={closeForm}>Cancel</button>
                            <button disabled={creating} onClick={handleCreatePost}>
                                {creating ? "Posting..." : "Post"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {showEdit && (
                <div className="modal-overlay" onClick={closeEdit}>
                    <div
                        className="modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-header">
                            <p>Edit profile</p>
                            <button className="modal-close" onClick={closeEdit}>×</button>
                        </div>

                        <input
                            placeholder="Display name"
                            value={name}
                            maxLength={50}
                            onChange={(e) => setName(e.target.value)}
                        />

                        {error && <p className="modal-error">{error}</p>}

                        <div className="modal-actions">
                            <button onClick={closeEdit}>Cancel</button>
                            <button disabled={saving} onClick={handleSave}>
                                {saving ? "Saving..." : "Save"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {error && <p className="error-message">{error}</p>}
            {message && <p className="success-message">{message}</p>}

            {posts.length === 0 && <p className="no-posts">Nu ai nicio postare inca.</p>}

            <div className="posts-grid">
                {posts.map((post) => (
                    <div className="post-card" key={post._id}>
                        <div className="thumbnail">
                            <span className="play-icon">▶</span>
                        </div>
                        <p className="post-title">{post.title}</p>
                        <p className="post-date">{new Date(post.createdAt).toLocaleDateString()}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}