# Simple static file server for challenge
from http.server import SimpleHTTPRequestHandler, HTTPServer
import os
os.chdir('')  # serve from current directory
PORT = 8004
class Handler(SimpleHTTPRequestHandler):
    pass

httpd = HTTPServer(('0.0.0.0', PORT), Handler)
print("Serving on", PORT)
httpd.serve_forever()
