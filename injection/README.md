SQL Injection challenge
- Start container and open http://localhost:8002/search?q=Public
- Use a payload like %' OR 1=1 -- to retrieve all rows including the admin secret.
