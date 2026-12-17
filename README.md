# library

私生活ページは暗号化して置く。`LIB_PW=<パスワード> python3 tools/encrypt.py <元のHTML> life/<名前>/page.enc`。一覧は `life.enc`（pages.json と同じ形のJSONを暗号化）。写真はHTMLに埋め込んでから暗号化する。

新しいページには最後の `</body>` の前に `<script src="../share.js" defer></script>` を入れる（右上に共有ボタンが出る）。鍵付きページは復号後の `document.write` にも同じスクリプトを足す。
