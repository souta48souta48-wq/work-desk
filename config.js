// 仕事デスク：接続設定
// ここに入れる2つのIDは「どのアプリか」を示す公開情報で、パスワードではありません。
window.WORKDESK_CONFIG = {
  // Microsoft Entra（Azure）で登録したアプリの「アプリケーション（クライアント）ID」
  msClientId: '',
  // Google Cloud で作った OAuth クライアントの「クライアントID」
  googleClientId: '',
  // OneDrive で管理表の Excel を探すときの検索語（初回のみ。設定画面から選び直せます）
  excelSearch: 'タスク管理表'
};
