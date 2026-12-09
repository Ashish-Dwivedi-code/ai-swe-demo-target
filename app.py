import hashlib
import os

def multiply(a, b):
    return a * b

users_db = {}

def _hash_password(password, salt=None):
    if salt is None:
        salt = os.urandom(16)
    if isinstance(password, str):
        password = password.encode('utf-8')
    if isinstance(salt, str):
        salt = salt.encode('utf-8')
    pwd_hash = hashlib.pbkdf2_hmac('sha256', password, salt, 100000)
    return salt.hex() + ':' + pwd_hash.hex()

def _verify_password(stored_password, provided_password):
    try:
        salt_hex, pwd_hash_hex = stored_password.split(':')
        salt = bytes.fromhex(salt_hex)
        if isinstance(provided_password, str):
            provided_password = provided_password.encode('utf-8')
        new_hash = hashlib.pbkdf2_hmac('sha256', provided_password, salt, 100000)
        return new_hash.hex() == pwd_hash_hex
    except Exception:
        return False

def register_user(username, password):
    if not username or not password:
        return False, "Username and password are required"
    if username in users_db:
        return False, "User already exists"
    users_db[username] = _hash_password(password)
    return True, "User registered successfully"
