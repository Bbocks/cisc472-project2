## Quick solving hints / walkthroughs

### Broken Access Control

Visit http://localhost:8001/?id=1001 then change id to 1. Manager profile includes FLAG{ACCESS_CONTROL_IS_IMPORTANT}.

### Injection

Visit http://localhost:8002/search?q=Public

Try a payload: %25' OR 1=1 -- or in many browsers %27%20OR%201=1%20-- so the query becomes LIKE '%' OR 1=1 -- which returns all rows including the admin row with FLAG{SQLI_STILL_EXISTS}.

### Crypto Failures

Visit http://localhost:8003/token/admin or compute sha1('admin') locally.

POST the token to /impersonate as form data token=... and you get FLAG{BAD_CRYPTO_DESIGN}.

### Security Misconfiguration

Point your browser at http://localhost:8004/backup/ and download config.php.bak. The file contains FLAG{PATCH_YOUR_CONFIG}.

### Supply Chain

When the container starts it installs the malicious package which writes process.env.FLAG into /app/leaked.txt.

Visit http://localhost:8005/leaked and you will see FLAG{SUPPLY_CHAIN_ATTACKS_ARE_REAL}.

### Logging and Exception Handling Failures

Visit http://localhost:8006/transfer?amount=abc to trigger the thrown error. The default Node error stack will include internalFlag contents showing FLAG{HANDLE_ERRORS_PROPERLY}.