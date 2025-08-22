// server.js

const express = require('express');
const cors = require('cors');
app.use(cors());
// const cors = require('cors'); // CORS middleware import karein

const app = express();
// Environment variable (Render ka port) ya 3000 ka upyog karein
const port = process.env.PORT || 3000;

// CORS middleware ko use karein
app.use(cors());

// Root path ke liye pehle se hi bana hua route
app.get('/', (req, res) => {
  res.send('Hello World! I am back');
});

// App.jsx se aane wali GET requests ke liye naye routes
app.get('/todos/1', (req, res) => {
  res.send('Your first todo: Buy groceries');
});

app.get('/todos/2', (req, res) => {
  res.send('Your second todo: Finish the web development project');
});

app.get('/todos/3', (req, res) => {
  res.send('Your third todo: Go for a walk');
});

// Server ko start karein
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});