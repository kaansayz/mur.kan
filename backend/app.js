const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: { origin: '*' }
});

app.use(cors());
app.use(express.json());

// SQLite veri tabanı bağlantısı
const db = new sqlite3.Database('./murkan.db', (err) => {
  if (err) {
    console.error('SQLite bağlantısı başarısız:', err);
  } else {
    console.log('SQLite bağlantısı başarılı.');
  }
});

// Örnek ana rota
app.get('/', (req, res) => {
  res.send({ msg: "Mur.Kan POS Backend çalışıyor!" });
});

// Sunucu başlatma
const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`Backend sunucusu ${PORT} portunda çalışıyor.`);
});

io.on("connection", (socket) => {
  console.log("Bir kullanıcı bağlandı:", socket.id);
  socket.on("disconnect", () => {
    console.log("Kullanıcı ayrıldı:", socket.id);
  });
});

module.exports = { app, server, db, io };