const writingArea = document.querySelector("#writing-area");
const wordCount = document.querySelector("#word-count");
const characterCount = document.querySelector("#character-count");
const sentenceCount = document.querySelector("#sentence-count");
const readingTimeValue = document.querySelector("#reading-time-value");
const clearButton = document.querySelector("#clear-button");
const sampleButton = document.querySelector("#sample-button");
const copyButton = document.querySelector("#copy-button");
const actionStatus = document.querySelector("#action-status");

const sampleText =
  "Good writing starts with a clear thought. Give that thought room to grow, " +
  "then choose each word with care. A simple draft is a great place to begin!";

function countWords(text) {
  const trimmedText = text.trim();
  if (!trimmedText) return 0;

  if (typeof Intl.Segmenter === "function") {
    const segmenter = new Intl.Segmenter(undefined, { granularity: "word" });
    return Array.from(segmenter.segment(trimmedText)).filter((part) => part.isWordLike).length;
  }

  return (trimmedText.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) || []).length;
}

function updateCounts() {
  const text = writingArea.value;
  const words = countWords(text);
  const sentences = (text.match(/[.!?]+(?=\s|$)/g) || []).length;

  wordCount.textContent = words.toLocaleString();
  characterCount.textContent = text.length.toLocaleString();
  sentenceCount.textContent = sentences.toLocaleString();
  readingTimeValue.textContent = Math.ceil(words / 200).toLocaleString();
  clearButton.disabled = text.length === 0;
  copyButton.disabled = text.length === 0;
}

writingArea.addEventListener("input", updateCounts);

clearButton.addEventListener("click", () => {
  writingArea.value = "";
  updateCounts();
  actionStatus.textContent = "Text cleared.";
  writingArea.focus();
});

sampleButton.addEventListener("click", () => {
  writingArea.value = sampleText;
  updateCounts();
  actionStatus.textContent = "Example text added.";
  writingArea.focus();
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(writingArea.value);
    actionStatus.textContent = "Text copied to clipboard.";
  } catch {
    actionStatus.textContent = "Could not copy text. Please select and copy it manually.";
  }
});

updateCounts();
