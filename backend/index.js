import express from "express";
import mongoose from "mongoose";
import cors from "cors"
import dotenv from "dotenv";
import envConfig from "./config/envConfig.js";
import todoRoutes from "./routes/todo.routes.js";
import userRoutes from "./routes/user.routes.js";

dotenv.config()

const app = express();

app.use(cors());
app.use(express.json());

mongoose
    .connect(envConfig.db.URL)
    .then(() => {
        console.log("Mongoose connected");
    }).catch((err) => {
        console.log("MongoDb connection error", err)
    });

const PORT = envConfig.general.PORT || 4800;

app.get("/", (req,res) => {
    res.send("Server is running");
})

app.use("/api/todo", todoRoutes);
app.use("/api/user", userRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})
