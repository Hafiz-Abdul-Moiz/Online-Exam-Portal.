/**
 * Online Exam Portal & Miss Mahnoor Tribute Hub
 * Official Suite Engineering by Hafiz Abdul Moiz (S/O Muzmmil Ahmed)
 */

(function () {
  "use strict";

  // ========================================================
  // 1. CONFIGURATION: DOWNLOAD LINKS (WINDOWS & ANDROID)
  // ========================================================
  const WINDOWS_SETUP_DOWNLOAD_URL =
    "https://github.com/Hafiz-Abdul-Moiz/Online-Exam-Portal./releases/download/v1.0.1/Online.Exam.Portal.Setup.1.0.1.exe";

  const ANDROID_APK_DOWNLOAD_URL = "";

  let soundEnabled = true;

  // ========================================================
  // 2. WEB AUDIO API SYNTHESIZER
  // ========================================================
  function getAudioCtx() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      return AudioCtx ? new AudioCtx() : null;
    } catch (_) {
      return null;
    }
  }

  function playTone(freq, type = "sine", duration = 0.15, vol = 0.12) {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (_) {}
  }

  function playSuccessChord() {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      setTimeout(() => playTone(freq, "triangle", 0.25, 0.14), i * 70);
    });
  }

  function playAndroidTone() {
    [440, 554.37, 659.25, 880].forEach((freq, i) => {
      setTimeout(() => playTone(freq, "sine", 0.22, 0.11), i * 80);
    });
  }

  function playCandleIgnite() {
    playTone(659.25, "triangle", 0.18, 0.15);
    setTimeout(() => playTone(880.00, "sine", 0.35, 0.12), 90);
  }

  function playGratitudeMelody() {
    const notes = [392.00, 440.00, 523.25, 587.33, 659.25, 783.99];
    notes.forEach((freq, i) => {
      setTimeout(() => playTone(freq, "sine", 0.45, 0.13), i * 110);
    });
  }

  // ========================================================
  // 3. TOAST NOTIFICATION SYSTEM
  // ========================================================
  function showToast(message, type = "info") {
    const existing = document.getElementById("vvipDownloadToast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.id = "vvipDownloadToast";
    const isSuccess = type === "success";
    toast.style.cssText = `
      position: fixed;
      bottom: 28px;
      right: 24px;
      z-index: 2147483647;
      background: linear-gradient(135deg, rgba(15, 23, 42, 0.96), rgba(30, 41, 59, 0.96));
      border: 1px solid ${isSuccess ? "#10b981" : "#38bdf8"};
      box-shadow: 0 10px 30px rgba(0,0,0,0.8), 0 0 25px ${isSuccess ? "rgba(16,185,129,0.35)" : "rgba(56,189,248,0.35)"};
      color: #f8fafc;
      padding: 14px 22px;
      border-radius: 14px;
      font-size: 0.88rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 10px;
      backdrop-filter: blur(16px);
      animation: slideInToast 0.3s cubic-bezier(0.16, 1, 0.3, 1) both;
    `;
    toast.innerHTML = `<span>${isSuccess ? "✅" : "ℹ️"}</span> <span>${message}</span>`;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  }

  // ========================================================
  // 4. AMBIENT PARTICLES CANVAS
  // ========================================================
  function initAmbientParticles() {
    const canvas = document.getElementById("ambientCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const colors = [
      "rgba(56, 189, 248, ",
      "rgba(99, 102, 241, ",
      "rgba(244, 63, 94, ",
      "rgba(245, 158, 11, ",
      "rgba(16, 185, 129, "
    ];

    const count = Math.min(Math.floor((width * height) / 24000), 50);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2 + 1,
        colorPrefix: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.45 + 0.2,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35
      });
    }

    function render() {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.colorPrefix + p.alpha + ")";
        ctx.fill();
      });

      requestAnimationFrame(render);
    }
    render();
  }

  // ========================================================
  // 5. SMART ANDROID APK DOWNLOAD / MODAL CONTROLLER
  // ========================================================
  function initAndroidController() {
    const modal = document.getElementById("androidPendingModal");
    const openBtns = [
      document.getElementById("btnOpenApkPendingModal"),
      document.getElementById("heroApkBtn")
    ];
    const closeBtn = document.getElementById("btnClosePendingModal");
    const notifyBtn = document.getElementById("btnNotifyApkRelease");
    const emailInput = document.getElementById("inputApkEmail");

    const isApkLive = Boolean(ANDROID_APK_DOWNLOAD_URL && ANDROID_APK_DOWNLOAD_URL.trim() !== "");

    function handleApkButtonClick() {
      if (isApkLive) {
        playSuccessChord();
        showToast("🚀 Downloading Online Exam Portal Android APK...", "success");
        setTimeout(() => {
          window.location.href = ANDROID_APK_DOWNLOAD_URL;
        }, 300);
      } else {
        playAndroidTone();
        if (modal) modal.style.display = "flex";
      }
    }

    function closeModal() {
      if (modal) modal.style.display = "none";
    }

    openBtns.forEach((btn) => {
      if (btn) btn.addEventListener("click", handleApkButtonClick);
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
    }

    if (notifyBtn) {
      notifyBtn.addEventListener("click", () => {
        const val = emailInput ? emailInput.value.trim() : "";
        playSuccessChord();
        showToast(
          val ? `Thank you! VIP early alert registered for ${val}` : "Thank you! You will be notified instantly on release.",
          "success"
        );
        closeModal();
      });
    }
  }

  // ========================================================
  // 6. WINDOWS DOWNLOAD TRIGGER
  // ========================================================
  function initDownloadTriggers() {
    const winBtn = document.getElementById("btnDownloadWindowsSetup");
    const heroWinBtn = document.getElementById("heroDownloadWinBtn");
    const navWinBtn = document.getElementById("navDownloadBtn");

    function handleWindowsDownload(e) {
      playSuccessChord();
      showToast("🚀 Downloading Online Exam Portal Setup (124 MB)...", "success");

      if (WINDOWS_SETUP_DOWNLOAD_URL && WINDOWS_SETUP_DOWNLOAD_URL !== "#") {
        setTimeout(() => {
          window.location.href = WINDOWS_SETUP_DOWNLOAD_URL;
        }, 300);
      }
    }

    if (winBtn) winBtn.addEventListener("click", handleWindowsDownload);
    if (heroWinBtn) heroWinBtn.addEventListener("click", handleWindowsDownload);
    if (navWinBtn) navWinBtn.addEventListener("click", handleWindowsDownload);
  }

  // ========================================================
  // 7. MISS MAHNOOR TRIBUTE SECTION & FIREBASE LIVE WALL (ONLY ADMIN CAN DELETE)
  // ========================================================
  function initTributeSection() {
    // A. Countdown to November 10th
    const daysEl = document.getElementById("tributeDays");
    const hoursEl = document.getElementById("tributeHours");
    const minsEl = document.getElementById("tributeMins");
    const secsEl = document.getElementById("tributeSecs");

    function updateCountdown() {
      const now = new Date();
      let targetYear = now.getFullYear();
      let targetDate = new Date(targetYear, 10, 10, 0, 0, 0);

      if (now.getTime() > targetDate.getTime()) {
        targetDate = new Date(targetYear + 1, 10, 10, 0, 0, 0);
      }

      const diff = targetDate.getTime() - now.getTime();
      if (diff <= 0) return;

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);

      if (daysEl) daysEl.textContent = String(d).padStart(2, "0");
      if (hoursEl) hoursEl.textContent = String(h).padStart(2, "0");
      if (minsEl) minsEl.textContent = String(m).padStart(2, "0");
      if (secsEl) secsEl.textContent = String(s).padStart(2, "0");
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // B. Candle Lighting Altar
    const candleBtn = document.getElementById("btnLightCandle");
    const candleCountDisplay = document.getElementById("candleCountDisplay");

    let count = 1482;
    try {
      const saved = localStorage.getItem("miss_mahnoor_candle_count");
      if (saved) count = parseInt(saved, 10);
    } catch (_) {}

    if (candleCountDisplay) candleCountDisplay.textContent = count.toLocaleString();

    if (candleBtn) {
      candleBtn.addEventListener("click", () => {
        count++;
        playCandleIgnite();
        if (candleCountDisplay) candleCountDisplay.textContent = count.toLocaleString();
        try {
          localStorage.setItem("miss_mahnoor_candle_count", count.toString());
        } catch (_) {}
        showToast("🕯️ Golden Candle Lit! In honor of Miss Mahnoor.", "success");
      });
    }

    // C. Copy Tribute Letter & Melody
    const copyLetterBtn = document.getElementById("btnCopyTributeLetter");
    if (copyLetterBtn) {
      copyLetterBtn.addEventListener("click", () => {
        const text = `DEDICATION LETTER TO MISS MAHNOOR\nBy Hafiz Abdul Moiz...`;
        navigator.clipboard.writeText(text);
        showToast("📋 Dedication Letter copied to clipboard!", "success");
      });
    }

    const playMelodyBtn = document.getElementById("btnPlayTributeMelody");
    if (playMelodyBtn) {
      playMelodyBtn.addEventListener("click", () => {
        playGratitudeMelody();
        showToast("🎶 Playing Gratitude Melody...", "info");
      });
    }

    // ========================================================
    // FIREBASE REALTIME DATABASE & STRICT ADMIN LOGIN (125)
    // ========================================================
    const firebaseConfig = {
      databaseURL: "https://online-exam-portal-cf4b1-default-rtdb.firebaseio.com/"
    };

    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    const dbRef = firebase.database().ref("farewell_wall_posts");

    const guestbookForm = document.getElementById("tributeGuestbookForm");
    const authorInput = document.getElementById("guestbookAuthor");
    const messageInput = document.getElementById("guestbookMessage");
    const listContainer = document.getElementById("guestbookMessagesList");
    const adminLoginBtn = document.getElementById("btnAdminLogin");

    let isAdminLoggedIn = localStorage.getItem("admin_logged_in") === "true";

    // Admin Login / Logout Handler (Password: 125)
    if (adminLoginBtn) {
      if (isAdminLoggedIn) {
        adminLoginBtn.textContent = "🔓 Admin Active";
        adminLoginBtn.style.borderColor = "#10b981";
        adminLoginBtn.style.color = "#4ade80";
      }

      adminLoginBtn.addEventListener("click", () => {
        if (isAdminLoggedIn) {
          if (confirm("Kya aap Admin mode logout karna chahte hain?")) {
            localStorage.removeItem("admin_logged_in");
            isAdminLoggedIn = false;
            adminLoginBtn.textContent = "🔑 Admin";
            adminLoginBtn.style.borderColor = "rgba(245,158,11,0.4)";
            adminLoginBtn.style.color = "#fbbf24";
            showToast("🔒 Admin mode logged out successfully.", "info");
            location.reload();
          }
        } else {
          const pwd = prompt("Enter Admin Password:");
          if (pwd === "125") {
            localStorage.setItem("admin_logged_in", "true");
            isAdminLoggedIn = true;
            adminLoginBtn.textContent = "🔓 Admin Active";
            adminLoginBtn.style.borderColor = "#10b981";
            adminLoginBtn.style.color = "#4ade80";
            showToast("✅ Admin Login Successful! Ab aap sabhi posts delete kar sakte hain.", "success");
            location.reload();
          } else if (pwd !== null) {
            showToast("❌ Ghalat Password!", "info");
          }
        }
      });
    }

    // 1. REALTIME LISTENER (Strict: Delete button shown ONLY when Admin is logged in)
    dbRef.on("value", (snapshot) => {
      if (!listContainer) return;
      listContainer.innerHTML = "";
      
      const data = snapshot.val();
      if (!data) {
        listContainer.innerHTML = `<p style="color:#94a3b8; font-size:0.82rem; text-align:center; padding:10px;">Abhi koi post nahi hai. Pehli dua aap post karein! ✨</p>`;
        return;
      }

      const postsKeys = Object.keys(data).reverse();

      postsKeys.forEach((key) => {
        const post = data[key];
        
        // STRICT RULE: Sirf tabhi delete button dikhega jab Admin logged in hoga! Normal user ko kabhi nahi dikhega.
        const showDelete = isAdminLoggedIn;

        const card = document.createElement("div");
        card.className = "guestbook-item-card";
        card.innerHTML = `
          <div class="guestbook-item-author" style="display:flex; justify-content:space-between; align-items:center;">
            <span>${escapeHTML(post.author)} ${isAdminLoggedIn ? '<span style="font-size:0.6rem; color:#10b981; margin-left:4px;">(Admin Power)</span>' : ''}</span>
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="font-size:0.68rem; color:#94a3b8;">${post.time || 'Just now'}</span>
              ${showDelete ? `<button type="button" class="btn-delete-post" data-id="${key}" title="Delete post">🗑️</button>` : ''}
            </div>
          </div>
          <p class="guestbook-item-text" style="margin-top:6px;">"${escapeHTML(post.message)}"</p>
        `;
        listContainer.appendChild(card);
      });

      // Delete action bindings (Only accessible by Admin)
      document.querySelectorAll(".btn-delete-post").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const postId = e.currentTarget.getAttribute("data-id");
          if (confirm("👑 Admin Power: Kya aap yeh post live delete karna chahte hain?")) {
            dbRef.child(postId).remove().then(() => {
              showToast("🗑️ Post successfully delete ho gayi hai.", "success");
            }).catch(() => {
              showToast("Error deleting post!", "info");
            });
          }
        });
      });
    });

    // 2. FORM SUBMIT EVENT
    if (guestbookForm) {
      guestbookForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const author = authorInput ? authorInput.value.trim() : "";
        const message = messageInput ? messageInput.value.trim() : "";

        if (!author || !message) {
          showToast("Please enter both your name and message.", "info");
          return;
        }

        const newPostRef = dbRef.push();
        const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        newPostRef.set({
          author: author,
          message: message,
          timestamp: firebase.database.ServerValue.TIMESTAMP,
          time: timeString
        }).then(() => {
          if (authorInput) authorInput.value = "";
          if (messageInput) messageInput.value = "";

          playCandleIgnite();
          showToast("✨ Dua successfully live post ho gayi hai!", "success");
        }).catch(() => {
          showToast("Firebase connection error!", "info");
        });
      });
    }
  }

  function strtr(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function escapeHTML(str) {
    return str ? strtr(String(str)) : "";
  }

  // ========================================================
  // SECURITY SHIELD: BLOCK INSPECT, F12, & RIGHT CLICK
  // ========================================================
  function injectSecurityShield() {
    document.addEventListener('contextmenu', function(e) {
      e.preventDefault();
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        return false;
      }
      if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) {
        e.preventDefault();
        return false;
      }
      if (e.ctrlKey && (e.key === 'U' || e.key === 'S')) {
        e.preventDefault();
        return false;
      }
    });
  }

  // ========================================================
  // 8. INITIALIZE ON DOM READY
  // ========================================================
  document.addEventListener("DOMContentLoaded", () => {
    injectSecurityShield();
    initAmbientParticles();
    initAndroidController();
    initDownloadTriggers();
    initTributeSection();
  });
})();