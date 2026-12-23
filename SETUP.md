# 仕事デスク：初期設定の手順

iPhone・iPad・Mac のホーム画面に入れて使う単独アプリ版の設定です。
最初に一度だけ、次の4つを行います（合計15〜30分ほど）。

アプリのアドレス：`https://souta48souta48-wq.github.io/work-desk/`

---

## 1. GitHub Pages で公開する

1. https://github.com/souta48souta48-wq/work-desk/settings を開く
2. いちばん下「Danger Zone」→「Change visibility」→「Change to public」
3. 左メニュー「Pages」→ Source「Deploy from a branch」→ Branch「main」・「/ (root)」→「Save」
4. 1〜2分後、上のアドレスで開けるようになります

> 公開されるのはアプリの仕組みだけです。タスク・予定・記録などのデータは、OneDrive と各端末の中にあり、ここには入りません。

---

## 2. Microsoft にアプリを登録する（OneDrive の Excel 用）

1. https://entra.microsoft.com を開き、Microsoft アカウントでサインイン
   - 個人の Microsoft アカウントだけでは登録画面に入れないことがあります。その場合は案内に従って無料の Azure アカウントを作成してください（本人確認でカード情報を求められることがあります）。
2. 「アプリの登録」→「新規登録」
   - 名前：`仕事デスク`（自由）
   - サポートされているアカウントの種類：**個人用 Microsoft アカウントのみ**
   - リダイレクト URI：種類 **シングルページ アプリケーション (SPA)**、値 `https://souta48souta48-wq.github.io/work-desk/`
3. 「登録」を押す
4. 表示された **アプリケーション (クライアント) ID** を控える
5. 「API のアクセス許可」→「アクセス許可の追加」→「Microsoft Graph」→「委任されたアクセス許可」→ `Files.ReadWrite` を追加（`User.Read` は最初から入っています）

---

## 3. Google にアプリを登録する（カレンダー用）

1. https://console.cloud.google.com を開き、Google アカウントでログイン
2. 上部のプロジェクト選択 →「新しいプロジェクト」→ 名前 `仕事デスク` →「作成」
3. 「API とサービス」→「ライブラリ」→ **Google Calendar API** と **Google Drive API** をそれぞれ「有効にする」
4. 「Google Auth Platform」（または「OAuth 同意画面」）
   - アプリ名：`仕事デスク`、サポートメール：自分のアドレス
   - 対象：**外部**、公開ステータス：**テスト**のまま
   - テストユーザー：**自分の Gmail アドレスを追加**
   - データアクセス（スコープ）：`.../auth/calendar.readonly` と `.../auth/drive.appdata` を追加
5. 「クライアント」→「クライアントを作成」
   - アプリケーションの種類：**ウェブ アプリケーション**
   - 承認済みの JavaScript 生成元：`https://souta48souta48-wq.github.io`
   - 承認済みのリダイレクト URI：`https://souta48souta48-wq.github.io/work-desk/`
6. 表示された **クライアント ID** を控える（`〜.apps.googleusercontent.com`）

> テスト中のアプリなので、ログイン時に「Google はこのアプリを確認していません」と出ます。「続行」で進めて問題ありません（自分で作ったアプリのため）。

---

## 4. ID を設定する

控えた2つの ID を `config.js` の `msClientId` と `googleClientId` に入れます（Claude に ID を伝えれば代わりに入れます）。
これらは「どのアプリか」を示す公開情報で、パスワードではありません。

---

## 5. ホーム画面に追加する

- **iPhone・iPad**：Safari でアプリのアドレスを開く → 共有ボタン →「ホーム画面に追加」
- **Mac**：Safari で開く →「ファイル」→「Dock に追加」（Chrome なら「インストール」）

ホーム画面のアイコンから開いたら、右上「設定」で **Microsoft** と **Google** にそれぞれログインします。
Excel は OneDrive の中から自動で探します（違うファイルが選ばれたら、設定の「Excelファイル」→「探す」で選び直せます）。

## 知っておくこと

- タスク・記録は Google ドライブのこのアプリ専用の領域（ドライブの一覧には出ません）に保存され、Mac・iPhone・iPad で同期されます。
- Google の接続は約1時間で切れます。アプリを開いたときに自動でつなぎ直します（画面が一瞬切り替わります）。
- Microsoft のログインは、しばらく開かないと切れることがあります。その場合は「Excel未接続」を押してログインし直してください。
- アプリから書き込む間は、Excel を閉じておいてください。
