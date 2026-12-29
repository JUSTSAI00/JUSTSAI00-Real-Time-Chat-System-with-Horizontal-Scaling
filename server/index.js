const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*' // Allow any frontend to connect while we test locally
  }
});

const PORT = 3001;

// Health check endpoint (NGINX will use this later)
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    server: 'Server 1'
  });
});

// Listen for real-time connections
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Listen for a chat message from a client
  socket.on('chat message', (msg) => {
    console.log(`Message received: ${msg}`);
    // Send it to ALL connected users
    io.emit('chat message', msg);
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

server.listen(PORT, () => {
  console.log(`Server 1 running on http://localhost:${PORT}`);
});