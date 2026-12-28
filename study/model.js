import {subjects, topics} from './curriculum.js?v=studio2';
import {plan} from './guide.js?v=studio2';

export const subjectIndex = new Map(subjects.map(subject => [subject.id, subject]));
export const topicIndex = new Map(topics.map(topic => [topic.id, topic]));
export const bank = topics.flatMap(topic => topic.questions.map(question => ({...question, topic: topic.id, subject: topic.subject})));
export const questionIndex = new Map(bank.map(question => [question.id, question]));
export const minutesTotal = plan.reduce((sum, day) => sum + day[0], 0);
export const storageKey = 'masir-tamin-1405-study';
const previousKey = 'masir-tamin-1405-v1';
const aliases = {'faragir-v1-13':'english-2'};
const priorAnswerChange = new Set(['archive-6','hit-0']);
const dayMs = 864e5;

export function emptyState() {
  return {version:2, start:'2026-12-27', target:'2027-01-13', studied:{}, checks:{}, recall:{}, notes:{}, progress:{}, recent:null, lastExam:null, exam:null, focus:false, results:[], previous:null};
}

function isRecord(value) {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
}

export function isDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = Date.parse(value + 'T00:00:00Z');
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value;
}

function sanitizeExam(exam) {
  if (!isRecord(exam) || !['mixed','diagnostic'].includes(exam.mode) || !Array.isArray(exam.ids)) return null;
  const ids = [...new Set(exam.ids)].filter(id => questionIndex.has(id));
  if (!ids.length || ids.length !== exam.ids.length) return null;
  const choices = {};
  const answers = {};
  for (const id of ids) {
    const question = questionIndex.get(id);
    const order = exam.choices?.[id];
    choices[id] = Array.isArray(order) && order.length === question.options.length
      && new Set(order).size === order.length && order.every(option => question.options.includes(option))
      ? order : [...question.options];
    if (question.options.includes(exam.answers?.[id])) answers[id] = exam.answers[id];
  }
  return {mode:exam.mode, ids, choices, answers, index:Math.max(0, Math.min(ids.length-1, Number.isInteger(exam.index) ? exam.index : 0))};
}

export function migrate(raw) {
  if (!isRecord(raw)) throw new Error('Invalid progress document');
  const next = emptyState();
  if (raw.version === 2) {
    for (const key of ['start','target']) {
      if (isDate(raw[key])) next[key] = raw[key];
    }
    for (const topic of topics) {
      const id = topic.id;
      if (raw.studied?.[id] === true) next.studied[id] = true;
      if (typeof raw.notes?.[id] === 'string') next.notes[id] = raw.notes[id].slice(0,1200);
      if (Number.isInteger(raw.progress?.[id])) next.progress[id] = Math.max(0,Math.min(topic.questions.length,raw.progress[id]));
    }
    for (const question of bank) {
      const item = raw.recall?.[question.id];
      if (isRecord(item) && Number.isFinite(item.due) && Number.isInteger(item.level) && item.level >= 0 && item.level <= 4) {
        next.recall[question.id] = {level:item.level,due:item.due,mark:['wrong','guess','ok','again'].includes(item.mark) ? item.mark : 'again'};
      }
    }
    for (let day = 0; day < plan.length; day++) {
      if (raw.checks?.[day] === true) next.checks[day] = true;
    }
    next.recent = topicIndex.has(raw.recent) ? raw.recent : null;
    next.exam = sanitizeExam(raw.exam);
    next.lastExam = sanitizeExam(raw.lastExam);
    next.focus = raw.focus === true;
    next.results = Array.isArray(raw.results) ? raw.results.filter(isRecord).slice(0,12) : [];
    next.previous = isRecord(raw.previous) ? raw.previous : null;
    return next;
  }
  if (!isRecord(raw.done) || !isRecord(raw.history) || !isRecord(raw.read) || !Array.isArray(raw.results)) {
    throw new Error('Unknown progress format');
  }
  if (isDate(raw.exam)) next.target = raw.exam;
  next.previous = raw;
  for (const [id, item] of Object.entries(raw.history)) {
    // Different concepts and rewritten answers are kept in the original backup only.
    const mapped = questionIndex.has(id) ? id : aliases[id];
    if (!mapped || priorAnswerChange.has(id)) continue;
    if (item?.last === 'wrong' && !next.recall[mapped]) next.recall[mapped] = {level:0,due:0,mark:'wrong'};
    if (item?.last === 'right' && !next.recall[mapped]) {
      next.recall[mapped] = {level:1,due:Math.min(Number(item.at) || 0,Date.now()) + dayMs,mark:'ok'};
    }
  }
  for (const [id, mastered] of Object.entries(raw.mastered || {})) {
    if (mastered === true && questionIndex.has(id) && !next.recall[id]) next.recall[id] = {level:1,due:0,mark:'ok'};
  }
  return next;
}

export function loadState(storage) {
  for (const key of [storageKey, previousKey]) {
    const payload = storage.getItem(key);
    if (!payload) continue;
    try {
      return migrate(JSON.parse(payload));
    } catch (error) {
      console.warn('Could not restore study progress', error);
    }
  }
  return emptyState();
}

export function dateInTehran(now = new Date()) {
  const values = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Tehran',year:'numeric',month:'2-digit',day:'2-digit'})
    .formatToParts(now).map(part => [part.type,part.value]));
  return [values.year,values.month,values.day].join('-');
}

export function offsetDays(a,b) {
  return Math.round((Date.parse(a+'T00:00:00Z')-Date.parse(b+'T00:00:00Z'))/dayMs);
}

export function planDay(state, now = new Date()) {
  return Math.max(0, Math.min(plan.length-1, offsetDays(dateInTehran(now), state.start)));
}

export function shuffle(items) {
  const result = [...items];
  for (let i=result.length-1; i>0; i--) {
    const j = Math.floor(Math.random() * (i+1));
    [result[i],result[j]] = [result[j],result[i]];
  }
  return result;
}

export function drillChoices(question) {
  // Stable on resume, without always showing the key in the first position.
  let number = [...question.id].reduce((hash,c)=>Math.imul(hash^c.charCodeAt(0),16777619)>>>0,2166136261);
  const items = [...question.options];
  for (let i=items.length-1;i>0;i--) {
    const j = number % (i+1);
    [items[i],items[j]] = [items[j],items[i]];
    number = number >>> 3;
  }
  return items;
}

export function logRecall(state,id,mark,now = Date.now()) {
  const previous = state.recall[id];
  const level = mark === 'ok' ? Math.min((previous?.level || 0)+1,4) : 0;
  const interval = mark === 'ok' ? [0,1,3,7,14][level] * dayMs : 5 * 60e3;
  state.recall[id] = {level,mark,due:now + interval};
}

export function reviewQueue(state, mode, now=Date.now()) {
  return bank.filter(q => {
    const item = state.recall[q.id];
    if (!item) return false;
    return mode === 'weak' ? ['wrong','guess','again'].includes(item.mark) : item.due <= now;
  }).sort((a,b) => state.recall[a.id].due - state.recall[b.id].due);
}

export function quizQuota(size) {
  const specialtyCount = Math.round(size*0.7);
  const groups = [['specialty',specialtyCount,70],['general',size-specialtyCount,30]];
  return groups.flatMap(([group,count,weight])=>{
    const rows = subjects.filter(subject=>subject.group===group).map(subject=>{
      const quota = subject.weight * count / weight;
      return {subject:subject.id,count:Math.floor(quota),remainder:quota%1};
    });
    const missing = count - rows.reduce((sum,row)=>sum+row.count,0);
    shuffle(rows).sort((a,b)=>b.remainder-a.remainder).slice(0,missing).forEach(row=>row.count++);
    return rows;
  });
}

export function makeExam(mode) {
  const quota = mode === 'diagnostic' ? subjects.map(s=>({subject:s.id,count:2})) : quizQuota(50);
  const picked = quota.flatMap(({subject,count})=>{
    const candidates = shuffle(topics.filter(t=>t.subject === subject).map(t=>shuffle(t.questions)));
    const distinct = [];
    // Sample one prompt per topic before taking a second item from any topic.
    while (distinct.length < count && candidates.some(row=>row.length)) {
      for (const row of candidates) {
        if (row.length && distinct.length < count) distinct.push(row.pop().id);
      }
    }
    return distinct;
  });
  return {mode,ids:shuffle(picked),answers:{},choices:Object.fromEntries(picked.map(id=>[id,shuffle(questionIndex.get(id).options)])),index:0};
}

export function score(exam, ids = exam.ids) {
  const wrong = ids.filter(id=>exam.answers[id] && exam.answers[id] !== questionIndex.get(id).answer).length;
  const correct = ids.filter(id=>exam.answers[id] === questionIndex.get(id).answer).length;
  const blank = ids.length - wrong - correct;
  return {correct,wrong,blank,total:ids.length,grade:ids.length ? 100*(correct-wrong/3)/ids.length : 0};
}
