/* ==========================================================
   Petualangan Pasar Nusantara — Game Controller
   ========================================================== */

const PasarGame = (() => {
  const LB_KEY = "pasar_nusantara_lb_v1";

  const state = {
    playerName: "Petualang",
    avatarId: "ayla",
    mode: "mixed", // mixed | bi | mtk
    score: 0,
    hearts: 3,
    maxHearts: 3,
    wallet: 100000,
    streak: 0,
    basket: [],
    completedIds: new Set(),
    firstTryCorrectIds: new Set(),
    activeMissions: [], // filtered by mode
    currentStallId: null,
    stallQueue: [],
    stallQueueIdx: 0,
    currentMission: null,
    answered: false,
    usedHint: false,
    stats: {
      bi: { correct: 0, total: 0 },
      mtk: { correct: 0, total: 0 }
    },
    // shopping mission working state
    selectedMoney: [],
    // arrange mission working state
    shuffledTokens: [],
    placedIndices: []
  };

  /* ---------- DOM Shortcuts ---------- */
  const $ = (id) => document.getElementById(id);

  function formatRp(num) {
    return "Rp" + Number(num || 0).toLocaleString("id-ID");
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function spawnConfetti(count = 26) {
    const layer = $("confetti-layer");
    const colors = ["#d94e34", "#f5a623", "#238c5b", "#1f6fb2", "#ffd166", "#ff7e5f"];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = (1.6 + Math.random() * 1.4) + "s";
      piece.style.animationDelay = (Math.random() * 0.25) + "s";
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 3400);
    }
  }

  /* ---------- Screen Switching ---------- */
  function showScreen(name) {
    ["home", "map", "play", "result"].forEach((s) => {
      $("screen-" + s).classList.toggle("active", s === name);
    });
    $("hud-bar").classList.toggle("hidden", name === "home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateHUD() {
    $("hud-hearts-icons").textContent =
      "❤️".repeat(Math.max(0, state.hearts)) + "🤍".repeat(Math.max(0, state.maxHearts - state.hearts));
    $("hud-score-val").textContent = state.score;
    $("hud-wallet-val").textContent = formatRp(state.wallet);
    $("hud-basket-count").textContent = state.basket.length;

    const streakPill = $("hud-streak-pill");
    if (state.streak >= 2) {
      streakPill.classList.remove("hidden");
      $("hud-streak-val").textContent = "x" + state.streak;
    } else {
      streakPill.classList.add("hidden");
    }
  }

  /* ---------- Home Setup ---------- */
  function renderHome() {
    $("hero-svg-slot").innerHTML = PASAR_DATA.renderHeroSVG();

    const picker = $("avatar-picker");
    picker.innerHTML = PASAR_DATA.avatars.map((a) => `
      <button type="button" class="avatar-option ${a.id === state.avatarId ? "selected" : ""}" data-avatar="${a.id}" role="radio" aria-checked="${a.id === state.avatarId}">
        ${PASAR_DATA.renderAvatarSVG(a)}
        <span>${a.name}</span>
      </button>
    `).join("");

    picker.querySelectorAll(".avatar-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        PasarAudio.click();
        state.avatarId = btn.dataset.avatar;
        picker.querySelectorAll(".avatar-option").forEach((b) => {
          const active = b.dataset.avatar === state.avatarId;
          b.classList.toggle("selected", active);
          b.setAttribute("aria-checked", String(active));
        });
      });
    });

    renderLeaderboard();
  }

  function loadLeaderboard() {
    try {
      const raw = localStorage.getItem(LB_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveLeaderboardEntry() {
    const list = loadLeaderboard();
    const modeLabel = state.mode === "mixed" ? "Campuran" : state.mode === "bi" ? "B. Indonesia" : "Matematika";
    list.push({
      name: state.playerName,
      score: state.score,
      mode: modeLabel,
      stars: state.firstTryCorrectIds.size,
      total: state.activeMissions.length,
      date: new Date().toLocaleDateString("id-ID")
    });
    list.sort((a, b) => b.score - a.score);
    const top = list.slice(0, 5);
    try {
      localStorage.setItem(LB_KEY, JSON.stringify(top));
    } catch {
      // ignore storage quota errors
    }
  }

  function renderLeaderboard() {
    const list = loadLeaderboard();
    const el = $("home-leaderboard");
    const clearBtn = $("btn-clear-lb");
    if (!list.length) {
      el.innerHTML = `<li class="lb-empty">Belum ada skor tersimpan. Ayo jadi juara pasar pertama!</li>`;
      clearBtn.classList.add("hidden");
      return;
    }
    clearBtn.classList.remove("hidden");
    const medals = ["🥇", "🥈", "🥉", "4.", "5."];
    el.innerHTML = list.map((entry, idx) => `
      <li>
        <span>${medals[idx] || idx + 1 + "."} <strong>${escapeHtml(entry.name)}</strong> <small>(${escapeHtml(entry.mode)})</small></span>
        <span><strong>${entry.score}</strong> poin</span>
      </li>
    `).join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- Start Game ---------- */
  function startGame(mode) {
    PasarAudio.click();
    const nameInput = $("player-name").value.trim();
    state.playerName = nameInput || "Petualang";
    state.mode = mode;
    state.score = 0;
    state.hearts = 3;
    state.wallet = 100000;
    state.streak = 0;
    state.basket = [];
    state.completedIds = new Set();
    state.firstTryCorrectIds = new Set();
    state.stats = {
      bi: { correct: 0, total: 0 },
      mtk: { correct: 0, total: 0 }
    };

    if (mode === "mixed") {
      state.activeMissions = PASAR_DATA.missions.filter((m) => m.featured);
    } else if (mode === "bi") {
      state.activeMissions = PASAR_DATA.missions.filter((m) => m.subject === "bi");
    } else {
      state.activeMissions = PASAR_DATA.missions.filter((m) => m.subject === "mtk");
    }

    updateHUD();
    renderMap();
    showScreen("map");
  }

  /* ---------- Market Map ---------- */
  function renderMap() {
    const avatar = PASAR_DATA.avatars.find((a) => a.id === state.avatarId) || PASAR_DATA.avatars[0];
    $("map-player-avatar").innerHTML = PASAR_DATA.renderAvatarSVG(avatar);

    const modeName =
      state.mode === "mixed"
        ? "Petualangan Campuran (Bahasa Indonesia & Matematika)"
        : state.mode === "bi"
          ? "Fokus Bahasa Indonesia Kelas 4"
          : "Fokus Matematika Kelas 4";

    $("map-welcome").textContent = `Halo, ${state.playerName}!`;
    $("map-subtitle").textContent = `${modeName} — pilih kios untuk mulai berbelanja & belajar.`;

    const doneCount = state.completedIds.size;
    const totalCount = state.activeMissions.length;
    $("map-progress-text").textContent = `${doneCount} / ${totalCount} Misi`;
    $("map-progress-fill").style.width = `${totalCount ? Math.round((doneCount / totalCount) * 100) : 0}%`;

    $("btn-finish-early").classList.toggle("hidden", doneCount === 0);

    const grid = $("stall-grid");
    grid.innerHTML = PASAR_DATA.stalls.map((stall) => {
      const missions = state.activeMissions.filter((m) => m.stallId === stall.id);
      const completed = missions.filter((m) => state.completedIds.has(m.id)).length;
      const earnedStars = missions.filter((m) => state.firstTryCorrectIds.has(m.id)).length;
      const isDone = missions.length > 0 && completed === missions.length;
      const starsStr = "⭐".repeat(earnedStars) + "☆".repeat(Math.max(0, missions.length - earnedStars));

      return `
        <article class="stall-card ${isDone ? "completed" : ""}" style="--stall-color:${stall.color}">
          <div class="stall-awning"></div>
          <div class="stall-body">
            <div class="stall-top">
              <div class="stall-merchant-svg">${PASAR_DATA.renderAvatarSVG(stall.avatar)}</div>
              <div class="stall-title-wrap">
                <span class="stall-level-pill">${stall.level}</span>
                <h3 class="stall-name">${stall.name}</h3>
                <div class="stall-merchant-label">Pedagang: ${stall.merchant} • ${completed}/${missions.length} misi</div>
              </div>
            </div>
            <div class="stall-goods">${stall.goods}</div>
            <div class="stall-footer">
              <div class="stall-stars" title="Bintang diraih">${starsStr}</div>
              <button class="btn ${isDone ? "btn-ghost" : "btn-primary"} btn-sm" data-stall="${stall.id}" ${isDone ? "disabled" : ""}>
                ${isDone ? "✓ Selesai" : completed > 0 ? "Lanjutkan →" : "Kunjungi Kios →"}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("button[data-stall]").forEach((btn) => {
      btn.addEventListener("click", () => {
        enterStall(btn.dataset.stall);
      });
    });
  }

  function enterStall(stallId) {
    PasarAudio.click();
    const missions = state.activeMissions.filter((m) => m.stallId === stallId);
    const remaining = missions.filter((m) => !state.completedIds.has(m.id));
    if (!remaining.length) {
      // Allow replaying info toast by simply returning or entering first mission? Better: let user see map finished
      return;
    }
    state.currentStallId = stallId;
    state.stallQueue = remaining;
    state.stallQueueIdx = 0;
    loadMission(state.stallQueue[0]);
    showScreen("play");
  }

  /* ---------- Load & Render Mission ---------- */
  function loadMission(mission) {
    state.currentMission = mission;
    state.answered = false;
    state.usedHint = false;
    state.selectedMoney = [];
    state.placedIndices = [];

    const stall = PASAR_DATA.stalls.find((s) => s.id === mission.stallId);
    const stallAll = state.activeMissions.filter((m) => m.stallId === stall.id);
    const missionNumInStall = stallAll.findIndex((m) => m.id === mission.id) + 1;

    $("play-stall-badge").textContent = `🏪 ${stall.name}`;
    const subjBadge = $("play-subject-badge");
    subjBadge.textContent = mission.subject === "bi" ? "📖 Bahasa Indonesia" : "🔢 Matematika";
    subjBadge.className = `badge badge-subject ${mission.subject}`;
    $("play-mission-counter").textContent = `Misi ${missionNumInStall} / ${stallAll.length}`;

    $("play-merchant-avatar").innerHTML = PASAR_DATA.renderAvatarSVG(stall.avatar);
    $("play-merchant-name").textContent = stall.merchant;
    $("play-dialogue").textContent = mission.dialogue;

    const typeLabels = {
      quiz: "💬 Kuis Pilihan Ganda",
      shopping: "💰 Tantangan Belanja",
      arrange: "🧩 Susun Urutan"
    };
    $("play-type-pill").textContent = typeLabels[mission.type] || "Misi";

    $("hint-box").classList.add("hidden");
    $("btn-hint").disabled = false;
    $("btn-hint").textContent = "💡 Petunjuk";

    const passageEl = $("mission-passage");
    if (mission.passage) {
      passageEl.textContent = mission.passage;
      passageEl.classList.remove("hidden");
    } else {
      passageEl.classList.add("hidden");
    }

    $("mission-question").innerHTML = escapeHtml(mission.question).replace(/\n/g, "<br />");
    $("feedback-panel").classList.add("hidden");

    const arena = $("mission-arena");
    if (mission.type === "quiz") {
      renderQuizArena(mission, arena);
    } else if (mission.type === "shopping") {
      renderShoppingArena(mission, arena);
    } else if (mission.type === "arrange") {
      renderArrangeArena(mission, arena);
    }
  }

  /* ---------- Type 1: Quiz ---------- */
  function renderQuizArena(mission, container) {
    const keys = ["A", "B", "C", "D"];
    container.innerHTML = `
      <div class="quiz-options">
        ${mission.options.map((opt, idx) => `
          <button type="button" class="quiz-option" data-idx="${idx}">
            <span class="opt-key">${keys[idx]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `).join("")}
      </div>
    `;

    container.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.answered) return;
        const chosen = Number(btn.dataset.idx);
        const isCorrect = chosen === mission.answer;
        container.querySelectorAll(".quiz-option").forEach((b, i) => {
          b.disabled = true;
          if (i === mission.answer) b.classList.add("correct");
        });
        if (!isCorrect) btn.classList.add("wrong");
        resolveMission(isCorrect);
      });
    });
  }

  /* ---------- Type 2: Shopping Cash Register ---------- */
  function renderShoppingArena(mission, container) {
    const itemsHtml = mission.items.map((it) => `
      <div class="receipt-row">
        <div class="receipt-row-left">
          <span class="item-emoji">${it.emoji}</span>
          <span>${escapeHtml(it.name)}</span>
        </div>
        <strong>${formatRp(it.price)}</strong>
      </div>
    `).join("");

    const extraHtml = mission.extraNote
      ? `<div class="receipt-extra ${mission.extraType === "discount" ? "discount" : ""}">${escapeHtml(mission.extraNote)}</div>`
      : "";

    const denomHtml = PASAR_DATA.denominations.map((d) => `
      <button type="button" class="money-btn ${d.cls}" data-val="${d.value}">
        <strong>${d.label}</strong>
        <small>${d.sub}</small>
      </button>
    `).join("");

    container.innerHTML = `
      <div class="shop-layout">
        <div class="shop-receipt">
          <div class="receipt-title">🧾 Daftar Belanjaan</div>
          <div class="receipt-items">${itemsHtml}</div>
          ${extraHtml}
        </div>
        <div class="cash-tray-panel">
          <div class="cash-display">
            <small>Total Dipilih</small>
            <strong id="shop-total-display">Rp0</strong>
          </div>
          <div class="denom-grid">${denomHtml}</div>
          <div class="cash-selected-chips" id="shop-chips">
            <span class="arrange-placeholder">Tekan uang Rupiah di atas...</span>
          </div>
          <div class="shop-actions">
            <button type="button" class="btn btn-ghost btn-sm" id="btn-shop-clear">Hapus</button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-shop-pay">${escapeHtml(mission.actionLabel || "Bayar!")}</button>
          </div>
        </div>
      </div>
    `;

    const refreshCash = () => {
      const sum = state.selectedMoney.reduce((acc, v) => acc + v, 0);
      $("shop-total-display").textContent = formatRp(sum);
      const chips = $("shop-chips");
      if (!state.selectedMoney.length) {
        chips.innerHTML = `<span class="arrange-placeholder">Tekan uang Rupiah di atas...</span>`;
      } else {
        chips.innerHTML = state.selectedMoney.map((v, idx) =>
          `<button type="button" class="cash-chip" data-remove="${idx}" title="Hapus lembar ini">${formatRp(v)} ✕</button>`
        ).join("");
        chips.querySelectorAll(".cash-chip").forEach((c) => {
          c.addEventListener("click", () => {
            if (state.answered) return;
            state.selectedMoney.splice(Number(c.dataset.remove), 1);
            refreshCash();
          });
        });
      }
    };

    container.querySelectorAll(".money-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.answered) return;
        PasarAudio.coin();
        state.selectedMoney.push(Number(btn.dataset.val));
        refreshCash();
      });
    });

    $("btn-shop-clear").addEventListener("click", () => {
      if (state.answered) return;
      PasarAudio.click();
      state.selectedMoney = [];
      refreshCash();
    });

    $("btn-shop-pay").addEventListener("click", () => {
      if (state.answered) return;
      const sum = state.selectedMoney.reduce((acc, v) => acc + v, 0);
      if (sum === 0) {
        $("shop-chips").innerHTML = `<span class="arrange-placeholder" style="color:#b3361f;">Pilih uang Rupiah terlebih dahulu!</span>`;
        return;
      }
      const isCorrect = sum === mission.targetAmount;
      container.querySelectorAll("button").forEach((b) => (b.disabled = true));
      resolveMission(isCorrect, isCorrect ? "" : `Kamu memasukkan ${formatRp(sum)}, seharusnya ${formatRp(mission.targetAmount)}.`);
    });
  }

  /* ---------- Type 3: Arrange Tokens ---------- */
  function renderArrangeArena(mission, container) {
    // Ensure shuffled order differs from correct order
    let indices = mission.tokens.map((_, i) => i);
    do {
      indices = shuffle(indices);
    } while (indices.every((v, i) => v === i) && indices.length > 1);

    state.shuffledTokens = indices.map((origIdx) => ({
      origIdx,
      text: mission.tokens[origIdx]
    }));
    state.placedIndices = [];

    container.innerHTML = `
      <div class="arrange-wrap">
        <div class="arrange-zone" id="arrange-zone">
          <span class="arrange-placeholder">Klik kartu di bawah untuk menyusun jawaban di sini...</span>
        </div>
        <div class="arrange-bank" id="arrange-bank"></div>
        <div class="arrange-actions">
          <button type="button" class="btn btn-ghost btn-sm" id="btn-arrange-reset">Ulangi</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-arrange-check">Periksa Jawaban</button>
        </div>
      </div>
    `;

    const renderTokens = () => {
      const zone = $("arrange-zone");
      const bank = $("arrange-bank");

      if (!state.placedIndices.length) {
        zone.innerHTML = `<span class="arrange-placeholder">Klik kartu di bawah untuk menyusun jawaban di sini...</span>`;
      } else {
        zone.innerHTML = state.placedIndices.map((bankIdx, pos) => `
          <button type="button" class="word-chip placed" data-pos="${pos}" ${state.answered ? "disabled" : ""}>
            ${pos + 1}. ${escapeHtml(state.shuffledTokens[bankIdx].text)}
          </button>
        `).join("");
        zone.querySelectorAll(".word-chip").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (state.answered) return;
            PasarAudio.click();
            state.placedIndices.splice(Number(btn.dataset.pos), 1);
            renderTokens();
          });
        });
      }

      bank.innerHTML = state.shuffledTokens.map((tok, bankIdx) => {
        const used = state.placedIndices.includes(bankIdx);
        return `
          <button type="button" class="word-chip ${used ? "used" : ""}" data-bank="${bankIdx}" ${used || state.answered ? "disabled" : ""}>
            ${escapeHtml(tok.text)}
          </button>
        `;
      }).join("");

      bank.querySelectorAll(".word-chip:not(:disabled)").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (state.answered) return;
          PasarAudio.click();
          state.placedIndices.push(Number(btn.dataset.bank));
          renderTokens();
        });
      });
    };

    renderTokens();

    $("btn-arrange-reset").addEventListener("click", () => {
      if (state.answered) return;
      PasarAudio.click();
      state.placedIndices = [];
      renderTokens();
    });

    $("btn-arrange-check").addEventListener("click", () => {
      if (state.answered) return;
      if (state.placedIndices.length !== mission.tokens.length) {
        const zone = $("arrange-zone");
        if (!zone.querySelector(".arrange-warn")) {
          const warn = document.createElement("span");
          warn.className = "arrange-placeholder arrange-warn";
          warn.style.color = "#b3361f";
          warn.style.width = "100%";
          warn.textContent = "Susun semua kartu terlebih dahulu sebelum memeriksa!";
          zone.appendChild(warn);
        }
        return;
      }
      const isCorrect = state.placedIndices.every((bankIdx, pos) => state.shuffledTokens[bankIdx].origIdx === pos);
      container.querySelectorAll("button").forEach((b) => (b.disabled = true));
      resolveMission(isCorrect, isCorrect ? "" : `Urutan yang tepat: ${mission.tokens.join(" → ")}`);
    });
  }

  /* ---------- Resolve Mission ---------- */
  function resolveMission(isCorrect, extraWrongNote = "") {
    state.answered = true;
    const mission = state.currentMission;
    state.completedIds.add(mission.id);
    state.stats[mission.subject].total += 1;

    const panel = $("feedback-panel");
    const icon = $("feedback-icon");
    const title = $("feedback-title");
    const expl = $("feedback-explanation");
    const reward = $("feedback-reward");

    if (isCorrect) {
      PasarAudio.correct();
      state.streak += 1;
      state.stats[mission.subject].correct += 1;
      state.firstTryCorrectIds.add(mission.id);

      const basePts = state.usedHint ? 80 : 100;
      const streakBonus = state.streak >= 2 ? 25 : 0;
      const totalPts = basePts + streakBonus;
      state.score += totalPts;

      if (mission.type === "shopping") {
        // Deduct realistic net spending or celebrate smart shopping
        const spend = mission.extraType === "info" ? 34000 : mission.targetAmount;
        state.wallet = Math.max(0, state.wallet - spend);
      } else {
        // Cashback / reward bonus coin for completing missions
        state.wallet += 5000;
      }

      if (mission.rewardItem) {
        state.basket.push(mission.rewardItem);
      }

      panel.className = "feedback-panel is-correct";
      icon.textContent = state.streak >= 3 ? "🌟" : "🎉";
      title.textContent = state.streak >= 2 ? `Hebat! Benar Beruntun x${state.streak}!` : "Benar Sekali!";
      expl.textContent = mission.explanation;
      reward.textContent = `+${totalPts} Poin${streakBonus ? " (termasuk Bonus Combo +25!)" : ""} • Masuk keranjang: ${mission.rewardItem}`;
      spawnConfetti(state.streak >= 2 ? 36 : 20);
    } else {
      PasarAudio.wrong();
      state.streak = 0;
      state.hearts = Math.max(0, state.hearts - 1);

      panel.className = "feedback-panel is-wrong";
      icon.textContent = "💡";
      title.textContent = "Belum tepat, yuk pelajari pembahasannya!";
      expl.textContent = (extraWrongNote ? extraWrongNote + " " : "") + mission.explanation;
      reward.textContent = state.hearts > 0 ? "Tetap semangat! Lanjut ke misi berikutnya." : "Nyawa habis, yuk lihat rapor petualanganmu!";
    }

    const nextBtn = $("btn-next-mission");
    const isLastInStall = state.stallQueueIdx >= state.stallQueue.length - 1;
    const allDone = state.completedIds.size >= state.activeMissions.length;
    if (state.hearts === 0 || allDone) {
      nextBtn.textContent = "Lihat Rapor 🏆";
    } else if (isLastInStall) {
      nextBtn.textContent = "Kembali ke Peta Pasar →";
    } else {
      nextBtn.textContent = "Misi Berikutnya →";
    }

    updateHUD();
    panel.classList.remove("hidden");
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function advanceAfterMission() {
    PasarAudio.click();
    if (state.hearts === 0 || state.completedIds.size >= state.activeMissions.length) {
      finishGame();
      return;
    }
    if (state.stallQueueIdx < state.stallQueue.length - 1) {
      state.stallQueueIdx += 1;
      loadMission(state.stallQueue[state.stallQueueIdx]);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      renderMap();
      showScreen("map");
    }
  }

  /* ---------- Result / Rapor ---------- */
  function finishGame() {
    PasarAudio.victory();
    saveLeaderboardEntry();

    const totalDone = state.stats.bi.total + state.stats.mtk.total;
    const totalCorrect = state.stats.bi.correct + state.stats.mtk.correct;
    const accuracy = totalDone ? Math.round((totalCorrect / totalDone) * 100) : 0;

    $("result-trophy").textContent = accuracy >= 80 ? "🏆" : accuracy >= 50 ? "🥈" : "🌟";
    $("result-title").textContent =
      accuracy >= 80
        ? `Hebat, ${state.playerName}! Jagoan Pasar!`
        : accuracy >= 50
          ? `Kerja Bagus, ${state.playerName}!`
          : `Semangat Belajar, ${state.playerName}!`;

    $("result-subtitle").textContent =
      `Kamu menyelesaikan ${totalDone} dari ${state.activeMissions.length} misi di Pasar Nusantara.`;

    $("res-score").textContent = state.score;
    $("res-stars").textContent = `${state.firstTryCorrectIds.size} / ${state.activeMissions.length}`;
    $("res-accuracy").textContent = `${accuracy}%`;
    $("res-wallet").textContent = formatRp(state.wallet);

    // Subject breakdown bars
    const biRow = $("res-bi-row");
    const mtkRow = $("res-mtk-row");
    biRow.classList.toggle("hidden", state.stats.bi.total === 0);
    mtkRow.classList.toggle("hidden", state.stats.mtk.total === 0);

    const biPct = state.stats.bi.total ? Math.round((state.stats.bi.correct / state.stats.bi.total) * 100) : 0;
    const mtkPct = state.stats.mtk.total ? Math.round((state.stats.mtk.correct / state.stats.mtk.total) * 100) : 0;
    $("res-bi-text").textContent = `${state.stats.bi.correct}/${state.stats.bi.total} (${biPct}%)`;
    $("res-bi-bar").style.width = biPct + "%";
    $("res-mtk-text").textContent = `${state.stats.mtk.correct}/${state.stats.mtk.total} (${mtkPct}%)`;
    $("res-mtk-bar").style.width = mtkPct + "%";

    // Basket items
    const basketWrap = $("res-basket-items");
    if (!state.basket.length) {
      basketWrap.innerHTML = `<span class="arrange-placeholder">Keranjang masih kosong. Ayo main lagi untuk mengumpulkan belanjaan!</span>`;
    } else {
      basketWrap.innerHTML = state.basket.map((item) => `<span class="basket-chip">${escapeHtml(item)}</span>`).join("");
    }

    // Friendly tip
    let tip = "Luar biasa! Kamu menguasai Bahasa Indonesia dan Matematika Kelas 4 dengan sangat baik.";
    if (state.stats.bi.total > 0 && state.stats.mtk.total > 0) {
      if (biPct < mtkPct && biPct < 80) {
        tip = "Tip belajar: Kemampuan berhitungmu keren! Coba buka tombol 📘 Panduan untuk mengulang materi Bahasa Indonesia.";
      } else if (mtkPct < biPct && mtkPct < 80) {
        tip = "Tip belajar: Kemampuan literasimu keren! Coba latih kembali Mode Matematika untuk mengasah hitungan pasar.";
      } else if (accuracy < 75) {
        tip = "Tip belajar: Jangan takut mencoba lagi! Gunakan tombol 💡 Petunjuk jika ada soal yang terasa sulit.";
      }
    } else if (accuracy < 75) {
      tip = "Tip belajar: Coba ulangi sekali lagi dan baca pembahasan tiap soal dengan teliti agar makin mahir!";
    }
    $("result-tip").textContent = tip;

    spawnConfetti(48);
    showScreen("result");
  }

  /* ---------- Modals ---------- */
  function openModal(id) {
    PasarAudio.click();
    $(id).classList.remove("hidden");
  }

  function closeModal(id) {
    PasarAudio.click();
    $(id).classList.add("hidden");
  }

  function renderBasketModal() {
    const el = $("modal-basket-list");
    if (!state.basket.length) {
      el.innerHTML = `<p style="color:#6b5748;text-align:center;">Keranjang belanja masih kosong. Selesaikan misi dengan benar untuk mengumpulkan barang belanjaan!</p>`;
    } else {
      el.innerHTML = state.basket.map((it) => `<div class="basket-modal-item">✓ ${escapeHtml(it)}</div>`).join("");
    }
    openModal("modal-basket");
  }

  function renderGuideTab(tab) {
    document.querySelectorAll(".guide-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.guideTab === tab);
    });
    const list = PASAR_DATA.guide[tab] || [];
    $("guide-content").innerHTML = list.map((g) => `
      <div class="guide-item">
        <h4>${escapeHtml(g.title)}</h4>
        <p>${escapeHtml(g.text)}</p>
      </div>
    `).join("");
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    // Mode buttons
    document.querySelectorAll(".mode-card[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => startGame(btn.dataset.mode));
    });

    // Header navigation
    $("btn-home").addEventListener("click", () => {
      PasarAudio.click();
      renderLeaderboard();
      showScreen("home");
    });

    $("btn-back-home").addEventListener("click", () => {
      PasarAudio.click();
      renderLeaderboard();
      showScreen("home");
    });

    $("btn-back-map").addEventListener("click", () => {
      PasarAudio.click();
      renderMap();
      showScreen("map");
    });

    $("btn-finish-early").addEventListener("click", () => finishGame());

    $("btn-sound").addEventListener("click", () => {
      const on = PasarAudio.toggle();
      $("btn-sound").textContent = on ? "🔊" : "🔇";
    });

    $("btn-basket").addEventListener("click", renderBasketModal);

    $("btn-guide").addEventListener("click", () => {
      renderGuideTab("bi");
      openModal("modal-guide");
    });

    document.querySelectorAll(".guide-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        PasarAudio.click();
        renderGuideTab(btn.dataset.guideTab);
      });
    });

    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    // Hint button
    $("btn-hint").addEventListener("click", () => {
      if (!state.currentMission) return;
      PasarAudio.click();
      state.usedHint = true;
      $("hint-text").textContent = state.currentMission.hint;
      $("hint-box").classList.remove("hidden");
      $("btn-hint").disabled = true;
      $("btn-hint").textContent = "💡 Petunjuk Dibuka";
    });

    // Next mission
    $("btn-next-mission").addEventListener("click", advanceAfterMission);

    // Result actions
    $("btn-play-again").addEventListener("click", () => startGame(state.mode));
    $("btn-go-home").addEventListener("click", () => {
      PasarAudio.click();
      renderLeaderboard();
      showScreen("home");
    });

    // Clear leaderboard
    $("btn-clear-lb").addEventListener("click", () => {
      PasarAudio.click();
      localStorage.removeItem(LB_KEY);
      renderLeaderboard();
    });
  }

  function init() {
    renderHome();
    bindEvents();
  }

  return { init };
})();

document.addEventListener("DOMContentLoaded", PasarGame.init);
