import "dotenv/config"
import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import bcrypt from "bcrypt"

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
        email: { type: String, require: true, unique: true, lowercase: true, trim: true},
        password: { type: String, required: true},
    },
    {
        timestamps: true
    }
)

const User = mongoose.model('User', userSchema);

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

app.listen(PORT, ()=>{
    console.log("Server running")
})