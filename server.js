const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const Crowdstatus = require("./models/Crowdstatus");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// connect MongoDB
connectDB();

app.get("/latest-status", async (req, res) => {
  try {
    const latestStatus = await Crowdstatus
    .findOne()
    .sort({createdAt: -1});

    res.json(latestStatus);
  }
  catch(error){
    console.error("Fetch failed:",error.message);
    res.status(500).json({message: "Failed to fetch status"})
  }
});

app.post("/submit-status", async (req, res) => {
  try {
    const { place, status } = req.body;

    const newStatus = new Crowdstatus({
      place,
      status,
    });

    await newStatus.save();

    console.log("Saved to DB:", place, status);

    res.json({
      message: "Status saved to database",
    });
  } catch (error) {
    console.error("Save failed:", error.message);
    res.status(500).json({
      message: "Failed to save status",
    });
  }
});


app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
