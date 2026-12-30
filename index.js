const express = require('express');
const app = express();
const PORT = 4000;
const http = require('http');
const { Server } = require('socket.io');
const server = http.createServer(app);
const io = new Server(server);
app.use(express.static('PUBLIC'));
io.on("connection", (socket) => {
    console.log("A user connected chat",socket.id);
    socket.on("chatMessage", (message) => {
        console.log("A user sent a message",message);
        io.emit("chatMessage",message);
    });
    socket.on("disconnect", () => {
        console.log("A user disconnected chat",socket.id);
    });
});

server.listen(PORT, () => {
    console.log(`Server is running with http://localhost:${PORT}`);
});