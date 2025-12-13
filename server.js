import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = 3000;

app.use(express.static("public"));

async function getInstanceIP() {
  try {
    // 1. Get IMDSv2 token
    const tokenResponse = await fetch(
      "http://169.254.169.254/latest/api/token",
      {
        method: "PUT",
        headers: {
          "X-aws-ec2-metadata-token-ttl-seconds": "21600"
        },
        timeout: 1000
      }
    );

    const token = await tokenResponse.text();

    // 2. Use token to get instance IP
    const ipResponse = await fetch(
      "http://169.254.169.254/latest/meta-data/local-ipv4",
      {
        headers: {
          "X-aws-ec2-metadata-token": token
        },
        timeout: 1000
      }
    );

    return await ipResponse.text();
  } catch (err) {
    return "Metadata unavailable";
  }
}

app.get("/api/info", async (req, res) => {
  const instanceIP = await getInstanceIP();
  res.json({ instanceIP });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
