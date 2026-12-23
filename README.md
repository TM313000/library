# library

私生活ページは暗号化して置く。`LIB_PW=<パスワード> python3 tools/encrypt.py <元のHTML> life/<名前>/page.enc`。一覧は `life.enc`（pages.json と同じ形のJSONを暗号化）。ゲームタブも同じ仕組みで、ページは `game/<名前>/page.enc`、一覧は `game.enc`。写真はHTMLに埋め込んでから暗号化する。

新しいページには最後の `</body>` の前に `<script src="../share.js" defer></script>` を入れる（右上に共有ボタンが出る）。鍵付きページは復号後の `document.write` にも同じスクリプトを足す。

## 単語帳（study/）

`study/ai-it-words.html` が画面、`study/words.json` が単語の中身。単語を足すときは `words.json` に1件足すだけでよい（`id` は後から変えない。チェックの記録が `id` に結びついている）。Claudeのアーティファクト「AIと情報システムの単語帳」にも同じ内容を入れる。

- `n` 並び順 / `cat` 分野 / `word` 単語 / `ex` たとえ
- `mean` 話し言葉の意味
- `talk` 1行目に実際に言われるセリフ、2行目に相手が言いたいこと
- `real` 実際の例（1行に1つ、3つほど。知らない専門用語を出さない）
- `how` 1行目に浮かぶ疑問、2行目から答え
- `fig` / `fig2` 図。`種類|項目|項目`、項目は `アイコン@名前::補足`。種類は flow・down・loop・hub・vs・term・chat・tbl・wall・bar・tok・dots・stair。最後に `※` で始まる項目を置くと注記になる。使えるアイコンは画面側の `ICON` にあるものだけ
