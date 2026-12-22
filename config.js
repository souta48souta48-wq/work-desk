// 仕事デスク：接続設定
// ここに入れる2つのIDは「どのアプリか」を示す公開情報で、パスワードではありません。
window.WORKDESK_CONFIG = {
  // Microsoft Entra（Azure）で登録したアプリの「アプリケーション（クライアント）ID」
  msClientId: '',
  // Google Cloud で作った OAuth クライアントの「クライアントID」
  googleClientId: '797078232272-76f4tktn0gp4dol8ait4vf0e04aoi5d0.apps.googleusercontent.com',
  // OneDrive で管理表の Excel を探すときの検索語（初回のみ。設定画面から選び直せます）
  excelSearch: 'タスク管理表'
};
