# 仕事デスク

iPhone・iPad・Mac のホーム画面に入れて使う、仕事・学習用ダッシュボード（Webアプリ）です。

- 集中タイマー（15 / 25 / 50分）と環境音、画面の常時点灯
- OneDrive の Excel（Todo シート）と今日のタスクを同期（追加・結果 ○△× の記入）
- Google カレンダーの今日の予定、次の予定までのカウントダウン
- 完了タスクの推移、時間配分、集中記録、進捗メモ（OneDrive 経由で端末間共有）
- Apple Music へのリンク、バックアップ、オフライン起動

初期設定は [SETUP.md](SETUP.md) を見てください。

## ファイル
- `index.html` … アプリ本体
- `config.js` … Microsoft・Google のアプリID（公開情報）
- `sw.js` / `manifest.webmanifest` / `icons/` … ホーム画面アプリ用
- `vendor/` … Microsoft ログイン用ライブラリ（MSAL）、Excel 読み書き用（JSZip）
- `claude-version/` … Claude 上で動く版の控え（Claudeへの相談欄・Macアプリ対応あり）
