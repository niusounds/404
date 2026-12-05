// 段落の揺れ演出（旧: 無限CSSアニメーション "text-jerk 67s"）
//
// 変更理由: 無限アニメーションだと各 <p> にコミポジタレイヤーが常時残留し、
// スクロール中に数十レイヤー分のテクスチャを再ラスタライズしてカクつくなる。
// 今はランダムな1段落だけを短く揺らすため、レイヤーはアニメーション中のみ存在する。
// 旧設計は常に約2段落が揺れており、この実装も同等の密度を保つ
// （間隔 0.8〜2.5秒 × 再生時間 3秒 ≒ 平均1.9段落同時）。
(function () {
  const paras = document.querySelectorAll('.post-content p');
  if (!paras.length) return;

  function schedule() {
    setTimeout(jerk, 800 + Math.random() * 1700);
  }

  function jerk() {
    const p = paras[Math.floor(Math.random() * paras.length)];
    if (!p.classList.contains('jerk')) {
      p.classList.add('jerk');
      p.addEventListener('animationend', function () {
        p.classList.remove('jerk');
      }, { once: true });
    }
    schedule();
  }

  schedule();
})();