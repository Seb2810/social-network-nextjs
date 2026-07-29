/* eslint-disable @typescript-eslint/no-require-imports */
const { createServer } = require('http');
const { Server } = require('socket.io');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();
const onlineUsers = new Map(); // userId -> socketId

app.prepare().then(() => {
  const httpServer = createServer((req, res) => {
    handle(req, res);
  });

  const io = new Server(httpServer, {
    cors: {
      origin: '*',
    },
  });

  io.on('connection', (socket) => {
    console.log('🔥 user socket connected:', socket.id);

    // USER CONNECTED
    socket.on('userConnected', (userId) => {
      console.log('🟢 userConnected:', userId);

      socket.userId = Number(userId);

      onlineUsers.set(Number(userId), socket.id);

      console.log('🔥 onlineUsers connected:', onlineUsers);

      io.emit('onlineUsers', Array.from(onlineUsers.keys()));
    });

    // rejoindre une conversation
    socket.on('joinConversation', (conversationId) => {
      socket.join(`room_${conversationId}`);
    });

    // envoyer message
    socket.on('sendMessage', (msg) => {
      console.log('📤 message reçu serveur:', msg);
      io.to(`room_${msg.conversationId}`).emit('newMessage', msg);
    });

    socket.on('disconnect', () => {
      console.log('User disconnected');
      // remove user from online users
      for (const [userId, socketId] of onlineUsers.entries()) {
        if (socketId === socket.id) {
          onlineUsers.delete(userId);
          break;
        }
      }
      // broadcast updated list of online users
      io.emit('onlineUsers', Array.from(onlineUsers.keys()));
    });
  });

  httpServer.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
  });
});
