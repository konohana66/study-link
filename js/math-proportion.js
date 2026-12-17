// ====================
// Study Link
// 比例・反比例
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
            weaknesses?.["数学"]?.["比例・反比例"];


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

                id:
                    id,

                subject:
                    "数学",

                unit:
                    "比例・反比例",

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

    const used =
        new Set();


    while (
        quiz.length < count
    ) {

        const type =
            randomInt(
                1,
                10
            );


        let question;
        let answer;


        // ====================
        // ① 比例の式
        // ====================

        if (type === 1) {

            const k =
                randomInt(
                    -9,
                    9
                );


            if (k === 0) {
                continue;
            }


            const kText =
                k === 1
                    ? ""
                    : k === -1
                        ? "-"
                        : String(k);


            question =
                `yはxに比例し、比例定数が${k}です。yをxの式で表すと？`;

            answer =
                `y=${kText}x`;

        }


        // ====================
        // ② 比例定数
        // ====================

        else if (type === 2) {

            const x =
                randomInt(
                    1,
                    9
                );

            const k =
                randomInt(
                    1,
                    9
                );

            const y =
                x * k;


            question =
                `yはxに比例し、x=${x}のときy=${y}です。比例定数はいくつ？`;

            answer =
                k;

        }


        // ====================
        // ③ 比例の値
        // ====================

        else if (type === 3) {

            const k =
                randomInt(
                    1,
                    9
                );

            const x =
                randomInt(
                    1,
                    10
                );

            const y =
                k * x;


            question =
                `y=${k}xのとき、x=${x}ならyはいくつ？`;

            answer =
                y;

        }


        // ====================
        // ④ 比例からx
        // ====================

        else if (type === 4) {

            const k =
                randomInt(
                    1,
                    9
                );

            const x =
                randomInt(
                    1,
                    10
                );

            const y =
                k * x;


            question =
                `y=${k}xのとき、y=${y}ならxはいくつ？`;

            answer =
                x;

        }


        // ====================
        // ⑤ 比例のグラフ
        // ====================

        else if (type === 5) {

            question =
                "比例のグラフはどのような形ですか？";

            answer =
                "原点を通る直線";

        }


        // ====================
        // ⑥ 比例のグラフの特徴
        // ====================

        else if (type === 6) {

            question =
                "比例のグラフは必ずどの点を通りますか？";

            answer =
                "(0,0)";

        }


        // ====================
        // ⑦ 反比例の式
        // ====================

        else if (type === 7) {

            const k =
                randomInt(
                    1,
                    9
                );


            question =
                `yはxに反比例し、比例定数が${k}です。yをxの式で表すと？`;

            answer =
                `y=${k}/x`;

        }


        // ====================
        // ⑧ 反比例の比例定数
        // ====================

        else if (type === 8) {

            const x =
                randomInt(
                    1,
                    9
                );

            const k =
                randomInt(
                    1,
                    9
                );

            const y =
                k * x;


            question =
                `x=${x}、y=${y}のとき、xとyの積はいくつ？`;

            answer =
                x * y;

        }


        // ====================
        // ⑨ 反比例の値
        // ====================

        else if (type === 9) {

            const x =
                randomInt(
                    2,
                    10
                );

            const y =
                randomInt(
                    2,
                    9
                );

            const k =
                x * y;


            question =
                `y=${k}/xのとき、x=${x}ならyはいくつ？`;

            answer =
                y;

        }


        // ====================
        // ⑩ 反比例のグラフ
        // ====================

        else {

            question =
                "反比例のグラフはどのような形ですか？";

            answer =
                "双曲線";

        }


        // ====================
        // 重複防止
        // ====================

        const key =
            `${question}|${answer}`;


        if (
            used.has(key)
        ) {

            continue;

        }


        used.add(key);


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


            if (
                typeof answer ===
                "number"
            ) {

                wrong =
                    answer +
                    randomInt(
                        -10,
                        10
                    );


                if (
                    wrong <= 0 ||
                    wrong === answer
                ) {

                    continue;

                }

            }

            else {

                const alternatives = [

                    "y=2x",
                    "y=3x",
                    "y=-2x",
                    "y=4/x",
                    "y=5/x",
                    "原点を通る直線",
                    "双曲線",
                    "(0,0)"

                ];


                wrong =
                    alternatives[
                        randomInt(
                            0,
                            alternatives.length - 1
                        )
                    ];


                if (
                    choices.includes(
                        String(wrong)
                    )
                ) {

                    continue;

                }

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
                `math-proportion-${quiz.length + 1}`,

            subject:
                "数学",

            unit:
                "比例・反比例",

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
                        index === q.answer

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
// 弱点データ保存
// ====================

function updateWeakness(correct) {

    const q =
        quiz[currentQuestion];


    if (
        !q ||
        !q.subject ||
        !q.unit
    ) {

        return;

    }


    let weaknesses =
        JSON.parse(
            localStorage.getItem(
                "studyLinkWeaknesses"
            ) || "{}"
        );


    if (
        !weaknesses["数学"]
    ) {

        weaknesses["数学"] = {};

    }


    if (
        !weaknesses["数学"]["比例・反比例"]
    ) {

        weaknesses["数学"]["比例・反比例"] = {

            wrong:
                0,

            correct:
                0,

            level:
                0,

            questions:
                {}

        };

    }


    const data =
        weaknesses["数学"]["比例・反比例"];


    if (
        !data.questions
    ) {

        data.questions = {};

    }


    if (
        !data.questions[q.id]
    ) {

        data.questions[q.id] = {

            wrong:
                0,

            correct:
                0,

            level:
                0,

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


    if (
        total > 0
    ) {

        const accuracy =
            data.correct /
            total;


        if (
            accuracy >= 0.9
        ) {

            data.level =
                0;

        }

        else if (
            accuracy >= 0.75
        ) {

            data.level =
                1;

        }

        else if (
            accuracy >= 0.6
        ) {

            data.level =
                2;

        }

        else if (
            accuracy >= 0.4
        ) {

            data.level =
                3;

        }

        else {

            data.level =
                4;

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
                        "比例・反比例",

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


    // ====================
    // 学習時間
    // ====================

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
                                "比例・反比例",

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
// 弱点モード自動開始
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