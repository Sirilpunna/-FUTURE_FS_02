

const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Temporary storage (NO DATABASE)
let leads = [];

// GET all leads
app.get("/api/leads", (req, res) => {
  res.json(leads);
});

// ADD lead
app.post("/api/leads", (req, res) => {
  const newLead = {
    id: Date.now(),
    ...req.body,
    status: "New"
  };

  leads.push(newLead);
  res.json(newLead);
});

// DELETE lead
app.delete("/api/leads/:id", (req, res) => {
  leads = leads.filter(
    (l) => l.id != req.params.id
  );

  res.json({ message: "Deleted" });
});

// START SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});