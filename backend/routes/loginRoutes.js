const express = require("express");
const router = express.Router();
// const { GoogleSpreadsheet } = require("google-spreadsheet");

// This route is deprecated - use /user/login instead
// const SHEET_ID = "1Va3hgfN28bjj3xmmN7eY8yvG1l_-sSel8zt9kTG2urw";

router.post("/", async (req, res) => {
  res.status(501).json({
    success: false,
    message: "This endpoint is deprecated. Use /user/login instead",
  });
});

module.exports = router;
