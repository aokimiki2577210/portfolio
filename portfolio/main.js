/*  GSAPセットアップ  */
gsap.registerPlugin(ScrollTrigger);




gsap.set(".hero-copy .line", { opacity: 0, y: 20 });

gsap.to(".hero-copy .line-1", {
  opacity: 1,
  y: 0,
  duration: 0.8,
  ease: "power2.out",
  delay: 0.4,
});

gsap.to(".hero-copy .line-2", {
  opacity: 1,
  y: 0,
  duration: 0.8,
  ease: "power2.out",
  delay: 0.8,
});



/* トップのキャッチコピー */
gsap.set(".hero-copy .line", {
  opacity: 0,
  y: 20,
});

gsap.to(".hero-copy .line-1", {
  opacity: 1,
  y: 0,
  duration: 0.8,
  ease: "power2.out",
  delay: 0.4,
});

gsap.to(".hero-copy .line-2", {
  opacity: 1,
  y: 0,
  duration: 0.8,
  ease: "power2.out",
  delay: 0.8,
});


/*  スクロールでセクションが浮かんでくる処理 */
gsap.utils.toArray(".reveal-section").forEach((sec) => {
  gsap.from(sec, {
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: sec,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  });
});

/* スキルの円グラフアニメーション + 数字カウント */
document.querySelectorAll(".skill").forEach((skillBox) => {
  const percent = parseInt(skillBox.dataset.percent); // ex: 80
  const circle = skillBox.querySelector(".progress");
  const text = skillBox.querySelector(".percent-text");
  const length = 339.292; // r=54 の円周長

  // 初期状態（円を0%、テキストも0%から）
  gsap.set(circle, { strokeDashoffset: length });
  text.textContent = "0%"; //

  // ScrollTriggerで発火
  ScrollTrigger.create({
    trigger: skillBox,
    start: "top 80%",
    onEnter: () => {
      // 円を描く
      gsap.to(circle, {
        strokeDashoffset: length * (1 - percent / 100),
        duration: 1.5,
        ease: "power2.out",
      });

      // 数字をカウントアップ
      const counter = { val: 0 };
      gsap.to(counter, {
        val: percent,
        duration: 1.5,
        ease: "power2.out",
        onUpdate: () => {
          text.textContent = Math.round(counter.val) + "%";
        },
      });
    },
    onLeaveBack: () => {
      // 戻ったらリセット
      gsap.set(circle, { strokeDashoffset: length });
      text.textContent = "0%";
    },
  });
});


/* ナビの影 */
const navWrap = document.getElementById("navWrap");

ScrollTrigger.create({
  start: "top top",
  onUpdate: (self) => {
    if (self.scroll() > 10) {
      navWrap.classList.add("is-stuck");
    } else {
      navWrap.classList.remove("is-stuck");
    }
  }
});
// カードをスクロールインでフェードさせる
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // portfolioのカード
      if (entry.target.classList.contains('card')) {
        entry.target.classList.add('is-visible');
      }
      // cert-card
      if (entry.target.classList.contains('cert-card')) {
        entry.target.classList.add('show');
      }
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.card, .cert-card').forEach(el => {
  observer.observe(el);
});


// 背景色アニメーション
gsap.registerPlugin(ScrollTrigger);

const bgCurrent = document.querySelector("#bg-layer .bg-current");
const bgNext    = document.querySelector("#bg-layer .bg-next");

// セクションごとの背景
const bgGradients = [
  { id: "#home", gradient: "linear-gradient(180deg, #F2EDE4 0%, #FFFFFF 100%)" },
  { id: "#about", gradient: "linear-gradient(180deg, #E8DAD2 0%, #F2EDE4 100%)" },
  { id: "#skills", gradient: "linear-gradient(180deg, #f8fff4ff 0%, #F2EDE4 100%)" },
  { id: "#portfolio", gradient: "linear-gradient(180deg, #ffdef8ff 0%, #F6E5E9 100%)" },
  { id: "#contact", gradient: "linear-gradient(180deg, #F2EDE4 0%, #FFFFFF 100%)" }
]

// 背景をふわっと切り替える関数
function fadeBgTo(gradient) {
  // 次に出したい色をbg-nextにセット
  bgNext.style.backgroundImage = gradient;

  // フェードアニメ
  gsap.fromTo(
    bgNext,
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.0,
      ease: "power2.out",
      onComplete: () => {
        // bg-currentを次の色に更新
        bgCurrent.style.backgroundImage = gradient;
        // bg-nextは透明に戻して次に備える
        bgNext.style.opacity = 0;
      }
    }
  );
}

bgGradients.forEach((sec) => {
  ScrollTrigger.create({
    trigger: sec.id,
    start: "top center",
    onEnter: () => {
      fadeBgTo(sec.gradient);

      //セクションごとに波の色を変更
      const wave = document.querySelector("#bg-waves path");
      switch (sec.id) {
        case "#home":
          wave.style.fill = "rgba(217,180,187,0.25)"; 
          break;
        case "#about":
          wave.style.fill = "rgba(166,128,142,0.25)"; 
          break;
        case "#skills":
          wave.style.fill = "rgba(140,123,119,0.25)"; 
          break;
        case "#portfolio":
          wave.style.fill = "rgba(217,180,187,0.35)"; 
          break;
        case "#contact":
          wave.style.fill = "rgba(217,180,187,0.25)";
          break;
      }
    },
    onEnterBack: () => {
      fadeBgTo(sec.gradient);
    },
  });
});



/* ページ下部のゆるやかに動く波アニメーション */

gsap.registerPlugin(ScrollTrigger);

const wavePath = document.querySelector("#bg-waves path");

// 波の形を大きめに（上下の振れ幅を広く）
const basePath = "M0,160 C360,260 1080,60 1440,180 L1440,320 L0,320 Z";
const altPath1 = "M0,140 C360,220 1080,80 1440,200 L1440,320 L0,320 Z";
const altPath2 = "M0,180 C360,280 1080,40 1440,160 L1440,320 L0,320 Z";

function animateWave() {
  gsap.to(wavePath, {
    duration: 6,            
    attr: { d: altPath1 },
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    repeatDelay: 0.2,       
  });

  // 上下動
  gsap.to("#bg-waves", {
    y: 20,                  
    duration: 5,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
  });
}
animateWave();


  /* =====================
   * 7. Portfolioカード：リンク or モーダル
   * ===================== */
  const cards = document.querySelectorAll(".works .card");

  const modalOverlay = document.getElementById("portfolioModal");
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalCount = document.getElementById("modalCount");
  const btnClose = document.querySelector(".modal-close");
  const btnPrev = document.querySelector(".modal-nav.prev");
  const btnNext = document.querySelector(".modal-nav.next");

  let galleryImages = [];
  let galleryIndex = 0;

  function openModal(title, images, startIndex = 0) {
    galleryImages = images;
    galleryIndex = startIndex;

    // 画像セット
    modalTitle.textContent = title || "";
    modalImage.src = galleryImages[galleryIndex];
    modalImage.alt = title || "portfolio image";
    modalCount.textContent = `${galleryIndex + 1} / ${galleryImages.length}`;

    // ナビボタンの有効/無効
    updateNavButtons();

    modalOverlay.classList.add("is-open");
    modalOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // 背景スクロール禁止
  }

  function closeModal() {
    modalOverlay.classList.remove("is-open");
    modalOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; // 元に戻す
  }

  function updateNavButtons() {
    if (!galleryImages.length) return;
    btnPrev.disabled = galleryIndex === 0;
    btnNext.disabled = galleryIndex === galleryImages.length - 1;
  }

  function showImage(index) {
    galleryIndex = index;
    modalImage.src = galleryImages[galleryIndex];
    modalCount.textContent = `${galleryIndex + 1} / ${galleryImages.length}`;
    updateNavButtons();
  }

  // カードクリック
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const type = card.dataset.type;
      const title = card.dataset.title || card.querySelector("h3")?.textContent || "";

      if (type === "link" && card.dataset.url) {
        // 別タブでサイトへ
        window.open(card.dataset.url, "_blank", "noopener");
        return;
      }

      if (type === "gallery" && card.dataset.images) {
        const images = card.dataset.images
          .split("|")
          .map((s) => s.trim())
          .filter(Boolean);

        if (!images.length) return;

        openModal(title, images, 0);
      }
    });
  });

  // モーダル内のボタン
  btnClose.addEventListener("click", closeModal);
  btnPrev.addEventListener("click", () => {
    if (galleryIndex > 0) {
      showImage(galleryIndex - 1);
    }
  });
  btnNext.addEventListener("click", () => {
    if (galleryIndex < galleryImages.length - 1) {
      showImage(galleryIndex + 1);
    }
  });

  // オーバーレイ背景クリックで閉じる
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  // ESCキーで閉じる
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay.classList.contains("is-open")) {
      closeModal();
    }
  });
