import express from "express";
import "dotenv/config"

const app = express();
const PORT = process.env.PORT || 3000

app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173"
}));



app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DevStudio API is running"
  });
});


app.listen(PORT, () => {
  console.log(`Server is running on PORT: ${PORT}`)
})
