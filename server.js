const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json()); 
app.use(cors());         


app.post('/process-word', (req, res) => {
  
  const { data } = req.body;

  if (!data || typeof data !== 'string') {
    return res.status(400).json({ error: 'Please provide a valid string in the "data" field.' });
  }

  
  const charArray = data.split('');

  
  const sortedArray = charArray.sort();

  
  res.json({ word: sortedArray });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});