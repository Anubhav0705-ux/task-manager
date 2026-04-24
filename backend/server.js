const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));

app.get("/", (_, res) => res.json({ status: "API running" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✓ Server on port ${PORT}`));
