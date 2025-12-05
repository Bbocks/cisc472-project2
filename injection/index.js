const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const app = express();

const DB = './books.db';
if (!fs.existsSync(DB)) {
  let db = new sqlite3.Database(DB);
  db.serialize(function() {
    db.run("CREATE TABLE books(id INTEGER PRIMARY KEY, title TEXT, author TEXT, secret TEXT)");
    db.run("INSERT INTO books(title,author,secret) VALUES('Public Book','Alice','')");
    db.run("INSERT INTO books(title,author,secret) VALUES('Admin Notes','Admin','FLAG{SQLI_STILL_EXISTS}')");
  });
  db.close();
}

const db = new sqlite3.Database(DB);

app.get('/search', (req,res) => {
  const q = req.query.q || '';
  // vulnerable concatenation
  const sql = "SELECT id,title,author,secret FROM books WHERE title LIKE '%" + q + "%'";
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).send(err.toString());
    res.send('<pre>' + JSON.stringify(rows, null, 2) + '</pre>');
  });
});

app.listen(8002, () => console.log('Listening 8002'));
