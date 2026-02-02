const express = require("express");
const cors = require("cors");

const app = express();
const transactionRoutes = require("./routes/transactions");

app.use(cors());
app.use(express.json());

app.use("/api/transactions", transactionRoutes);

app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    message: "Backend berjalan",
    time: new Date(),
  });
});

app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: err.message
  });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
