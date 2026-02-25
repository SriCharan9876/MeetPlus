import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import connectDB from "./config/db";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
    },
});

connectDB();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server Running");
});

io.on("connection", (socket) => {
    console.log("User Connected: ", socket.id);

    socket.on("join-meeting", (meetingID) => {
        console.log("User Joined Meeting: ", meetingID);
        socket.join(meetingID);
    });

    socket.on("send-message", ({ meetingId, message }) => {
        console.log("Message Sent: ", message);
        io.to(meetingId).emit("receive-message", message);
    });

    socket.on("disconnect", () => {
        console.log("User Disconnected: ", socket.id);
    });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});