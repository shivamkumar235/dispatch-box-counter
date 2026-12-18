import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

// Ek record = ek project ke ek area ke boxes
const entrySchema = new mongoose.Schema(
  {
    project: { type: String, required: true, uppercase: true, trim: true },
    area: { type: String, required: true, trim: true },
    boxes: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true },
);
entrySchema.index({ project: 1, area: 1 }, { unique: true });
const Entry = mongoose.model("Entry", entrySchema);

const app = express();
app.use(cors());
app.use(express.json());

// Saare records
app.get("/api/entries", async (_req, res) => {
  res.json(await Entry.find().lean());
});

// Naya project add: har area me 0 box ke saath
app.post("/api/projects", async (req, res) => {
  const { name, areas } = req.body;
  if (!name || !areas?.length)
    return res.status(400).json({ error: "name aur areas chahiye" });
  const project = name.trim().toUpperCase();
  await Entry.bulkWrite(
    areas.map((area) => ({
      updateOne: {
        filter: { project, area },
        update: { $setOnInsert: { boxes: 0 } },
        upsert: true,
      },
    })),
  );
  res.json({ ok: true });
});

// Helper ek saath apne area ke saare counts save kare
app.put("/api/entries/bulk", async (req, res) => {
  const rows = req.body; // [{ project, area, boxes }]
  await Entry.bulkWrite(
    rows.map((r) => ({
      updateOne: {
        filter: { project: r.project, area: r.area },
        update: { $set: { boxes: Math.max(0, Number(r.boxes) || 0) } },
        upsert: true,
      },
    })),
  );
  res.json({ ok: true });
});

// Project delete (dispatch ho gaya / khatam)
app.delete("/api/projects/:name", async (req, res) => {
  await Entry.deleteMany({ project: req.params.name });
  res.json({ ok: true });
});

const PORT = process.env.PORT || 5055;

app.get("/", (_req, res) => res.send("Dispatch server chalu hai"));

app.listen(PORT, "0.0.0.0", () => console.log("Server chalu: port " + PORT));

mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/dispatch", {
    serverSelectionTimeoutMS: 10000,
  })
  .then(() => console.log("MongoDB connect ho gaya"))
  .catch((err) => console.error("MongoDB connect nahi hua:", err.message));
