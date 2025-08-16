import express from "express";
// Step 1: Import Express
//const express = require('express');
// Step 2: Create an Express app
const app = express();
// Step 4: Create an endpoint to serve the application
app.get('/', (req, res) => {
    res.send('Hello! Your Express server is running 🚀');
});
// Step 5: Listen on port 3000
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
