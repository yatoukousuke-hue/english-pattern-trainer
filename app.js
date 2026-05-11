const sentenceBank = [
  {
    text: "I play tennis after school.",
    words: ["I", "play", "tennis", "after school"],
    labels: ["S", "V", "O", "×"],
    pattern: "第3文型 SVO",
    explanation: "I が主語、play が動作、tennis がその対象。after school は時を表す修飾語句なので ×。",
  },
  {
    text: "My brother is a student.",
    words: ["My brother", "is", "a student"],
    labels: ["S", "V", "C"],
    pattern: "第2文型 SVC",
    explanation: "My brother = a student の関係。be動詞の後ろが主語を説明しているので C。",
  },
  {
    text: "She looks happy.",
    words: ["She", "looks", "happy"],
    labels: ["S", "V", "C"],
    pattern: "第2文型 SVC",
    explanation: "She = happy の関係。looks は「見える」で、後ろの語が主語の状態を説明する。",
  },
  {
    text: "They study English every day.",
    words: ["They", "study", "English", "every day"],
    labels: ["S", "V", "O", "×"],
    pattern: "第3文型 SVO",
    explanation: "study の対象が English。every day は時を表す修飾語句なので ×。",
  },
  {
    text: "Ken can swim fast.",
    words: ["Ken", "can swim", "fast"],
    labels: ["S", "V", "×"],
    pattern: "第1文型 SV",
    explanation: "can swim を1つの動詞部分として見る。fast は泳ぎ方を説明する副詞なので ×。",
  },
  {
    text: "The cat sleeps on the chair.",
    words: ["The cat", "sleeps", "on the chair"],
    labels: ["S", "V", "×"],
    pattern: "第1文型 SV",
    explanation: "The cat が主語、sleeps が動詞。on the chair は場所を表す修飾語句なので ×。",
  },
  {
    text: "We like music.",
    words: ["We", "like", "music"],
    labels: ["S", "V", "O"],
    pattern: "第3文型 SVO",
    explanation: "like の対象が music。目的語があるので SVO。",
  },
  {
    text: "This book is interesting.",
    words: ["This book", "is", "interesting"],
    labels: ["S", "V", "C"],
    pattern: "第2文型 SVC",
    explanation: "This book = interesting の関係。主語の性質を説明しているので C。",
  },
  {
    text: "I have two pencils.",
    words: ["I", "have", "two pencils"],
    labels: ["S", "V", "O"],
    pattern: "第3文型 SVO",
    explanation: "have の対象が two pencils。何を持っているかを表すので O。",
  },
  {
    text: "Tom runs in the park.",
    words: ["Tom", "runs", "in the park"],
    labels: ["S", "V", "×"],
    pattern: "第1文型 SV",
    explanation: "Tom が主語、runs が動詞。in the park は場所を表す修飾語句なので ×。",
  },
  {
    text: "My mother makes breakfast.",
    words: ["My mother", "makes", "breakfast"],
    labels: ["S", "V", "O"],
    pattern: "第3文型 SVO",
    explanation: "makes の対象が breakfast。何を作るかを表すので O。",
  },
  {
    text: "The sky is blue.",
    words: ["The sky", "is", "blue"],
    labels: ["S", "V", "C"],
    pattern: "第2文型 SVC",
    explanation: "The sky = blue の関係。主語の状態を説明しているので C。",
  },
  {
    text: "I want a new bag.",
    words: ["I", "want", "a new bag"],
    labels: ["S", "V", "O"],
    pattern: "第3文型 SVO",
    explanation: "want の対象が a new bag。ほしいものを表すので O。",
  },
  {
    text: "Yumi gets up early.",
    words: ["Yumi", "gets up", "early"],
    labels: ["S", "V", "×"],
    pattern: "第1文型 SV",
    explanation: "gets up を1つの動詞部分として見る。early は時を表す修飾語句なので ×。",
  },
  {
    text: "These flowers are beautiful.",
    words: ["These flowers", "are", "beautiful"],
    labels: ["S", "V", "C"],
    pattern: "第2文型 SVC",
    explanation: "These flowers = beautiful の関係。主語の様子を説明しているので C。",
  },
  {
    text: "He watches TV at night.",
    words: ["He", "watches", "TV", "at night"],
    labels: ["S", "V", "O", "×"],
    pattern: "第3文型 SVO",
    explanation: "watches の対象が TV。at night は時を表す修飾語句なので ×。",
  },
  {
    text: "We go to school by bus.",
    words: ["We", "go", "to school", "by bus"],
    labels: ["S", "V", "×", "×"],
    pattern: "第1文型 SV",
    explanation: "We が主語、go が動詞。to school と by bus は行き先・手段の修飾語句なので ×。",
  },
  {
    text: "The classroom is clean.",
    words: ["The classroom", "is", "clean"],
    labels: ["S", "V", "C"],
    pattern: "第2文型 SVC",
    explanation: "The classroom = clean の関係。主語の状態を説明しているので C。",
  },
  {
    text: "I eat lunch at twelve.",
    words: ["I", "eat", "lunch", "at twelve"],
    labels: ["S", "V", "O", "×"],
    pattern: "第3文型 SVO",
    explanation: "eat の対象が lunch。at twelve は時を表す修飾語句なので ×。",
  },
  {
    text: "His idea sounds good.",
    words: ["His idea", "sounds", "good"],
    labels: ["S", "V", "C"],
    pattern: "第2文型 SVC",
    explanation: "His idea = good の関係。sounds は「聞こえる」で、後ろが主語を説明する。",
  },
  {
    text: "Birds fly in the sky.",
    words: ["Birds", "fly", "in the sky"],
    labels: ["S", "V", "×"],
    pattern: "第1文型 SV",
    explanation: "Birds が主語、fly が動詞。in the sky は場所を表す修飾語句なので ×。",
  },
];

const sentenceList = document.querySelector("#sentenceList");
const answerToggle = document.querySelector("#answerToggle");
const worksheet = document.querySelector("#worksheet");
const lessonNumber = document.querySelector("#lessonNumber");
const lessonPreview = document.querySelector("#lessonPreview");

function shuffle(items) {
  const copied = [...items];
  for (let i = copied.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copied[i], copied[j]] = [copied[j], copied[i]];
  }
  return copied;
}

function renderSentences() {
  const selected = shuffle(sentenceBank).slice(0, 7);
  sentenceList.innerHTML = "";

  selected.forEach((sentence) => {
    const item = document.createElement("li");
    item.className = "sentence-item";

    const head = document.createElement("div");
    head.className = "sentence-head";

    const text = document.createElement("p");
    text.className = "sentence-text";
    text.textContent = sentence.text;

    const wordRow = document.createElement("div");
    wordRow.className = "word-row";

    sentence.words.forEach((word, index) => {
      const wordCell = document.createElement("div");
      wordCell.className = "word-cell";

      const wordText = document.createElement("span");
      wordText.className = "word";
      wordText.textContent = word;

      const answerCell = document.createElement("div");
      answerCell.className = "answer-cell";
      answerCell.textContent = sentence.labels[index] || "×";

      wordCell.append(wordText, answerCell);
      wordRow.appendChild(wordCell);
    });

    const patternLine = document.createElement("div");
    patternLine.className = "pattern-line";
    patternLine.innerHTML = `<span>文型:</span><span class="blank"><span class="answer-pattern">${sentence.pattern}</span></span>`;

    const explanation = document.createElement("p");
    explanation.className = "explanation";
    explanation.textContent = `判断: ${sentence.explanation}`;

    head.append(text, patternLine);
    item.append(head, wordRow, explanation);
    sentenceList.appendChild(item);
  });
}

function setupLessonOptions() {
  for (let i = 1; i <= 40; i += 1) {
    const option = document.createElement("option");
    option.value = String(i);
    option.textContent = `第${i}回`;
    lessonNumber.appendChild(option);
  }
}

function updateLessonPreview() {
  lessonPreview.textContent = `第${lessonNumber.value}回`;
}

answerToggle.addEventListener("change", () => {
  worksheet.classList.toggle("show-answers", answerToggle.checked);
});

document.querySelector("#newSetButton").addEventListener("click", renderSentences);
document.querySelector("#printButton").addEventListener("click", () => window.print());

lessonNumber.addEventListener("change", updateLessonPreview);

setupLessonOptions();
renderSentences();
updateLessonPreview();
