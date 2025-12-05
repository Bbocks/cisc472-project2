from flask import Flask, request
import hashlib
app = Flask(__name__)
FLAG = "FLAG{BAD_CRYPTO_DESIGN}"

@app.route('/token/<username>')
def gen_token(username):
    # predictable token: sha1(username)
    t = hashlib.sha1(username.encode()).hexdigest()
    return f"token for {username}: {t}"

@app.route('/impersonate', methods=['POST'])
def impersonate():
    token = request.form.get('token','')
    # server accepts token==sha1('admin')
    if token == hashlib.sha1(b'admin').hexdigest():
        return f"Impersonation success, FLAG: {FLAG}"
    return "Invalid token", 403

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8003, debug=False)
