// 1) ナビバーをスクロールで縮める
const navWrap = document.getElementById('navWrap');
window.addEventListener(
  'scroll',
  () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (y > 12) {
      navWrap.classList.add('is-compact');
    } else {
      navWrap.classList.remove('is-compact');
    }
  },
  { passive: true }
);


// 2) DOM読み込み後の処理いろいろ
document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------
     A. 資格タブ（ピル押したらカード切り替え）
     --------------------------------- */
  const pillButtons = document.querySelectorAll('.pill-link');
  const certCards = document.querySelectorAll('.cert-card');

  pillButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target'); // "cert-fe" とか
      const targetCard = document.getElementById(targetId);

      // すべて非表示
      certCards.forEach(card => {
        card.classList.add('hidden');
        // アニメ用クラス消し（必要なら）
        card.classList.remove('show');
      });

      // すべてのpillからactive外す
      document.querySelectorAll('.pill').forEach(pill => {
        pill.classList.remove('active');
      });

      // 今押したpillだけactiveに
      btn.closest('.pill').classList.add('active');

      // 対象カードだけ表示
      targetCard.classList.remove('hidden');
      // フワッと見せたい用
      targetCard.classList.add('show');

      // 画面内にちゃんと出したいなら、開いたカードまで軽くスクロール
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ページ読み込み時に最初のカードを自動で表示したいならこれをON
  // if (pillButtons[0]) {
  //   pillButtons[0].click();
  // }


  /* ---------------------------------
     B. 資格カードの"ふわっ"（reveal用）
     ※ これはスクロール時フェード用。タブ表示でも .show 付けてるので
        正直なくてもいいけど、下までスクロールしたときにも発火させたいなら残す
     --------------------------------- */
  const certRevealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('show'); // CSS側の .cert-card.show { opacity:1; transform:translateY(0); } みたいなやつ
          certRevealObserver.unobserve(e.target);
        }
      });
    },
    {
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.06,
    }
  );

  document
    .querySelectorAll('.cert-card.reveal')
    .forEach((el) => certRevealObserver.observe(el));


  /* ---------------------------------
     C. ポートフォリオカード（.card）をスクロールで出す
     --------------------------------- */
  const workCards = document.querySelectorAll('.works .card');

  const portfolioObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        portfolioObserver.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.06 }
  );

  workCards.forEach((c) => portfolioObserver.observe(c));


  /* ---------------------------------
     D. スキル円グラフのアニメーション
     --------------------------------- */
  const circles = document.querySelectorAll('.circle .progress');
  const R = 54; // r と合わせること
  const C = 2 * Math.PI * R;

  // 初期状態（0%のリング）
  circles.forEach((c) => {
    c.style.strokeDasharray = `${C} ${C}`;
    c.style.strokeDashoffset = C;
  });

  const animateCircle = (el, targetPercent) => {
    const text = el.parentElement.querySelector('.percent-text');
    const start = performance.now();
    const duration = 900 + targetPercent * 3;
    const startVal = 0;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // イージングで最初ゆっくり→最後スッと
      const ease = 1 - Math.pow(1 - t, 3);
      const val = Math.round(startVal + (targetPercent - startVal) * ease);

      const offset = C * (1 - val / 100);
      el.style.strokeDashoffset = offset;
      if (text) text.textContent = `${val}%`;

      if (t < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const progressEl = entry.target; // .circle .progress
        const percent = Number(progressEl.dataset.percent || 0);

        animateCircle(progressEl, percent);
        skillObserver.unobserve(progressEl);
      });
    },
    { threshold: 0.3 }
  );

  circles.forEach((c) => skillObserver.observe(c));

});
