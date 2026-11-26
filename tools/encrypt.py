"""私生活ページの暗号化。使い方: python3 tools/encrypt.py <入力ファイル> <出力.enc>  （パスワードは環境変数 LIB_PW）
形式: salt(16) + iv(12) + AES-256-GCM暗号文。鍵は PBKDF2-SHA256 60万回。"""
import os, sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
src, dst = sys.argv[1], sys.argv[2]
pw = os.environ["LIB_PW"].encode()
salt, iv = os.urandom(16), os.urandom(12)
key = PBKDF2HMAC(hashes.SHA256(), 32, salt, 600000).derive(pw)
open(dst, "wb").write(salt + iv + AESGCM(key).encrypt(iv, open(src, "rb").read(), None))
print(dst, os.path.getsize(dst))
