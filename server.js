import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const playlists = {
  happy: ["Sunroof – Nicky Youre", "Golden Hour – JVKE", "Good Life – OneRepublic", "Levitating – Dua Lipa"],
  sad: ["Let Her Go – Passenger", "Someone Like You – Adele", "All I Want – Kodaline"],
  anxious: ["Breathe – Pink Floyd", "Calm Down – Rema", "Everything I Wanted – Billie Eilish"],
  neutral: ["Stay – The Kid LAROI", "Peaches – Justin Bieber", "Blinding Lights – The Weeknd"],
};

// Default route (just to test)
app.get("/", (req, res) => {
  res.send("Mood Playlist API is running 🎶");
});

// Playlist route
app.get("/api/playlist/:mood", (req, res) => {
  const { mood } = req.params;
  const songs = playlists[mood.toLowerCase()];
  if (songs) {
    res.json({ mood, songs });
  } else {
    res.status(404).json({ error: "Mood not found" });
  }
});

const PORT = 5050;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
