import "dotenv/config"
import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const app = express();
const PORT = process.env.PORT

app.use(cors())
app.use(express.json())

mongoose
    .connect(process.env.MONGO_URI)
    .then(()=> console.log("Connected to MongoDB"))
    .catch((e)=> console.error(e))

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim:true },
        phone: { type: String, required: true, trim:true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true},
        password: { type: String, required: true},
    },
    {
        timestamps: true
    }
)

const TAGS = ["Gaming", "Travel"]

const postSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true, maxlength: 100},
        description: {type: String, default: "", trim: true, maxlength: 500},
        tags: [{type: String, enum: TAGS}],
        author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true}
    },
    {
        timestamps: true
    }
)

const User = mongoose.model('User', userSchema);
const Post = mongoose.model("Post", postSchema);



function requireAuth(req, res, next) {
  const header = req.headers.authorization || ""
  const token = header.startsWith("Bearer ") ? header.slice(7) : null

  if (!token) {
    return res.status(401).json({ error: "Nu esti logat" })
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    req.userId = payload.id
    next()
  } catch {
    res.status(401).json({ error: "Token invalid sau expirat" })
  }
}

app.get("/api/me", requireAuth, async (req, res) => {
  const user = await User.findById(req.userId).select("-password")
  if (!user) {
    return res.status(404).json({ error: "Utilizatorul nu a fost gasit" })
  }
  res.json(user)
})

app.put("/api/me", requireAuth, async (req, res) => {
    try{
        const {name} = req.body
        if(typeof name != "string" || !name.trim()){
            return res.status(400).json({error: "Numele nu poate fi gol"})
        }
        
        const user = await User.findByIdAndUpdate(
            req.userId,
            {name},
            {new: true, runValidators: true}
        ).select("-password")

        if(!user){
            return res.status(404).json({error: "Utilizatorul nu a fost gasit"})
        }
        res.json(user)
    } catch (err){
        console.error(err)
        res.status(500).json({error: "Eroare de server"})
    }
})

app.post("/api/signup", async (req, res)=>{
    try{
        const {name, phone, email, password} = req.body

        if(!name || !phone || !email || !password){
            return res.status(400).json({error: "Toate campurile sunt necesare!"})
        }
        if(!/^\S+@\S+\.\S+$/.test(email)) {
            return res.status(400).json({error: "Adresa de mail invalida"})
        }
        if (!/^\+?[0-9\s-]{7,15}$/.test(phone)) {
            return res.status(400).json({error: "Telefon invalid"})
        }
        if (password.length < 8) {
            return res.status(400).json({error: "Password must be at least 8 characters"})
        }

        const hashed = await bcrypt.hash(password, 10)
        const user = await User.create({name, phone, email, password: hashed})

        res.status(201).json({id: user._id, name: user.name, email: user.email })
    } catch(err){
        if(err.code === 11000){
            return res.status(409).json({error: "Email deja folosit"})
        }
        console.error(err)
        res.status(500).json({error: "Eroare de server"})
    }
})

app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ error: "Completati toate campurile" })
        }

        const user = await User.findOne({ email: email.toLowerCase().trim() })
        const passwordOk = user && (await bcrypt.compare(password, user.password))

        if (!passwordOk) {
            return res.status(401).json({ error: "Email sau parola invalida" })
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" })

        res.json({
            token,
            user: { id: user._id, name: user.name, email: user.email },
        })
    }catch (err) {
        console.error(err)
        res.status(500).json({ error: "Eroare de server" })
    }
})

app.post("/api/posts", requireAuth, async (req, res) => {
    try{
        const { title, description, tags = [] } = req.body

        if(typeof title !== "string" || !title.trim()){
            return res.status(400).json({error: "Titlul nu poate sa fie gol"})
        }
        if(description !== undefined && (typeof description !== "string" || description.length>500)){
            return res.status(400).json({error: "Descrierea trebuie sa aibe maxim 500 de caractere"})
        }
        if(!Array.isArray(tags) || tags.length > 3 || !tags.every((t) => TAGS.includes(t))) {
            return res.status(400).json({error: "Taguri invalide (maxim 3)"})
        }

        const post = await Post.create({
            title,
            description: description || "",
            tags: [...new Set(tags)],
            author: req.userId
        })

        res.status(201).json(post)
    } catch(err){
        console.error(err)
        res.status(500).json({error: "Eroare de server"})
    }
})

app.get("/api/posts/mine", requireAuth, async (req, res) => {
    try{
        const posts = await Post.find({author: req.userId}).sort({createdAt: -1})
        res.json(posts)
    } catch(err){
        console.error(err)
        res.status(500).json({error: "Eroare de server"})
    }
})

app.get("/api/posts", requireAuth, async (req, res) => {
    try{
        const posts = await Post.find()
            .sort({createdAt: -1})
            .populate("author", "name")
        res.json(posts)
    } catch(err){
        consoler.error(err)
        res.status(500).json({error: "Eroare de server"})
    }
})

app.listen(PORT, ()=>{
    console.log("Server running")
})