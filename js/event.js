/* =========================================
   StudyLink｜イベント
   event.js
   GAS API 接続版
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     設定
  ========================================= */

  const EVENT_API_URL =
    "https://script.google.com/macros/s/AKfycbzpP1sHtfTw2IRjDy2KlF0gF5UicFROKwPWLWg-Cc0XbYTIX0hOB4MIjcDuhKefyzwe/exec";


  /* =========================================
     要素取得
  ========================================= */

  const eventMain =
    document.querySelector(".event-main");


  /* =========================================
     日付表示
  ========================================= */

  function formatDisplayDate(dateString) {

    if (!dateString) {
      return "";
    }

    const parts =
      String(dateString).split("-");

    if (parts.length !== 3) {
      return String(dateString);
    }

    return `${parts[0]}/${parts[1]}/${parts[2]}`;

  }


  /* =========================================
     イベントカード作成
  ========================================= */

  function createEventCard(event) {

    const article =
      document.createElement("article");

    article.className =
      "event-card";


    if (event.status === "開催中") {

      article.classList.add(
        "active-event"
      );

    }

    if (event.status === "開催予定") {

      article.classList.add(
        "upcoming-event"
      );

    }

    if (event.status === "終了") {

      article.classList.add(
        "ended-event"
      );

    }


    article.dataset.eventId =
      event.id;


    /* -----------------------------------------
       イベント画像
    ----------------------------------------- */

    const image =
      document.createElement("div");

    image.className =
      "event-image";


    const imageText =
      document.createElement("div");

    imageText.className =
      "event-image-text";


    imageText.textContent =
      getEventImageText(event);


    image.appendChild(
      imageText
    );


    /* -----------------------------------------
       内容
    ----------------------------------------- */

    const content =
      document.createElement("div");

    content.className =
      "event-card-content";


    /* -----------------------------------------
       状態
    ----------------------------------------- */

    const status =
      document.createElement("div");

    status.className =
      "event-status";


    if (
      event.status ===
      "開催予定"
    ) {

      status.classList.add(
        "upcoming"
      );

    }


    if (
      event.status ===
      "終了"
    ) {

      status.classList.add(
        "ended"
      );

    }


    status.textContent =
      event.status;


    /* -----------------------------------------
       タイトル
    ----------------------------------------- */

    const title =
      document.createElement("h3");

    title.textContent =
      event.name;


    /* -----------------------------------------
       説明
    ----------------------------------------- */

    const description =
      document.createElement("p");

    description.className =
      "event-description";

    description.textContent =
      event.description || "";


    /* -----------------------------------------
       開催期間
    ----------------------------------------- */

    const period =
      document.createElement("div");

    period.className =
      "event-period";


    const periodLabel =
      document.createElement("span");

    periodLabel.textContent =
      "開催期間";


    const periodValue =
      document.createElement("strong");

    periodValue.textContent =
      `${formatDisplayDate(event.startDate)} ～ ${formatDisplayDate(event.endDate)}`;


    period.appendChild(
      periodLabel
    );

    period.appendChild(
      periodValue
    );


    content.appendChild(
      status
    );

    content.appendChild(
      title
    );

    content.appendChild(
      description
    );

    content.appendChild(
      period
    );


    /* =========================================
       開催中イベントのみ進捗表示
    ========================================= */

    if (
      event.status ===
      "開催中"
    ) {

      const progress =
        document.createElement("div");

      progress.className =
        "event-progress";


      const progressHeader =
        document.createElement("div");

      progressHeader.className =
        "progress-header";


      const progressLabel =
        document.createElement("span");

      progressLabel.textContent =
        "全体進捗";


      const progressPercent =
        document.createElement("strong");

      progressPercent.textContent =
        `${event.progress}%`;


      progressHeader.appendChild(
        progressLabel
      );

      progressHeader.appendChild(
        progressPercent
      );


      const progressBar =
        document.createElement("div");

      progressBar.className =
        "progress-bar";


      const progressValue =
        document.createElement("div");

      progressValue.className =
        "progress-value";


      progressValue.style.width =
        `${event.progress}%`;


      progressBar.appendChild(
        progressValue
      );


      progress.appendChild(
        progressHeader
      );

      progress.appendChild(
        progressBar
      );


      content.appendChild(
        progress
      );

    }


    /* =========================================
       詳細ボタン
    ========================================= */

    if (
      event.status !==
      "終了"
    ) {

      const button =
        document.createElement("button");

      button.className =
        "event-detail-button";

      button.type =
        "button";

      button.innerHTML =
        `イベントを見る <span>→</span>`;


      button.addEventListener(
        "click",
        () => {

          window.location.href =
            `event-detail.html?id=${encodeURIComponent(event.id)}`;

        }
      );


      content.appendChild(
        button
      );

    }


    article.appendChild(
      image
    );

    article.appendChild(
      content
    );


    return article;

  }


  /* =========================================
     イベント画像の文字
  ========================================= */

  function getEventImageText(event) {

    const name =
      String(
        event.name || ""
      ).toUpperCase();


    if (
      name.includes("秋") ||
      name.includes("AUTUMN")
    ) {

      return "AUTUMN";

    }


    if (
      name.includes("冬") ||
      name.includes("WINTER")
    ) {

      return "WINTER";

    }


    if (
      name.includes("夏") ||
      name.includes("SUMMER")
    ) {

      return "SUMMER";

    }


    return "EVENT";

  }


  /* =========================================
     ローディング表示
  ========================================= */

  function showLoading() {

    if (!eventMain) {
      return;
    }

    eventMain.innerHTML = "";

    const loading =
      document.createElement("div");

    loading.className =
      "event-loading";

    loading.textContent =
      "イベントを読み込んでいます…";

    eventMain.appendChild(
      loading
    );

  }


  /* =========================================
     エラー表示
  ========================================= */

  function showError() {

    if (!eventMain) {
      return;
    }

    eventMain.innerHTML = "";

    const error =
      document.createElement("div");

    error.className =
      "event-error";

    error.textContent =
      "イベントを読み込めませんでした。";

    eventMain.appendChild(
      error
    );

  }


  /* =========================================
     セクション作成
  ========================================= */

  function createSection(
    title,
    label,
    events
  ) {

    const section =
      document.createElement("section");

    section.className =
      "event-section";


    const sectionTitle =
      document.createElement("div");

    sectionTitle.className =
      "section-title";


    const h2 =
      document.createElement("h2");

    h2.textContent =
      title;


    const span =
      document.createElement("span");

    span.textContent =
      label;


    sectionTitle.appendChild(
      h2
    );

    sectionTitle.appendChild(
      span
    );


    section.appendChild(
      sectionTitle
    );


    if (events.length === 0) {

      const empty =
        document.createElement("p");

      empty.className =
        "event-empty";

      empty.textContent =
        "現在イベントはありません。";

      section.appendChild(
        empty
      );

      return section;

    }


    events.forEach(
      (event) => {

        section.appendChild(
          createEventCard(event)
        );

      }
    );


    return section;

  }


  /* =========================================
     イベント取得
  ========================================= */

  async function loadEvents() {

    showLoading();


    try {

      const response =
        await fetch(
          `${EVENT_API_URL}?type=events`
        );


      if (!response.ok) {

        throw new Error(
          "イベントAPIへの通信に失敗しました。"
        );

      }


      const data =
        await response.json();


      if (
        !data ||
        data.result !==
        "success"
      ) {

        throw new Error(
          data &&
          data.message
            ? data.message
            : "イベント情報を取得できませんでした。"
        );

      }


      const events =
        Array.isArray(data.events)
          ? data.events
          : [];


      renderEvents(
        events
      );


    } catch (error) {

      console.error(
        "StudyLink イベント取得エラー:",
        error
      );

      showError();

    }

  }


  /* =========================================
     イベント表示
  ========================================= */

  function renderEvents(events) {

    if (!eventMain) {
      return;
    }


    eventMain.innerHTML = "";


    const activeEvents =
      events.filter(
        event =>
          event.status ===
          "開催中"
      );


    const upcomingEvents =
      events.filter(
        event =>
          event.status ===
          "開催予定"
      );


    const endedEvents =
      events.filter(
        event =>
          event.status ===
          "終了"
      );


    eventMain.appendChild(
      createSection(
        "開催中のイベント",
        "NOW",
        activeEvents
      )
    );


    eventMain.appendChild(
      createSection(
        "開催予定",
        "COMING",
        upcomingEvents
      )
    );


    eventMain.appendChild(
      createSection(
        "過去のイベント",
        "ARCHIVE",
        endedEvents
      )
    );

  }


  /* =========================================
     起動
  ========================================= */

  loadEvents();


  console.log(
    "StudyLink｜イベント 起動完了"
  );

});