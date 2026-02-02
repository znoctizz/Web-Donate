const express = require("express");
const router = express.Router();

// contoh data dummy
router.get("/", (req, res) => {
  res.json({
    success: true,
    data: [
      {
        from: "0x123...",
        amount: "0.01 ETH"
      }
    ]
  });
});

module.exports = router;
