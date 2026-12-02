// FF14ファンフェス マイプラン（ブログ091の記事内ツール）：公開終了（2026-12-02）。
// 元のツール本体は git の履歴（2026-12-02 より前のコミット）に残っています。記事にツールの枠が残っていたら、終了のお知らせだけを出す
(function () {
  var ids = ['eg-ff26-navi', 'eg-ff26-plan', 'eg-ff26-list', 'eg-ff26-extra'];
  var done = false;
  ids.forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    if (done) { el.innerHTML = ''; return; }
    done = true;
    el.innerHTML = '<p style="margin:16px 0;padding:14px 16px;background:#f6f3ec;border-left:4px solid #c9a227;border-radius:4px;line-height:1.7">' +
      'ファンフェス2026東京は終了しました。マイプランの公開も終了しています。使っていただき、ありがとうございました。</p>';
  });
})();
