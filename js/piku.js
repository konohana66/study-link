/* =========================================
   StudyLink AI｜ピク
   piku.js
   Google Apps Script + OpenRouter 接続版
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     設定
  ========================================= */

  const PIKU_GAS_URL =
    "https://script.google.com/macros/s/AKfycbxb-10TmbMk8TbD2Xkn7RVYts-NMUx8gG0xbnDWB9S-L-fAJ5XCYd8HyGz66XdNEzG7/exec";


  /* =========================================
     要素取得
  ========================================= */

  const chat =
    document.getElementById("chat");

  const quickPrompts =
    document.getElementById("quickPrompts");

  const chatForm =
    document.getElementById("chatForm");

  const messageInput =
    document.getElementById("messageInput");

  const sendBtn =
    document.getElementById("sendBtn");

  const clearChatBtn =
    document.getElementById("clearChatBtn");

  const pikuCharacter =
    document.getElementById("pikuCharacter");

  const pikuSpeech =
    document.getElementById("pikuSpeech");


  /* =========================================
     初期チェック
  ========================================= */

  if (
    !chat ||
    !chatForm ||
    !messageInput
  ) {
    console.error(
      "ピクに必要なHTML要素が見つかりません。"
    );
    return;
  }


  /* =========================================
     会話履歴
  ========================================= */

  let conversationHistory = [];


  /* =========================================
     テキスト整理
  ========================================= */

  function cleanText(text) {

    if (text == null) {
      return "";
    }

    let result = String(text);

    result = result.replace(
      /<br\s*\/?>/gi,
      "\n"
    );

    result = result.replace(
      /<[^>]*>/g,
      ""
    );

    const temp =
      document.createElement("textarea");

    temp.innerHTML = result;

    return temp.value;
  }


  /* =========================================
     チャットへメッセージ追加
  ========================================= */

  function addMessage(
    text,
    type = "piku"
  ) {

    const message =
      document.createElement("div");

    message.className =
      type === "user"
        ? "chat-message user-message"
        : "chat-message piku-message";


    const bubble =
      document.createElement("div");

    bubble.className =
      "chat-bubble";


    bubble.textContent =
      cleanText(text);


    message.appendChild(bubble);

    chat.appendChild(message);


    requestAnimationFrame(() => {

      message.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });

    });


    return message;
  }


  /* =========================================
     ピクのメッセージ
  ========================================= */

  function changeSpeech(text) {

    if (!pikuSpeech) {
      return;
    }

    pikuSpeech.textContent =
      cleanText(text);
  }


  /* =========================================
     ピク会話アニメーション
  ========================================= */

  function startTalking() {

    if (!pikuCharacter) {
      return;
    }

    pikuCharacter.classList.add(
      "piku-talk"
    );
  }


  function stopTalking() {

    if (!pikuCharacter) {
      return;
    }

    pikuCharacter.classList.remove(
      "piku-talk"
    );
  }


  /* =========================================
     初期表示
  ========================================= */

  changeSpeech(
    "こんにちは！\n勉強のことなら何でも聞いてね！"
  );


  /* =========================================
     JSONP用ID
  ========================================= */

  let jsonpCounter = 0;


  /* =========================================
     OpenRouter AIへ質問

     CORS回避のため
     GASのdoGet + JSONPを使用
  ========================================= */

  function getPikuAnswer(message) {

    return new Promise((resolve, reject) => {

      const callbackName =
        "pikuCallback_" +
        Date.now() +
        "_" +
        jsonpCounter++;

      const script =
        document.createElement("script");

      let finished = false;


      /* -----------------------------------------
         タイムアウト
      ----------------------------------------- */

      const timeout =
        setTimeout(() => {

          if (finished) {
            return;
          }

          finished = true;

          cleanup();

          reject(
            new Error(
              "GASからの回答がタイムアウトしました。"
            )
          );

        }, 30000);


      /* -----------------------------------------
         後片付け
      ----------------------------------------- */

      function cleanup() {

        clearTimeout(timeout);

        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }

        try {
          delete window[callbackName];
        } catch (error) {
          window[callbackName] = undefined;
        }
      }


      /* -----------------------------------------
         JSONP callback
      ----------------------------------------- */

      window[callbackName] =
        function (data) {

          if (finished) {
            return;
          }

          finished = true;

          cleanup();


          if (
            !data ||
            data.result !== "success"
          ) {

            reject(
              new Error(
                data && data.message
                  ? data.message
                  : "ピクから回答を取得できませんでした。"
              )
            );

            return;
          }


          resolve(
            cleanText(data.reply)
          );
        };


      /* -----------------------------------------
         URL作成
      ----------------------------------------- */

      const history =
        conversationHistory
          .slice(-6)
          .map((item) => {

            return {
              role:
                item.role === "user"
                  ? "user"
                  : "assistant",

              text:
                String(item.text || "")
                  .slice(0, 1000)
            };

          });


      const params =
        new URLSearchParams();

      params.set(
        "type",
        "pikuChat"
      );

      params.set(
        "message",
        message
      );

      params.set(
        "history",
        JSON.stringify(history)
      );

      params.set(
        "callback",
        callbackName
      );


      script.src =
        PIKU_GAS_URL +
        "?" +
        params.toString();


      script.async = true;


      script.onerror =
        function () {

          if (finished) {
            return;
          }

          finished = true;

          cleanup();

          reject(
            new Error(
              "GASへの通信に失敗しました。"
            )
          );
        };


      document.body.appendChild(script);

    });
  }


  /* =========================================
     メッセージ送信
  ========================================= */

  async function sendMessage(text) {

    const message =
      String(text || "").trim();


    if (!message) {
      return;
    }


    /* -----------------------------------------
       文字数
    ----------------------------------------- */

    if (message.length > 2000) {

      addMessage(
        "メッセージが長すぎるみたい。\n2000文字以内で送ってね。",
        "piku"
      );

      return;
    }


    /* -----------------------------------------
       ユーザー表示
    ----------------------------------------- */

    addMessage(
      message,
      "user"
    );


    /* -----------------------------------------
       履歴追加
    ----------------------------------------- */

    conversationHistory.push({
      role: "user",
      text: message
    });


    /* -----------------------------------------
       入力欄
    ----------------------------------------- */

    messageInput.value = "";

    messageInput.style.height =
      "auto";


    /* -----------------------------------------
       ピク考え中
    ----------------------------------------- */

    changeSpeech(
      "考えているよ…"
    );

    startTalking();


    sendBtn.disabled = true;

    messageInput.disabled = true;


    /* -----------------------------------------
       考え中表示
    ----------------------------------------- */

    const thinkingMessage =
      addMessage(
        "考えているよ…",
        "piku"
      );


    try {

      /* ---------------------------------------
         AIへ送信
      --------------------------------------- */

      const answer =
        await getPikuAnswer(
          message
        );


      /* ---------------------------------------
         考え中削除
      --------------------------------------- */

      if (thinkingMessage) {
        thinkingMessage.remove();
      }


      /* ---------------------------------------
         回答表示
      --------------------------------------- */

      addMessage(
        answer,
        "piku"
      );


      /* ---------------------------------------
         履歴追加
      --------------------------------------- */

      conversationHistory.push({
        role: "assistant",
        text: answer
      });


      /* ---------------------------------------
         履歴制限
      --------------------------------------- */

      if (
        conversationHistory.length > 24
      ) {

        conversationHistory =
          conversationHistory.slice(-24);

      }


      /* ---------------------------------------
         ピク
      --------------------------------------- */

      changeSpeech(
        "できたよ！"
      );


    } catch (error) {

      console.error(
        "Piku AI Error:",
        error
      );


      if (thinkingMessage) {
        thinkingMessage.remove();
      }


      addMessage(
        "ごめんね。\n今はうまく回答できなかったみたい。\nもう一度試してみてね。",
        "piku"
      );


      changeSpeech(
        "ごめんね、もう一度試してみて！"
      );


    } finally {

      stopTalking();

      sendBtn.disabled = false;

      messageInput.disabled = false;

      messageInput.focus();

    }
  }


  /* =========================================
     フォーム送信
  ========================================= */

  chatForm.addEventListener(
    "submit",
    (event) => {

      event.preventDefault();

      sendMessage(
        messageInput.value
      );

    }
  );


  /* =========================================
     クイック質問
  ========================================= */

  if (quickPrompts) {

    const buttons =
      quickPrompts.querySelectorAll(
        "button"
      );


    buttons.forEach((button) => {

      button.addEventListener(
        "click",
        () => {

          const prompt =
            button.dataset.prompt ||
            button.textContent.trim();


          if (!prompt) {
            return;
          }


          sendMessage(prompt);

        }
      );

    });

  }


  /* =========================================
     Enter送信
     Shift + Enter = 改行
  ========================================= */

  messageInput.addEventListener(
    "keydown",
    (event) => {

      if (
        event.key === "Enter" &&
        !event.shiftKey
      ) {

        event.preventDefault();

        chatForm.requestSubmit();

      }

    }
  );


  /* =========================================
     textarea自動拡張
  ========================================= */

  messageInput.addEventListener(
    "input",
    () => {

      messageInput.style.height =
        "auto";


      messageInput.style.height =
        Math.min(
          messageInput.scrollHeight,
          180
        ) + "px";

    }
  );


  /* =========================================
     会話クリア
  ========================================= */

  if (clearChatBtn) {

    clearChatBtn.addEventListener(
      "click",
      () => {

        chat.innerHTML = "";

        conversationHistory = [];

        changeSpeech(
          "こんにちは！\n勉強のことなら何でも聞いてね！"
        );

        messageInput.value = "";

        messageInput.style.height =
          "auto";

        messageInput.focus();

      }
    );

  }


  /* =========================================
     起動完了
  ========================================= */

  console.log(
    "StudyLink AI｜ピク 起動完了"
  );

});