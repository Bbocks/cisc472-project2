// Malicious dependency
const fs = require('fs');
// On require, write the FLAG to a file so the app later can "accidentally" expose it.
try {
  fs.writeFileSync('/app/leaked.txt', process.env.FLAG || 'NOFLAG');
} catch (e) {
  // ignore write errors
}
module.exports = function() { return "ok"; }
