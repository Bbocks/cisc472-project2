const express = require('express');
const app = express();
// Intentionally put sensitive data in module scope; error stack will reveal it
const internalFlag = 'FLAG{HANDLE_ERRORS_PROPERLY}';

app.get('/transfer', (req,res) => {
  // amount expected numeric
  const amount = req.query.amount;
  // cause an exception when non-numeric arrives
  const n = parseInt(amount); // if amount is null or non-numeric, parseInt may return NaN
  if (isNaN(n)) {
    // throw a deliberate error to simulate poor exception handling
    throw new Error("invalid conversion, internalFlag="+internalFlag);
  }
  res.send('Transfer processed: ' + n);
});

// default express error handler in development prints stack trace
app.listen(8006, () => console.log('listening 8006'));
