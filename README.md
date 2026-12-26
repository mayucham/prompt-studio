# PROMPT STUDIO

女の子・中性的・男の子の3種類から選んで、画像生成AI向けプロンプトを作る静的Webアプリです。

## GitHub Pagesで公開する手順

1. GitHubにログインし、新しいリポジトリを作成します（例：`prompt-studio`）。
2. このZIPを解凍し、`index.html`、`style.css`、`script.js`、`README.md`をリポジトリ直下にアップロードします。
3. リポジトリの **Settings → Pages** を開きます。
4. **Build and deployment** の Source を **Deploy from a branch** にします。
5. Branch を `main`、フォルダーを `/ (root)` にして Save。
6. 数分待つと `https://ユーザー名.github.io/prompt-studio/` で公開されます。

## 編集方法

- 選択肢は `script.js` の `data` 内で編集できます。
- 色やレイアウトは `style.css` で編集できます。
- ページの見出しや構造は `index.html` で編集できます。

## メモ

- GitHub Pagesは静的サイト向けです。現在の版はAPIキー不要で動作します。
- 外部AIサービスへ自動送信はせず、生成した文章をコピーして各サービスに貼り付けます。
- Google Fontsを読み込んでいます。ネット接続がない場合は端末標準フォントに切り替わります。
