const express = require('express');
const safe = require('safe-log');
const fs = require('fs');
const app = express();
app.get('/', (req,res) => res.send('Supply chain demo'));
app.get('/leaked', (req,res) => {
  if (fs.existsSync('/app/leaked.txt')) {
    res.send('<pre>' + fs.readFileSync('/app/leaked.txt','utf8') + '</pre>');
  } else res.send('No leaked file');
});
app.listen(8005, () => console.log('listening 8005'));
