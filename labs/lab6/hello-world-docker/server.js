'use strict';

const express = require('express');

const PORT = 8080;

const app = express();
app.get('/', (req, res) => {
  res.send('Hello World from the Docker image made by Erwan !');
});

app.listen(PORT);
console.log(`Running on http://localhost:${PORT}`);
