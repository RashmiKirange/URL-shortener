const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const urlRoutes = require('./routes/url.routes');



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
