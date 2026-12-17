// ====================
// Study Link
// 空間図形
// ====================

const GAS_URL =
    "https://script.google.com/macros/s/AKfycbxdL1vYB2Iv6hpQOTDnvmBaIAChjsxXUvEIQdm9U-TM2hqBPeSGsrkVdJwLVNqN4Mcp/exec";


// ====================
// 状態
// ====================

let currentQuestion = 0;
let score = 0;
let earnedXP = 0;

let questionCount = 0;
let quiz = [];

let weaknessMode = false;

let studyStartTime = null;


// ====================
// HTML要素
// ====================

const countArea =
    document.getElementById("countArea");

const quizArea =
    document.getElementById("quizArea");

const finishArea =
    document.getElementById("finish");

const progress =
    document.getElementById("progress");

const questionElement =
    document.getElementById("question");

const answersElement =
    document.getElementById("answers");

const resultElement =
    document.getElementById("result");

const scoreElement =
    document.getElementById("score");

const xpResultElement =
    document.getElementById("xpResult");


// ====================
// クイズ開始
// ====================

function startQuiz(count) {

    const urlParams =
        new URLSearchParams(
            location.search
        );

    weaknessMode =
        urlParams.get("mode") ===
        "weakness";

    questionCount =
        count;

    currentQuestion = 0;
    score = 0;
    earnedXP = 0;

    quiz =
        createQuiz(
            questionCount
        );

    studyStartTime =
        Date.now();

    countArea.style.display =
        "none";

    quizArea.style.display =
        "block";

    if (quiz.length === 0) {

        if (weaknessMode) {

            alert(
                "この単元には現在、弱点問題がありません。"
            );

            location.href =
                "weakness.html";

            return;
        }

        finishQuiz();

        return;
    }

    showQuestion();
}


// ====================
// ランダム整数
// ====================

function randomInt(min, max) {

    return Math.floor(
        Math.random() *
            (max - min + 1)
    ) + min;

}


// ====================
// クイズ作成
// ====================

function createQuiz(count) {

    // ====================
    // 弱点モード
    // ====================

    if (weaknessMode) {

        const weaknesses =
            JSON.parse(
                localStorage.getItem(
                    "studyLinkWeaknesses"
                ) || "{}"
            );

        const data =
            weaknesses?.["数学"]?.["空間図形"];

        if (
            !data ||
            !data.questions
        ) {

            return [];

        }

        const weakQuestions =
            Object.entries(
                data.questions
            )
                .filter(
                    ([id, q]) =>
                        q.level > 0
                )
                .sort(
                    ([idA, a], [idB, b]) =>
                        b.level - a.level
                );

        if (
            weakQuestions.length === 0
        ) {

            return [];

        }

        const result = [];

        for (
            let i = 0;
            i < count;
            i++
        ) {

            const [
                id,
                q
            ] =
                weakQuestions[
                    i %
                    weakQuestions.length
                ];

            result.push({

                id: id,

                subject:
                    "数学",

                unit:
                    "空間図形",

                question:
                    q.question,

                choices:
                    q.choices.map(
                        String
                    ),

                answer:
                    q.answer

            });

        }

        return result;

    }


    // ====================
    // 通常モード
    // ====================

    return createNormalQuiz(
        count
    );
}


// ====================
// 通常問題作成
// ====================

function createNormalQuiz(count) {

    const quiz = [];

    while (quiz.length < count) {

        const type = randomInt(1, 20);

        let question;
        let answer;


        // ====================
        // ① 立方体の頂点
        // ====================

        if (type === 1) {

            question =
                "立方体の頂点は何個ありますか？";

            answer = 8;

        }


        // ====================
        // ② 立方体の辺
        // ====================

        else if (type === 2) {

            question =
                "立方体の辺は何本ありますか？";

            answer = 12;

        }


        // ====================
        // ③ 立方体の面
        // ====================

        else if (type === 3) {

            question =
                "立方体の面は何個ありますか？";

            answer = 6;

        }


        // ====================
        // ④ 直方体の頂点
        // ====================

        else if (type === 4) {

            question =
                "直方体の頂点は何個ありますか？";

            answer = 8;

        }


        // ====================
        // ⑤ 直方体の辺
        // ====================

        else if (type === 5) {

            question =
                "直方体の辺は何本ありますか？";

            answer = 12;

        }


        // ====================
        // ⑥ 直方体の面
        // ====================

        else if (type === 6) {

            question =
                "直方体の面は何個ありますか？";

            answer = 6;

        }


        // ====================
        // ⑦ 三角柱の面
        // ====================

        else if (type === 7) {

            question =
                "三角柱の面は何個ありますか？";

            answer = 5;

        }


        // ====================
        // ⑧ 三角柱の頂点
        // ====================

        else if (type === 8) {

            question =
                "三角柱の頂点は何個ありますか？";

            answer = 6;

        }


        // ====================
        // ⑨ 三角柱の辺
        // ====================

        else if (type === 9) {

            question =
                "三角柱の辺は何本ありますか？";

            answer = 9;

        }


        // ====================
        // ⑩ 円柱の底面
        // ====================

        else if (type === 10) {

            question =
                "円柱の底面は何個ありますか？";

            answer = 2;

        }


        // ====================
        // ⑪ 円柱の側面
        // ====================

        else if (type === 11) {

            question =
                "円柱の側面は何個ありますか？";

            answer = 1;

        }


        // ====================
        // ⑫ 円柱の面
        // ====================

        else if (type === 12) {

            question =
                "円柱の面は全部で何個ありますか？";

            answer = 3;

        }


        // ====================
        // ⑬ 正四角錐の頂点
        // ====================

        else if (type === 13) {

            question =
                "正四角錐の頂点は何個ありますか？";

            answer = 5;

        }


        // ====================
        // ⑭ 正四角錐の面
        // ====================

        else if (type === 14) {

            question =
                "正四角錐の面は何個ありますか？";

            answer = 5;

        }


        // ====================
        // ⑮ 正四角錐の辺
        // ====================

        else if (type === 15) {

            question =
                "正四角錐の辺は何本ありますか？";

            answer = 8;

        }


        // ====================
        // ⑯ 立方体の1辺から体積
        // ====================

        else if (type === 16) {

            const a =
                randomInt(2, 10);

            question =
                `1辺が${a}cmの立方体の体積は何cm³ですか？`;

            answer =
                a * a * a;

        }


        // ====================
        // ⑰ 直方体の体積
        // ====================

        else if (type === 17) {

            const a =
                randomInt(2, 10);

            const b =
                randomInt(2, 10);

            const c =
                randomInt(2, 10);

            question =
                `縦${a}cm、横${b}cm、高さ${c}cmの直方体の体積は何cm³ですか？`;

            answer =
                a * b * c;

        }


        // ====================
        // ⑱ 立方体の表面積
        // ====================

        else if (type === 18) {

            const a =
                randomInt(2, 10);

            question =
                `1辺が${a}cmの立方体の表面積は何cm²ですか？`;

            answer =
                6 * a * a;

        }


        // ====================
        // ⑲ 直方体の表面積
        // ====================

        else if (type === 19) {

            const a =
                randomInt(2, 8);

            const b =
                randomInt(2, 8);

            const c =
                randomInt(2, 8);

            question =
                `縦${a}cm、横${b}cm、高さ${c}cmの直方体の表面積は何cm²ですか？`;

            answer =
                2 * (
                    a * b +
                    b * c +
                    c * a
                );

        }


        // ====================
        // ⑳ 柱体の頂点
        // ====================

        else {

            const n =
                randomInt(3, 8);

            question =
                `底面が${n}角形の柱体の頂点は何個ありますか？`;

            answer =
                n * 2;

        }


        // ====================
        // 4択作成
        // ====================

        const choices = [
            String(answer)
        ];

        while (
            choices.length < 4
        ) {

            let wrong;

            if (answer <= 10) {

                wrong =
                    answer +
                    randomInt(-4, 4);

            } else {

                wrong =
                    answer +
                    randomInt(-20, 20);

            }

            if (
                wrong <= 0 ||
                wrong === answer
            ) {

                continue;

            }

            if (
                !choices.includes(
                    String(wrong)
                )
            ) {

                choices.push(
                    String(wrong)
                );

            }

        }


        // ====================
        // シャッフル
        // ====================

        choices.sort(
            () =>
                Math.random() - 0.5
        );


        // ====================
        // 問題追加
        // ====================

        quiz.push({

            id:
                `math-space-${quiz.length + 1}-${Date.now()}-${Math.random()}`,

            subject:
                "数学",

            unit:
                "空間図形",

            question:
                question,

            choices:
                choices,

            answer:
                choices.indexOf(
                    String(answer)
                )

        });

    }

    return quiz;
}


// ====================
// 問題表示
// ====================

function showQuestion() {

    const q =
        quiz[currentQuestion];

    if (!q) {

        finishQuiz();

        return;

    }

    progress.textContent =
        `第${currentQuestion + 1}問 / ${quiz.length}問`;

    questionElement.textContent =
        q.question;

    resultElement.textContent =
        "";

    answersElement.innerHTML =
        "";

    const choices =
        q.choices
            .map(
                (choice, index) => ({

                    choice,

                    correct:
                        index ===
                        q.answer

                })
            )
            .sort(
                () =>
                    Math.random() - 0.5
            );


    choices.forEach(
        item => {

            const button =
                document.createElement(
                    "button"
                );

            button.className =
                "answer-btn";

            button.textContent =
                item.choice;

            button.dataset.correct =
                item.correct;

            button.addEventListener(
                "click",
                () => {

                    checkAnswer(
                        item.correct,
                        button
                    );

                }
            );

            answersElement.appendChild(
                button
            );

        }
    );

}


// ====================
// 弱点データ更新
// ====================

function updateWeakness(correct) {

    if (!weaknessMode) {
        return;
    }

    const q =
        quiz[currentQuestion];

    if (!q) {
        return;
    }

    const weaknesses =
        JSON.parse(
            localStorage.getItem(
                "studyLinkWeaknesses"
            ) || "{}"
        );


    if (!weaknesses["数学"]) {

        weaknesses["数学"] = {};

    }


    if (
        !weaknesses["数学"]["空間図形"]
    ) {

        weaknesses["数学"]["空間図形"] = {

            wrong: 0,

            correct: 0,

            level: 0,

            questions: {}

        };

    }


    const data =
        weaknesses["数学"]["空間図形"];


    if (!data.questions) {

        data.questions = {};

    }


    if (!data.questions[q.id]) {

        data.questions[q.id] = {

            wrong: 0,

            correct: 0,

            level: 0,

            question:
                q.question,

            choices:
                q.choices,

            answer:
                q.answer

        };

    }


    const questionData =
        data.questions[q.id];


    if (correct) {

        data.correct++;

        questionData.correct++;

        questionData.level =
            Math.max(
                0,
                questionData.level - 1
            );

    }

    else {

        data.wrong++;

        questionData.wrong++;

        questionData.level =
            Math.min(
                5,
                questionData.level + 1
            );

    }


    const total =
        data.correct +
        data.wrong;


    if (total > 0) {

        const accuracy =
            data.correct /
            total;


        if (
            accuracy >= 0.9
        ) {

            data.level = 0;

        }

        else if (
            accuracy >= 0.75
        ) {

            data.level = 1;

        }

        else if (
            accuracy >= 0.6
        ) {

            data.level = 2;

        }

        else if (
            accuracy >= 0.4
        ) {

            data.level = 3;

        }

        else {

            data.level = 4;

        }

    }


    localStorage.setItem(
        "studyLinkWeaknesses",
        JSON.stringify(
            weaknesses
        )
    );

}


// ====================
// 問題結果保存
// ====================

function saveQuestionResult(
    q,
    correct
) {

    const userId =
        localStorage.getItem(
            "userId"
        );

    if (!userId) {
        return;
    }

    fetch(
        GAS_URL,
        {

            method:
                "POST",

            body:
                JSON.stringify({

                    type:
                        "saveQuestionResult",

                    userId:
                        userId,

                    subject:
                        "数学",

                    unit:
                        "空間図形",

                    question:
                        q.question,

                    correct:
                        correct,

                    source:
                        weaknessMode
                            ? "weakness"
                            : "normal"

                })

        }
    )
        .catch(
            error => {

                console.error(
                    "問題結果の保存に失敗しました。",
                    error
                );

            }
        );

}


// ====================
// 答え合わせ
// ====================

function checkAnswer(
    correct,
    clickedButton
) {

    const buttons =
        document.querySelectorAll(
            ".answer-btn"
        );


    buttons.forEach(
        button => {

            button.disabled =
                true;

            if (
                button.dataset.correct ===
                "true"
            ) {

                button.style.background =
                    "#4CAF50";

                button.style.color =
                    "white";

            }

        }
    );


    updateWeakness(
        correct
    );


    saveQuestionResult(
        quiz[currentQuestion],
        correct
    );


    if (correct) {

        score++;

        earnedXP += 5;

        resultElement.textContent =
            "⭕ 正解！ +5 XP";

        resultElement.style.color =
            "#16a34a";

    }

    else {

        clickedButton.style.background =
            "#f44336";

        clickedButton.style.color =
            "white";

        resultElement.textContent =
            "❌ 不正解！";

        resultElement.style.color =
            "#dc2626";

    }


    setTimeout(
        () => {

            currentQuestion++;

            if (
                currentQuestion >=
                quiz.length
            ) {

                finishQuiz();

            }

            else {

                showQuestion();

            }

        },
        800
    );

}


// ====================
// 終了
// ====================

async function finishQuiz() {

    let studyMinutes = 0;


    if (studyStartTime) {

        const elapsed =
            Date.now() -
            studyStartTime;

        studyMinutes =
            Math.max(
                1,
                Math.round(
                    elapsed / 60000
                )
            );

    }


    quizArea.style.display =
        "none";

    finishArea.style.display =
        "block";


    scoreElement.textContent =
        `${score} / ${quiz.length} 問正解！`;

    xpResultElement.textContent =
        `⭐ 今回獲得XP：${earnedXP} XP`;


    // ====================
    // 弱点モード終了
    // ====================

    if (weaknessMode) {

        const buttons =
            finishArea.querySelectorAll(
                "button"
            );


        buttons.forEach(
            button => {

                if (
                    button.textContent.includes(
                        "数学へ戻る"
                    )
                ) {

                    button.style.display =
                        "none";

                }

            }
        );


        const backButton =
            document.createElement(
                "button"
            );

        backButton.textContent =
            "弱点トレーニングホームへ";

        backButton.style.background =
            "#2563eb";

        backButton.style.color =
            "white";

        backButton.style.border =
            "none";

        backButton.style.padding =
            "12px 20px";

        backButton.style.borderRadius =
            "10px";

        backButton.style.cursor =
            "pointer";

        backButton.style.marginTop =
            "15px";


        backButton.addEventListener(
            "click",
            () => {

                location.href =
                    "weakness.html";

            }
        );


        finishArea.appendChild(
            backButton
        );

    }


    // ====================
    // ユーザーID
    // ====================

    const userId =
        localStorage.getItem(
            "userId"
        );

    if (!userId) {

        return;

    }


    // ====================
    // 学習時間保存
    // ====================

    if (
        studyMinutes > 0
    ) {

        try {

            await fetch(
                GAS_URL,
                {

                    method:
                        "POST",

                    body:
                        JSON.stringify({

                            type:
                                "saveStudyTime",

                            userId:
                                userId,

                            subject:
                                "数学",

                            unit:
                                "空間図形",

                            minutes:
                                studyMinutes

                        })

                }
            );

        }

        catch (error) {

            console.error(
                "学習時間の保存に失敗しました。",
                error
            );

        }

    }


    // ====================
    // XP保存
    // ====================

    if (
        earnedXP > 0
    ) {

        try {

            const response =
                await fetch(
                    GAS_URL,
                    {

                        method:
                            "POST",

                        body:
                            JSON.stringify({

                                type:
                                    "updateXP",

                                userId:
                                    userId,

                                xp:
                                    earnedXP

                            })

                    }
                );


            const result =
                await response.json();


            if (
                result.result !==
                "success"
            ) {

                xpResultElement.textContent =
                    "⚠️ XPの保存に失敗しました。";

            }

        }

        catch (error) {

            console.error(
                error
            );

            xpResultElement.textContent =
                "⚠️ XPの保存に失敗しました。";

        }

    }

}


// ====================
// 弱点トレーニング自動開始
// ====================

const urlParams =
    new URLSearchParams(
        location.search
    );


const isWeaknessMode =
    urlParams.get("mode") ===
    "weakness";


if (isWeaknessMode) {

    const count =
        Number(
            urlParams.get("count")
        ) || 10;

    startQuiz(
        count
    );

}