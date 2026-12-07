const entries = [
  { title: '一個讓我停下來的念頭', prompts: ['哪個觀點最觸動你？', '它如何改變你的理解？'], placeholder: '從一個真實的觸動開始。哪段課堂討論、延伸閱讀或 Moodle 資源讓你停下來多想了一會？寫下它帶來的疑問或新的觀看角度，再連結到你自己的經驗。' },
  { title: '讓閱讀彼此對話', prompts: ['哪些材料互相呼應？', '你看見了���麼張力？'], placeholder: '把兩個想法放在一起看看。課程閱讀與相關資源在哪裡互相呼應，又在哪裡提出不同觀點？不必逐篇摘要，試著說明這些對話如何推進了你的思考。' },
  { title: '想法如何走進我的專題', prompts: ['你如何運用課程概念？', '過程中有何取捨？'], placeholder: '回到你的學期專題：哪些課程啟發或閱讀材料影響了你的選擇？你如何把想法轉化為研究問題、方法或創作決定？也可以寫下過程中的猶豫與取捨。' },
  { title: '改變中的觀點', prompts: ['你曾經怎麼想？', '現在有何不同？'], placeholder: '選一個你現在看得不太一樣的議題。是什麼經驗、閱讀或討論讓你的立場開始移動？寫下改變的過程，以及仍未解開、值得繼續追問的部分。' },
  { title: '帶著新的自己往前走', prompts: ['你學會了什麼？', '這如何影響你的成長？'], placeholder: '回望整個學習歷程：你對自己、自己的學習方式或未來實踐有了什麼新的認識？挑選一兩個具體時刻，寫下它們如何累積成改變，以及你想帶走什麼。' }
];

const list = document.getElementById('entry-list');
const storageKey = 'fieldnotes-reflection-journal-v1';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch { saved = {}; }

function countWords(text) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const latinWords = (trimmed.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length;
  const cjkChars = (trimmed.match(/[\u3400-\u9fff\uf900-\ufaff]/g) || []).length;
  const otherWords = trimmed.replace(/[\u3400-\u9fff\uf900-\ufaff]/g, ' ').trim().split(/\s+/).filter(Boolean).length;
  return cjkChars + Math.max(latinWords, otherWords - latinWords);
}

function updateProgress() {
  const started = entries.filter((_, i) => (saved[i] || '').trim().length > 0).length;
  document.getElementById('progress-text').textContent = `${started} / 5 篇已開始`;
  document.getElementById('progress-fill').style.width = `${started * 20}%`;
  entries.forEach((_, i) => {
    const state = document.getElementById(`state-${i}`);
    if (!state) return;
    const complete = countWords(saved[i] || '') >= 250;
    state.textContent = complete ? '已達約 250 字' : ((saved[i] || '').trim() ? '持續書寫中' : '尚未開始');
    state.classList.toggle('done', complete);
  });
}

entries.forEach((entry, i) => {
  const card = document.createElement('article');
  card.className = 'entry-card';
  card.innerHTML = `<div class="entry-number">0${i + 1}</div><div class="entry-main"><div class="entry-title-row"><h3 class="entry-title">${entry.title}</h3><span class="entry-state" id="state-${i}"></span></div><div class="entry-prompts">${entry.prompts.map(p => `<span class="prompt-chip">${p}</span>`).join('')}</div><textarea class="entry-editor" id="entry-${i}" aria-label="第 ${i + 1} 篇反思日誌" placeholder="${entry.placeholder}" spellcheck="true"></textarea><div class="entry-footer"><span class="word-count"><strong id="count-${i}">0</strong> 字 <span>· 建議約 300 字</span></span><a href="#entry-${Math.min(i + 1, 4)}" ${i === 4 ? 'hidden' : ''}>${i === 4 ? '' : '下一篇 ↓'}</a></div></div>`;
  list.appendChild(card);
  const editor = card.querySelector('textarea');
  editor.value = saved[i] || '';
  editor.addEventListener('input', () => {
    saved[i] = editor.value;
    document.getElementById(`count-${i}`).textContent = countWords(editor.value);
    try { localStorage.setItem(storageKey, JSON.stringify(saved)); } catch { /* Storage may be disabled or full. */ }
    updateProgress();
  });
  document.getElementById(`count-${i}`).textContent = countWords(editor.value);
});

updateProgress();
document.getElementById('export-button').addEventListener('click', () => {
  const markdown = entries.map((entry, i) => `## 0${i + 1}｜${entry.title}\n\n${(saved[i] || '').trim() || '（尚未撰寫）'}`).join('\n\n---\n\n');
  const blob = new Blob([`# 學習的回聲｜課程反思日誌\n\n${markdown}\n`], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = '學習的回聲-反思日誌.md';
  link.click();
  URL.revokeObjectURL(url);
});
