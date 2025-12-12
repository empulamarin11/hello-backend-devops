const express = require("express");
const os = require("os");
const path = require("path");
const app = express();
const port = 3000;

// Function to get server IP
function getServerIP() {
    const interfaces = os.networkInterfaces();
    for (const iface of Object.values(interfaces)) {
        for (const config of iface) {
            if (config.family === "IPv4" && !config.internal) {
                return config.address;
            }
        }
    }
    return "IP not found";
}

// Serve static HTML from /public
app.use(express.static(path.join(__dirname, "public")));

// API endpoint with only IP
app.get("/api/info", (req, res) => {
    res.json({
        serverIP: getServerIP()
    });
});

app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
});
