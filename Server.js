require("dotenv").config();
const express = require("express");
const http = require("http");
const connectDB = require("./config/db");
const cors = require("cors");
const app = express();
const path = require("path");
const admin = require("firebase-admin");
app.use(express.json());
app.use(cors({
  origin: "*", // Production mein yahan specific URL daalein
  methods: ["GET", "POST"]
}));

// firebase
// const serviceAccount = require("./BrainBoosterfirebase.json");
// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount)
// });


// DB
connectDB();

// Routes
app.use("/assets", express.static(path.join(__dirname, "assets")));

app.use("/api/RemoteConfig", require("./Routes/RemoteConfig"));
// app.use("/api/Tournament", require("./Routes/Tournament"));
// app.use("/api/UserStreak", require("./Routes/UserStreak"));
// app.use("/api/Notification", require("./Routes/Notification"));
// app.use("/api/Ads", require("./Routes/Ads"));
// app.use("/api/RandomUser", require("./Routes/RandomUser"));
// app.use("/api/GameLobby", require("./Routes/GameWallet"));
// app.use("/api/GameAnalytics", require("./Routes/GameAnalytics"));
// app.use("/api/Notification", require("./Routes/Notification"));
// ✅ Health check endpoint – yeh sab routes ke baad add karo
app.get('/health', (req, res) => {
  res.status(200).send('OK');  // ya res.json({ status: 'healthy' }) bhi kar sakti ho
});
// HTTP server
const server = http.createServer(app);

// 🔗 SOCKET ATTACH
// require("./Socket/Socket")(server,app);

const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
  console.log(`🚀 Server + Socket running on port ${PORT}`);
});



