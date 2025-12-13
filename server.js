import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = 3000;

app.use(express.static("public"));

app.get("/api/info", async (req, res) => {
  try {
    const response = await fetch(
      "http://169.254.169.254/latest/meta-data/local-ipv4",
      { timeout: 1000 }
    );

    const instanceIP = await response.text();

    res.json({
      instanceIP: instanceIP
    });
  } catch (error) {
    res.json({
      instanceIP: "EC2 metadata not available"
    });
  }
});

app.listen(PORT, () => {
  console.log(`Hello backend running on port ${PORT}`);
});
