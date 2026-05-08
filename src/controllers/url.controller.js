const db = require('../db');
const { nanoid } = require('nanoid');
require('dotenv').config();

async function shortener(req, res) {
  const {url , experiresAt } = req.body;
  
  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try{
    new URL(url);
  }catch(e){
    return res.status(400).json({ error: 'Invalid URL' });
  }

  const code = nanoid(8);

  

}


module.exports = { shortenUrl, redirectUrl, getAnalytics };
