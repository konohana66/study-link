// ====================
// Study Link
// 平面図形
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
            weaknesses?.["数学"]?.["平面図形"];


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
                    "平面図形",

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


        // ① 対頂角
        if (type === 1) {

            const angle = randomInt(20, 160);

            question =
                `2本の直線が交わっています。ある角が${angle}°のとき、その対頂角は何°？`;

            answer = angle;

        }


        // ② 直線上の角
        else if (type === 2) {

            const angle = randomInt(20, 160);

            question =
                `一直線上にある2つの角のうち、1つが${angle}°です。もう1つの角は何°？`;

            answer = 180 - angle;

        }


        // ③ 三角形の内角
        else if (type === 3) {

            const a = randomInt(20, 100);
            const b = randomInt(20, 100);
            const c = 180 - a - b;

            if (c <= 0) continue;

            question =
                `三角形の2つの角が${a}°と${b}°です。残りの角は何°？`;

            answer = c;

        }


        // ④ 四角形の内角
        else if (type === 4) {

            const a = randomInt(60, 120);
            const b = randomInt(60, 120);
            const c = randomInt(60, 120);
            const d = 360 - a - b - c;

            if (d <= 0 || d >= 180) continue;

            question =
                `四角形の3つの角が${a}°、${b}°、${c}°です。残りの角は何°？`;

            answer = d;

        }


        // ⑤ 正三角形
        else if (type === 5) {

            question =
                "正三角形の1つの内角は何°？";

            answer = 60;

        }


        // ⑥ 二等辺三角形
        else if (type === 6) {

            const baseAngle = randomInt(20, 80);
            const topAngle = 180 - baseAngle * 2;

            if (topAngle <= 0) continue;

            question =
                `二等辺三角形の底角が${baseAngle}°です。頂角は何°？`;

            answer = topAngle;

        }


        // ⑦ 三角形の外角
        else if (type === 7) {

            const a = randomInt(20, 80);
            const b = randomInt(20, 80);

            question =
                `三角形の2つの内角が${a}°と${b}°です。これらと隣り合わない外角は何°？`;

            answer = a + b;

        }


        // ⑧ 五角形の内角の和
        else if (type === 8) {

            question =
                "五角形の内角の和は何°？";

            answer = 540;

        }


        // ⑨ 六角形の内角の和
        else if (type === 9) {

            question =
                "六角形の内角の和は何°？";

            answer = 720;

        }


        // ⑩ 正方形の内角
        else if (type === 10) {

            question =
                "正方形の1つの内角は何°？";

            answer = 90;

        }


        // ⑪ 長方形の内角
        else if (type === 11) {

            question =
                "長方形の1つの内角は何°？";

            answer = 90;

        }


        // ⑫ 正五角形の1つの内角
        else if (type === 12) {

            question =
                "正五角形の1つの内角は何°？";

            answer = 108;

        }


        // ⑬ 正六角形の1つの内角
        else if (type === 13) {

            question =
                "正六角形の1つの内角は何°？";

            answer = 120;

        }


        // ⑭ 正五角形の外角
        else if (type === 14) {

            question =
                "正五角形の1つの外角は何°？";

            answer = 72;

        }


        // ⑮ 正六角形の外角
        else if (type === 15) {

            question =
                "正六角形の1つの外角は何°？";

            answer = 60;

        }


        // ⑯ 多角形の内角の和
        else if (type === 16) {

            const n = randomInt(3, 10);

            question =
                `${n}角形の内角の和は何°？`;

            answer =
                (n - 2) * 180;

        }


        // ⑰ 正多角形の外角
        else if (type === 17) {

            const n = randomInt(3, 12);

            question =
                `正${n}角形の1つの外角は何°？`;

            answer =
                360 / n;

            if (!Number.isInteger(answer)) continue;

        }


        // ⑱ 正多角形の内角
        else if (type === 18) {

            const n = randomInt(3, 12);

            const exterior = 360 / n;

            if (!Number.isInteger(exterior)) continue;

            question =
                `正${n}角形の1つの内角は何°？`;

            answer =
                180 - exterior;

        }


        // ⑲ 平行線と角
        else if (type === 19) {

            const angle = randomInt(20, 160);

            question =
                `平行な2直線を1本の直線が横切っています。ある角が${angle}°のとき、錯角は何°？`;

            answer = angle;

        }


        // ⑳ 円の中心角
        else {

            const angle = randomInt(20, 160);

            question =
                `円周角が${angle}°のとき、それに対する中心角は何°？`;

            answer = angle * 2;

            if (answer >= 360) continue;

        }


        // ====================
        // 4択
        // ====================

        const choices = [
            String(answer)
        ];

        while (choices.length < 4) {

            let wrong =
                answer +
                randomInt(-30, 30);

            if (
                wrong <= 0 ||
                wrong === answer
            ) {
                continue;
            }

            if (
                Number.isInteger(wrong) &&
                !choices.includes(String(wrong))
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
            () => Math.random() - 0.5
        );


        // ====================
        // 問題追加
        // ====================

        quiz.push({

            id:
                `math-plane-${quiz.length + 1}-${Date.now()}-${Math.random()}`,

            subject:
                "数学",

            unit:
                "平面図形",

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
                item.choice + "°";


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
        !weaknesses["数学"]["平面図形"]
    ) {

        weaknesses["数学"]["平面図形"] = {

            wrong: 0,

            correct: 0,

            level: 0,

            questions: {}

        };

    }


    const data =
        weaknesses["数学"]["平面図形"];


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
                        "平面図形",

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
                                "平面図形",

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