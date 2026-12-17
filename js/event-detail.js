
document.addEventListener("DOMContentLoaded", () => {
  const EVENT_API_URL =
    "https://script.google.com/macros/s/AKfycbzpP1sHtfTw2IRjDy2KlF0gF5UicFROKwPWLWg-Cc0XbYTIX0hOB4MIjcDuhKefyzwe/exec";

  const container = document.getElementById("eventDetail");
  const eventId = new URLSearchParams(location.search).get("id");

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function displayDate(value) {
    const match = String(value || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return match
      ? `${match[1]}/${match[2]}/${match[3]}`
      : String(value || "未設定");
  }

  function formatNumber(value) {
    const number = Number(value);
    return Number.isFinite(number)
      ? number.toLocaleString("ja-JP")
      : String(value ?? "未設定");
  }

  // ミッション条件の表示名
  function getConditionName(condition) {
    const names = {
      study_time: "勉強時間を増やそう！",
      login_days: "ログイン日数を達成しよう！"
    };

    return names[condition] || "イベントミッション";
  }

  // ミッション種類の表示名
  function getTypeName(type) {
    const names = {
      global: "イベント全体ミッション",
      individual: "個人ミッション"
    };

    return names[type] || "イベントミッション";
  }

  // 報酬の表示名
  function getRewardName(type) {
    const names = {
      coin: "コイン",
      item: "アイテム"
    };

    return names[type] || "報酬なし";
  }

  function renderEvent(event) {
    const statusClass = {
      "開催予定": "upcoming",
      "終了": "ended"
    }[event.status] || "";

    const progressNumber = Number(event.progress);
    const progress = Number.isFinite(progressNumber)
      ? Math.max(0, Math.min(100, progressNumber))
      : 0;

    container.innerHTML = `
      <div class="detail-main">
        <section class="hero">
          <span class="hero-label">StudyLink EVENT</span>
          <h2>${escapeHTML(event.name)}</h2>
          <p class="hero-description">
            ${escapeHTML(event.description || "イベントに参加しよう！")}
          </p>
        </section>

        <section class="panel">
          <span class="status ${statusClass}">
            ${escapeHTML(event.status || "開催状況不明")}
          </span>

          <h3 style="margin-top:20px">イベント概要</h3>

          <div class="info-row">
            <span class="info-label">開催期間</span>
            <span class="info-value">
              ${escapeHTML(displayDate(event.startDate))}
              ～ ${escapeHTML(displayDate(event.endDate))}
            </span>
          </div>
        </section>

        <section class="panel">
          <h3>イベント全体の進捗</h3>

          <div class="progress-header">
            <span>全体進捗</span>
            <strong>${progress}%</strong>
          </div>

          <div class="progress-bar"
               role="progressbar"
               aria-valuemin="0"
               aria-valuemax="100"
               aria-valuenow="${progress}"
               aria-label="イベント全体の進捗">
            <div class="progress-value" style="width:${progress}%"></div>
          </div>
        </section>

        <section class="panel">
          <h3>イベントミッション</h3>

          <div id="missionList" class="mission-list">
            <p class="mission-meta">ミッションを読み込んでいます…</p>
          </div>
        </section>
      </div>
    `;

    loadMissions(event.id);
  }

  async function loadMissions(id) {
    const list = document.getElementById("missionList");
    if (!list) return;

    try {
      const url =
        `${EVENT_API_URL}?type=eventMissions&eventId=${encodeURIComponent(id)}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("ミッション情報の取得に失敗しました。");
      }

      const data = await response.json();

      if (data.result !== "success" || !Array.isArray(data.missions)) {
        throw new Error("ミッション情報を取得できませんでした。");
      }

      if (data.missions.length === 0) {
        list.innerHTML =
          '<p class="mission-meta">このイベントにはまだミッションがありません。</p>';
        return;
      }

      list.innerHTML = data.missions.map(mission => {
        const conditionName = getConditionName(mission.condition);
        const typeName = getTypeName(mission.type);
        const rewardName = getRewardName(mission.rewardType);

        const title = mission.name || conditionName;

        const target = formatNumber(mission.target);
        const rewardAmount = mission.rewardAmount != null
          ? formatNumber(mission.rewardAmount)
          : "";

        const rewardText = rewardAmount
          ? `${rewardName}（${rewardAmount}）`
          : rewardName;

        return `
          <article class="mission-card">
            <h4>${escapeHTML(title)}</h4>

            <p class="mission-meta">
              ${escapeHTML(typeName)}
            </p>

            <p class="mission-meta">
              内容：${escapeHTML(conditionName)}
            </p>

            <p class="mission-meta">
              目標：${escapeHTML(target)}
            </p>

            <p class="mission-meta">
              報酬：${escapeHTML(rewardText)}
            </p>
          </article>
        `;
      }).join("");

    } catch (error) {
      console.error("ミッション取得エラー:", error);

      list.innerHTML =
        '<p class="mission-meta">ミッションを読み込めませんでした。時間をおいて再度お試しください。</p>';
    }
  }

  async function loadEvent() {
    if (!eventId) {
      container.innerHTML =
        '<div class="message">イベント一覧からイベントを選び直してください。</div>';
      return;
    }

    try {
      const response = await fetch(`${EVENT_API_URL}?type=events`);

      if (!response.ok) {
        throw new Error("イベント情報の取得に失敗しました。");
      }

      const data = await response.json();

      if (data.result !== "success" || !Array.isArray(data.events)) {
        throw new Error("イベント情報を取得できませんでした。");
      }

      const event = data.events.find(
        item => String(item.id) === eventId
      );

      if (!event) {
        container.innerHTML =
          '<div class="message">イベントが見つかりません。イベント一覧から選び直してください。</div>';
        return;
      }

      renderEvent(event);

    } catch (error) {
      console.error("イベント詳細取得エラー:", error);

      container.innerHTML =
        '<div class="message">イベント情報を読み込めませんでした。時間をおいて再度お試しください。</div>';
    }
  }

  loadEvent();
});
