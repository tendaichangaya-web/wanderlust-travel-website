
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
  res.setHeader(
    "Access-Control-Allow-Origin",
    "https://wanderlust-travel-website-gamma.vercel.app"
  );
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json());

// API welcome endpoint
app.get("/api", (req, res) => {
  res.json({
    message: "Welcome to Wanderlust Travel Website API",
    status: "online"
  });
});

// API health endpoint
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "healthy",
    service: "Wanderlust Travel API"
  });
});

// Travel enquiry endpoint
app.post("/api/enquiries", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Name and email are required."
    });
  }

  console.log("New travel enquiry:", { name, email, message });

  res.json({
    success: true,
    message: "Your travel enquiry has been received!"
  });
});

// Colourful backend dashboard
app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Wanderlust API Dashboard</title>
<style>
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f3f6fc;
  color: #172554;
}
header {
  background: white;
  padding: 22px 7%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 12px #dbe4f0;
}
.logo { font-size: 23px; font-weight: bold; color: #2563eb; }
header a { color: #2563eb; text-decoration: none; font-weight: bold; }
main { max-width: 1100px; margin: 45px auto; padding: 0 20px; }
.hero {
  background: linear-gradient(120deg, #ffffff, #e7efff);
  padding: 38px;
  border-radius: 22px;
  box-shadow: 0 8px 30px #dbe4f0;
}
.status { color: #15803d; font-weight: bold; font-size: 13px; }
h1 { font-size: 34px; margin: 18px 0 10px; }
p { color: #64748b; line-height: 1.6; }
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  margin: 25px 0;
}
.stat, .endpoint, .response {
  background: white;
  padding: 22px;
  border-radius: 15px;
  box-shadow: 0 4px 18px #dbe4f0;
}
.stat strong { display: block; font-size: 25px; color: #2563eb; }
.stat span { color: #64748b; font-size: 13px; }
.button {
  display: inline-block;
  border: 0;
  background: #2563eb;
  color: white;
  padding: 12px 19px;
  border-radius: 9px;
  text-decoration: none;
  cursor: pointer;
  font-weight: bold;
  margin-top: 10px;
}
h2 { margin-top: 38px; }
.endpoints {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 18px;
}
.method { color: #2563eb; font-size: 12px; font-weight: bold; }
.endpoint h3 { margin-bottom: 5px; }
code { color: #2563eb; }
.response { margin-top: 22px; }
pre {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  background: #0f172a;
  color: #a7f3d0;
  padding: 18px;
  border-radius: 10px;
  min-height: 75px;
}
input, textarea {
  width: 100%;
  padding: 12px;
  margin: 7px 0;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font: inherit;
}
footer { text-align: center; padding: 30px; color: #64748b; }
</style>
</head>
<body>
<header>
  <div class="logo">✦ WANDERLUST API</div>
  <a href="https://wanderlust-travel-website-gamma.vercel.app/" target="_blank">Open Travel Website ↗</a>
</header>

<main>
<section class="hero">
  <div class="status">● REST API SERVER ONLINE & OPERATIONAL</div>
  <h1>Wanderlust Travel API Backend</h1>
  <p>Your Node.js and Express backend is running. Use the interactive explorer below to test the live API endpoints.</p>
  <div class="stats">
    <div class="stat"><strong>ONLINE</strong><span>SERVER STATUS</span></div>
    <div class="stat"><strong>3</strong><span>AVAILABLE API ROUTES</span></div>
    <div class="stat"><strong>LIVE</strong><span>DEPLOYMENT</span></div>
  </div>
  <a class="button" href="https://wanderlust-travel-website-gamma.vercel.app/" target="_blank">✈ Open Travel Website →</a>
</section>

<h2>⚡ Live Interactive API Explorer</h2>
<p>Click a button to send a real request to the backend and inspect its response.</p>

<section class="endpoints">
  <div class="endpoint">
    <div class="method">GET REQUEST</div>
    <h3>API Welcome</h3>
    <code>/api</code>
    <p>Check the API welcome message and status.</p>
    <button class="button" onclick="runGet('/api')">▶ Test Endpoint</button>
  </div>

  <div class="endpoint">
    <div class="method">GET REQUEST</div>
    <h3>System Health</h3>
    <code>/api/health</code>
    <p>Check whether the backend is healthy.</p>
    <button class="button" onclick="runGet('/api/health')">▶ Test Endpoint</button>
  </div>

  <div class="endpoint">
    <div class="method">POST REQUEST</div>
    <h3>Travel Enquiries</h3>
    <code>/api/enquiries</code>
    <p>Send a sample enquiry through the backend.</p>
    <form id="testForm">
      <input name="name" placeholder="Your name" required>
      <input name="email" type="email" placeholder="Your email" required>
      <textarea name="message" placeholder="Your travel plans"></textarea>
      <button class="button" type="submit">▶ Send Test Enquiry</button>
    </form>
  </div>
</section>

<section class="response">
  <h2>API Response Viewer</h2>
  <p id="responseStatus">Waiting for your first API request...</p>
  <pre id="output">Your API response will appear here.</pre>
</section>
</main>

<footer>© 2026 Wanderlust Travel | Backend API Dashboard</footer>

<script>
async function runGet(endpoint) {
  const status = document.getElementById("responseStatus");
  const output = document.getElementById("output");
  status.textContent = "Sending request...";
  try {
    const response = await fetch(endpoint);
    const data = await response.json();
    status.textContent = "HTTP " + response.status + " — " + (response.ok ? "Success" : "Error");
    output.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    status.textContent = "Request failed";
    output.textContent = error.message;
  }
}

document.getElementById("testForm").addEventListener("submit", async function(event) {
  event.preventDefault();
  const status = document.getElementById("responseStatus");
  const output = document.getElementById("output");
  const formData = new FormData(this);

  status.textContent = "Sending enquiry...";
  try {
    const response = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message")
      })
    });
    const data = await response.json();
    status.textContent = "HTTP " + response.status + " — " + (response.ok ? "Success" : "Error");
    output.textContent = JSON.stringify(data, null, 2);
    if (response.ok) this.reset();
  } catch (error) {
    status.textContent = "Request failed";
    output.textContent = error.message;
  }
});
</script>
</body>
</html>
  `);
});

app.listen(PORT, () => {
  console.log("Wanderlust API running on port " + PORT);
});
