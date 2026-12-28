import {mountSourcePractice} from './study/source-practice.js?v=studio4';
import {subjects,topics} from './study/curriculum.js?v=studio3';
import {sources,scopeNotes,plan,maps,release} from './study/guide.js?v=studio3';
import {subjectIndex,topicIndex,bank,questionIndex,minutesTotal,storageKey,emptyState,isDate,migrate,loadState,dateInTehran,offsetDays,planDay,drillChoices,logRecall,reviewQueue,makeExam,score} from './study/model.js?v=studio3';

import {branches,comparisons,visualCases} from './study/visuals.js?v=studio3';

const main = document.querySelector('main');
const nav = document.querySelector('#nav');
const status = document.querySelector('#status');
const settings = document.querySelector('#settings-dialog');
const timerDialog = document.querySelector('#timer-dialog');
const digits = new Intl.NumberFormat('fa-IR',{maximumFractionDigits:1,useGrouping:false});
const dateLong = new Intl.DateTimeFormat('fa-IR-u-ca-persian',{day:'numeric',month:'long',timeZone:'Asia/Tehran'});
const n = number => digits.format(number);
const esc = value => String(value ?? '').replace(/[&<>"']/g,char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const catalog = [['home','امروز'],['plan','برنامه'],['map','نقشه و درس‌ها'],['books','تمرین کتاب'],['review','مرور'],['exam','آزمون']];
const pageNames = Object.fromEntries([...catalog,['lesson','درس'],['coverage','پوشش و منابع'],['result','نتیجه آزمون']]);
let state;
let messageHandle;
try {
  state = loadState(localStorage);
} catch {
  state = emptyState();
  say('ذخیرهٔ مرورگر در دسترس نیست. از تنظیمات می‌توانی پشتیبان بگیری.');
}
let lessonAttempt = null;
let visualIndex = 0;
let reviewShown = false;
let reviewSeen = new Set();
let search = '';
let timerLeft = 25 * 60;
let timerLength = timerLeft;
let timerDeadline = 0;

function say(text) {
  status.textContent = text;
  clearTimeout(messageHandle);
  messageHandle = setTimeout(()=> {status.textContent = '';},4500);
}

function save() {
  try {
    localStorage.setItem(storageKey,JSON.stringify(state));
  } catch {
    say('پیشرفت ذخیره نشد. از تنظیمات پشتیبان بگیر.');
  }
}

function persist(note) {
  const element = note || document.querySelector('[data-note]');
  if (!element || !topicIndex.has(element.dataset.note)) return;
  state.notes[element.dataset.note] = element.value.slice(0,1200);
  save();
}

function route() {
  const [page,id,stage] = location.hash.slice(1).split('/');
  return pageNames[page] ? {page,id,stage} : {page:'home'};
}

function go(hash) {
  if (location.hash === '#'+hash) render(true);
  else location.hash = hash;
}

const btn = (label, action, value='', cls='subtle') =>
  '<button class="button '+cls+'" data-action="'+action+'" data-value="'+esc(value)+'">'+label+'</button>';
const link = (label, target, cls='subtle') => '<a class="button '+cls+'" href="#'+target+'">'+label+'</a>';
const pageHead = (title,description='') => '<header class="pagehead"><h1>'+title+'</h1>'+(description?'<p>'+description+'</p>':'')+'</header>';
const showBar = (value,max,label) => '<progress aria-label="'+label+'" value="'+value+'" max="'+max+'"></progress>';
const lessonLink = (topic,stage='') => 'lesson/'+topic.id+(stage?'/'+stage:'');
const planIds = day => plan[day][3].split(' ');
const practiceStage = topic => Number.isInteger(state.progress[topic.id]) && state.progress[topic.id]<topic.questions.length ? 'practice' : '';
const count = (items,predicate) => items.filter(predicate).length;
const studyDone = id => state.studied[id] === true;
const nextDayTopic = day => planIds(day).map(id=>topicIndex.get(id)).find(t=>t && !studyDone(t.id));
function dateFor(day) {
  return dateLong.format(new Date(Date.parse(state.start+'T08:00:00Z') + day*864e5));
}

function home() {
  const day = planDay(state);
  const recent = topicIndex.get(state.recent);
  const topic = recent && !studyDone(recent.id) ? recent : nextDayTopic(day);
  const due = reviewQueue(state,'due').length;
  const done = count(topics,t=>studyDone(t.id));
  const until = offsetDays(state.target,dateInTehran());
  const examDay = planIds(day).includes('#exam');
  const next = topic ? link(practiceStage(topic) ? 'ادامهٔ تمرین' : 'شروع با سؤال',lessonLink(topic,'practice'),'primary')
    : examDay && !state.lastExam ? link('شروع آزمون جامع','exam','primary')
    : due ? link('شروع مرور','review','primary') : link('باز کردن برنامهٔ امروز','plan/'+day,'primary');
  return `<section class="hero">
    <div><p class="eyebrow">روز ${n(day+1)} از ۱۷ · ${dateFor(day)}${until>0?' · '+n(until)+' روز تا تاریخ هدف':''}</p>
      <h1>${topic?esc(topic.title):examDay&&!state.lastExam?'وقت آزمون جامع':'برنامهٔ امروز'}</h1>
      <p>${topic?esc(topic.goal)+' · حدود '+n(topic.minutes)+' دقیقه':esc(plan[day][1])}</p>
      <div class="actions">${next}${topic ? link('درس‌نامه',lessonLink(topic),'quiet') : ''}${link('برنامهٔ امروز','plan/'+day,'quiet')}</div>
    </div>
    <div class="hero-meter">
      <strong>${n(done)}<small> / ${n(topics.length)}</small></strong>
      <span>مبحث تکمیل شده</span>${showBar(done,topics.length,'پیشرفت مباحث')}
    </div>
  </section>
  <div class="home-grid">
    <section class="panel"><div class="section-head"><h2>جلسه‌های امروز</h2><span>${n(plan[day][0])} دقیقهٔ برنامه</span></div>
      ${dayTopics(day)}
    </section>
    <div class="home-side">
      <section class="panel"><h2>سؤال‌های کتاب</h2><p>تمرین از دو PDF عمومی، با نمایش پاسخ پس از حل و مرور غلط‌ها.</p>${link('تمرین از کتاب','books','primary')}</section>
      <section class="panel"><h2>مرورهای آماده</h2>
      <p>${due?n(due)+' کارت آمادهٔ بازیابی از حافظه است.':'هنوز کارتی به موعد مرور نرسیده است.'}</p>
      ${link('صف مرور','review','subtle')}</section>
      <section class="panel map-teaser"><h2>یک تصویر از کل مسیر</h2><p>از پذیرش تا پرونده و نتیجه. پیوند هر مرحله به درس خودش باز می‌شود.</p>${link('باز کردن نقشهٔ مفهومی','map','subtle')}</section>
    </div>
  </div>`;
}

function dayTopics(day) {
  return '<ul class="topic-list">'+planIds(day).map(id=>{
    const t = topicIndex.get(id);
    if (!t) return '<li><a href="#'+id.slice(1)+'"><span>'+ (id === '#exam'?'آزمون جامع':'مرور و تحلیل پاسخ‌ها') +'</span><span class="arrow" aria-hidden="true">←</span></a></li>';
    return '<li><a href="#'+lessonLink(t,studyDone(t.id) ? '' : 'practice')+'"><span class="state-dot '+(studyDone(id)?'completed':'')+'" aria-hidden="true">'+(studyDone(id)?'✓':'')+'</span><span>'+esc(t.title)+'</span><small>'+(studyDone(id)?'انجام شد':n(t.minutes)+' دقیقه')+'</small><span class="arrow" aria-hidden="true">←</span></a></li>';
  }).join('')+'</ul>';
}

function planView(id) {
  const requested = Number(id);
  const active = Number.isInteger(requested) && requested >= 0 && requested < plan.length ? requested : planDay(state);
  const [budget,title,mission] = plan[active];
  const direct = planIds(active).map(id=>topicIndex.get(id)).filter(Boolean);
  const readMinutes = direct.reduce((sum,t)=>sum+t.minutes,0);
  const readDone = count(direct,t=>studyDone(t.id));
  const dayCount = plan.filter((_,i)=>state.checks[i]).length;
  return pageHead('برنامهٔ ۱۷ روزه',n(minutesTotal/60)+' ساعت شامل درس، تمرین، مطالعهٔ مرجع و مرور')+
    `<div class="day-picker" aria-label="انتخاب روز">${plan.map((_,i)=>'<a aria-label="روز '+n(i+1)+(state.checks[i]?' تکمیل شده':'')+'"'+(active===i?' aria-current="true"':'')+' class="day '+(active===i?'chosen':'')+'" href="#plan/'+i+'">'+n(i+1)+(state.checks[i]?' ✓':'')+'</a>').join('')}</div>
    <section class="panel agenda">
      <div class="section-head"><div><p class="eyebrow">${dateFor(active)} · روز ${n(active+1)}</p><h2>${esc(title)}</h2></div><span class="pill">${n(readDone)} از ${n(direct.length)} مبحث</span></div>
      ${dayTopics(active)}
      <div class="exercise"><h3>تمرین، مرجع و مرور · ${n(budget-readMinutes)} دقیقه</h3><p>${esc(mission)}</p>
      <ol class="brief"><li>قبل از باز کردن متن، آنچه یادت هست روی کاغذ بنویس.</li><li>مثال را بازسازی کن و یک نمونهٔ تازه حل کن.</li><li>چند دقیقه برای مرور اشتباه‌ها و یک وقفه بعد از هر بازهٔ تمرکز بگذار.</li></ol></div>
      <label class="checkbox"><input type="checkbox" data-day="${active}" ${state.checks[active]?'checked':''}> برنامهٔ این روز را انجام دادم</label>
      <p class="muted">${n(dayCount)} از ۱۷ روز تکمیل شده</p>
    </section>`;
}

const related = (topic, max=3) => {
  const seen = new Set([topic.id]);
  const neighbors = [];
  for (const map of maps) {
    const index = map.nodes.findIndex(([id])=>id===topic.id);
    if (index===-1) continue;
    for (const node of [map.nodes[index-1],map.nodes[index+1]]) {
      if (!node || seen.has(node[0])) continue;
      seen.add(node[0]);
      neighbors.push(topicIndex.get(node[0]));
    }
  }
  return neighbors.slice(0,max);
};

function sourceCitation(t) {
  const [title,type,url] = sources[t.source];
  return `<div class="citation"><strong>${url?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a>':esc(title)}</strong>
    <span>${esc(t.locator)}</span><small>${esc(type)}</small>
    ${t.source==='law'?'<a href="'+esc(sources.lawUpdates[2])+'" target="_blank" rel="noopener noreferrer">متن تلفیقی با اصلاحات</a>':''}
    ${t.id==='law-disputes'?'<a href="https://lawlex.ir/laws/bime-kikari" target="_blank" rel="noopener noreferrer">متن مستقل قانون بیمهٔ بیکاری</a>':''}
    ${t.id==='hit-exchange'?'<a href="https://www.dicomstandard.org/about" target="_blank" rel="noopener noreferrer">مرجع DICOM</a>':''}
    ${t.id==='hit-security'?'<a href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener noreferrer">NIST CSF</a>':''}</div>`;
}

function lesson(t, stage) {
  if (!t) return pageHead('این مبحث در مسیر نیست')+link('همهٔ درس‌ها','map');
  const subject = subjectIndex.get(t.subject);
  const sibling = topics.filter(row=>row.subject===subject.id);
  const index = sibling.indexOf(t);
  const nextTopic = sibling[index+1] || nextDayTopic(planDay(state));
  const next = nextTopic && nextTopic !== t ? link('مبحث بعد: '+esc(nextTopic.title),lessonLink(nextTopic),'subtle') : link('بازگشت به برنامه','home');
  const isDrill = stage === 'practice';
  const position = state.progress[t.id] || 0;
  commonLessonTitle(t);
  return `<div class="lesson-frame">
    <div class="lesson-top"><a href="#map/subject/${subject.id}">${esc(subject.name)}</a><span>${n(index+1)} از ${n(sibling.length)}</span>
      ${btn(state.focus?'نمای کامل':'حالت تمرکز','focus','','quiet compact')}</div>
    <div class="lesson-header">${pageHead(esc(t.title),esc(t.goal))}
    <div class="tagline"><span>${n(t.minutes)} دقیقه</span><span>سهم درس ${n(subject.weight)}٪</span>${studyDone(t.id)?'<span class="positive">تکمیل شده</span>':''}</div></div>
    <div class="lesson-tabs" aria-label="مراحل مبحث">
      <a ${!isDrill?'aria-current="step"':''} href="#${lessonLink(t)}">فهم مبحث</a>
      <a ${isDrill?'aria-current="step"':''} href="#${lessonLink(t,'practice')}">تمرین ${n(Math.min(position,t.questions.length))}/${n(t.questions.length)}</a>
    </div>
    ${isDrill ? drill(t,next) : `<article class="panel lesson-body">
      <h2>قاعده</h2><p>${esc(t.text)}</p>
      <section class="example" id="example"><h2>مثال حل‌شده</h2><p>${esc(t.example)}</p>${lessonVisual(t)}</section>
      <section class="trap"><h2>دام رایج</h2><p>${esc(t.trap)}</p></section>
      <div class="actions">${link(practiceStage(t) ? 'ادامهٔ تمرین این مبحث' : 'تمرین این مبحث',lessonLink(t,'practice'),'primary')}</div>
      <details class="fold"><summary>مرجع این مبحث</summary>${sourceCitation(t)}</details>
      <details class="fold"><summary>یادداشت خودم</summary><label for="note">کدام قسمت را باید دوباره مرور کنم؟</label><textarea id="note" data-note="${t.id}" maxlength="1200" rows="3">${esc(state.notes[t.id])}</textarea></details>
    </article>
    ${!state.focus&&related(t).length?'<aside class="panel related"><h2>مبحث‌های مرتبط</h2><div class="actions">'+related(t).map(item=>link(esc(item.title),lessonLink(item),'subtle')).join('')+'</div></aside>':''}`}
  </div>`;
}

function lessonVisual(t) {
  const visual = comparisons[t.id];
  const interactive = visualCases[t.id];
  if (visual) return `<div class="visual"><h3>${esc(visual.title)}</h3><div class="table-wrap">
    <table><thead><tr>${visual.columns.map(col=>'<th scope="col">'+esc(col)+'</th>').join('')}</tr></thead>
    <tbody>${visual.rows.map(row=>'<tr><th scope="row">'+esc(row[0])+'</th>'+row.slice(1).map(cell=>'<td>'+esc(cell)+'</td>').join('')+'</tr>').join('')}</tbody></table>
  </div></div>`;
  if (!interactive) return '';
  return `<div class="visual" id="interactive-visual"><h3>${esc(interactive.title)}</h3><p>${esc(interactive.label)}</p>
    <div class="actions">${interactive.choices.map((choice,i)=>'<button class="button compact '+(i===visualIndex?'primary':'subtle')+'" data-action="visual" data-value="'+i+'" aria-pressed="'+(i===visualIndex)+'">'+esc(choice)+'</button>').join('')}</div>
    <div role="status">${visualResult(interactive,t.id)}</div></div>`;
}

function visualResult(visual,id) {
  if (id==='logic-spatial') {
    const arrows=['↑','→','↑'];
    return `<div class="spatial-demo spatial-${visualIndex}" aria-hidden="true"><b>${arrows[visualIndex]}</b><span>●</span></div><p>${esc(visual.notes[visualIndex])}</p>`;
  }
  return `<div class="visual-chips" dir="ltr">${visual.samples[visualIndex].map(sample=>'<b>'+esc(sample)+'</b>').join('')}</div><p>${esc(visual.notes[visualIndex])}</p>`;
}

function commonLessonTitle(t) {
  if (state.recent !== t.id) {
    state.recent = t.id;
    save();
  }
}

function questionReference(question, topic) {
  const [title,, url] = sources[topic.source];
  const citation = esc(question.reference || topic.locator);
  const name = url ? '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a>' : esc(title);
  return `<p class="muted"><small>برای مرور · ${name} · ${citation}</small></p>`;
}

function questionGrid(question) {
  const grid = question.grid;
  if (!grid) return '';
  const [markedRow, markedColumn] = grid.point;
  const cells = Array.from({length: grid.size}, (_, index) => index);
  const position = 'ردیف ' + n(markedRow+1) + '، ستون ' + n(markedColumn+1);
  const axis = grid.axis === 'vertical' ? ' · محور عمودی میان ستون‌های ۲ و ۳'
    : grid.axis === 'horizontal' ? ' · خط تا میان ردیف‌های ۲ و ۳' : '';
  return `<figure class="study-grid">
    <table dir="ltr" aria-hidden="true">
      <thead><tr><th></th>${cells.map(column=>'<th>'+n(column+1)+'</th>').join('')}</tr></thead>
      <tbody>${cells.map(row=>`<tr><th>${n(row+1)}</th>
        ${cells.map(column=>{
          const classes = [];
          if (grid.axis==='vertical' && column===1) classes.push('axis-column');
          if (grid.axis==='horizontal' && row===1) classes.push('axis-row');
          return `<td class="${classes.join(' ')}">${row===markedRow && column===markedColumn?'●':''}</td>`;
        }).join('')}</tr>`).join('')}</tbody>
    </table><figcaption>${position+axis}</figcaption>
  </figure>`;
}

function drill(t,next) {
  const at = state.progress[t.id] || 0;
  if (at >= t.questions.length) return `<section class="panel finished">
    <h2>تمرین مبحث کامل شد</h2>
    <p>کارت پاسخ‌های غلط و کم‌اطمینان در صف مرور ثبت شده است.</p>
    <div class="actions">${studyDone(t.id)?next:btn('تکمیل مبحث','complete',t.id,'primary')}${link('بازگشت به امروز','home')}${btn('شروع دوبارهٔ تمرین','restart-topic',t.id,'quiet')}</div>
    </section>`;
  const q = t.questions[at];
  const selected = lessonAttempt?.qid === q.id ? lessonAttempt.option : null;
  const options = drillChoices(q);
  const checked = selected !== null;
  const right = checked && options[selected] === q.answer;
  return `<section class="panel question">
    <div class="section-head"><span class="eyebrow">تمرین تألیفی · سؤال ${n(at+1)} از ${n(t.questions.length)}</span>${link('برگشت به توضیح',lessonLink(t),'quiet compact')}</div>
    ${showBar(at+1,t.questions.length,'قدم تمرین')}
    <h2 tabindex="-1">${esc(q.q)}</h2>${questionGrid(q)}
    <div class="option-list">${options.map((option,i)=>{
      const cls = checked ? option===q.answer?' right':i===selected?' wrong':'' : '';
      return '<button class="choice'+cls+'" data-action="practice-choice" data-value="'+i+'"'+(checked?' disabled':'')+'><span class="choice-number">'+n(i+1)+'</span><span>'+esc(option)+'</span></button>';
    }).join('')}</div>
    ${checked?`<div class="explanation" tabindex="-1">
      <h3>${right?'درست است':'پاسخ درست: '+esc(q.answer)}</h3><p>${esc(q.why)}</p>${questionReference(q,t)}
      <p class="muted">${right?'چقدر به پاسخت مطمئن بودی؟':'این سؤال برای مرور دوباره زمان‌بندی می‌شود.'}</p>
      <div class="actions">${right?btn('مطمئن بودم','practice-next','ok','primary')+btn('حدس زدم','practice-next','guess'):btn('سؤال بعد','practice-next','wrong','primary')}</div>
    </div>`:''}
  </section>`;
}

function normalize(value) {
  return value.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[‌\s]+/g,' ').trim();
}

function subjectCard(s) {
  const rows = topics.filter(t=>t.subject===s.id);
  return `<a class="subject-tile" href="#map/subject/${s.id}"><span class="pill">${n(s.weight)}٪</span>
    <h3>${esc(s.name)}</h3><span>${n(count(rows,t=>studyDone(t.id)))} از ${n(rows.length)} مبحث</span>
    ${showBar(count(rows,t=>studyDone(t.id)),rows.length,'مطالعه شده')}</a>`;
}

function matchLessons() {
  const term = normalize(search);
  return term ? topics.filter(t=>normalize(t.title+' '+t.text+' '+t.goal+' '+subjectIndex.get(t.subject).name).includes(term)).slice(0,24) : [];
}

function searchResult() {
  if (!normalize(search)) return '';
  const rows = matchLessons();
  return rows.length ? '<ul class="topic-list">'+rows.map(t=>'<li><a href="#'+lessonLink(t)+'"><span>'+esc(t.title)+'</span><small>'+esc(subjectIndex.get(t.subject).name)+'</small><span class="arrow" aria-hidden="true">←</span></a></li>').join('')+'</ul>'
    : '<p class="empty-note">مبحثی با این عبارت پیدا نشد.</p>';
}

function mapView(id,sub) {
  if (id==='subject' && subjectIndex.has(sub)) {
    const s = subjectIndex.get(sub);
    const bookPractice = s.group==='general' && sub!=='org' ? '<div class="actions">'+link('حل سؤال‌های کتاب این درس','books/'+sub,'primary')+'</div>' : '';
    return `<a class="text-link" href="#map">← نقشه و همهٔ درس‌ها</a>${pageHead(esc(s.name),'سهم در آزمون کتبی '+n(s.weight)+'٪')}${bookPractice}
      <section class="panel"><ul class="topic-list">${topics.filter(t=>t.subject===sub).map((t,index)=>'<li><a href="#'+lessonLink(t,practiceStage(t))+'"><span class="state-dot '+(studyDone(t.id)?'completed':'')+'">'+(studyDone(t.id)?'✓':n(index+1))+'</span><span>'+esc(t.title)+'</span><small>'+n(t.minutes)+' دقیقه</small><span class="arrow" aria-hidden="true">←</span></a></li>').join('')}</ul></section>
      <section class="panel subject-scope"><h2>دامنهٔ مطالعه</h2><p>${esc(scopeNotes[sub])}</p></section>`;
  }
  const map = maps.find(item=>item.key===id);
  return pageHead('نقشه و درس‌ها','هر گره به مبحث خودش باز می‌شود. جملهٔ بین گره‌ها رابطه را توضیح می‌دهد.')+
    `<section class="panel map-panel">
      <div class="map-switch" aria-label="انتخاب نقشه"><a class="button ${map?'subtle':'primary'}" href="#map" ${map?'':'aria-current="true"'}>نقشهٔ کلی</a>${maps.map(item=>'<a class="button '+(item===map?'primary':'subtle')+'"'+(item===map?' aria-current="true"':'')+' href="#map/'+item.key+'">'+esc(item.title)+'</a>').join('')}</div>
      ${map ? '<ol class="map-flow">'+map.nodes.map(([topic,title,edge],i)=>'<li><a href="#lesson/'+topic+'"><span class="node-index" aria-hidden="true">'+n(i+1)+'</span><strong>'+esc(title)+'</strong><span>باز کردن مبحث ←</span></a>'+(i<map.nodes.length-1?'<div class="relation"><span aria-hidden="true">↓</span>'+esc(edge)+'</div>':'')+'</li>').join('')+'</ol>'
       : '<h2 class="map-root">یک مراجعهٔ سرپایی، از پذیرش تا نتیجه</h2><ul class="map-branches">'+branches.map(([title,relation,ids])=>'<li><h3>'+esc(title)+'</h3><p>'+esc(relation)+'</p><ul>'+ids.map(id=>'<li><a href="#lesson/'+id+'">'+esc(topicIndex.get(id).title)+'</a></li>').join('')+'</ul></li>').join('')+'</ul>'}
    </section>
    <section class="panel find-panel"><label for="search">جست‌وجو در مباحث</label><input id="search" type="search" value="${esc(search)}" placeholder="مثلاً تطبیق هویت یا نمره"><div id="search-results">${searchResult()}</div></section>
    ${[['specialty','تخصصی · ۷۰٪'],['general','عمومی · ۳۰٪']].map(([group,label])=>'<section class="subjects"><h2>'+label+'</h2><div class="subject-grid">'+subjects.filter(s=>s.group===group).map(subjectCard).join('')+'</div></section>').join('')}`;
}

function reviewView(mode) {
  const kind = mode==='weak' ? 'weak' : 'due';
  const queue = reviewQueue(state,kind);
  const remaining = queue.filter(q=>!reviewSeen.has(q.id));
  const q = remaining[0];
  const heading = pageHead('مرور از حافظه','قبل از دیدن جواب، آن را بلند بگو یا یادداشت کن.');
  const tabs = `<div class="actions review-tabs">${link('سررسیدشده · '+n(reviewQueue(state,'due').length),'review',kind==='due'?'primary':'subtle')}${link('غلط و حدسی · '+n(reviewQueue(state,'weak').length),'review/weak',kind==='weak'?'primary':'subtle')}</div>`;
  if (!q) {
    return heading+tabs+`<section class="panel finished"><h2>${queue.length?'این دور تمام شد':'این صف خالی است'}</h2><p>${kind==='weak'?'پاسخ‌های غلط و حدسی اینجا دیده می‌شوند.':'اگر کارتی را یادت نیاید، پنج دقیقه بعد دوباره آمادهٔ مرور می‌شود.'}</p>
    <div class="actions">${queue.length?btn('مرور دوباره','review-reset','','subtle'):link('ادامهٔ مطالعه','home','primary')}</div></section>`;
  }
  const t = topicIndex.get(q.topic);
  return heading+tabs+`<article class="panel question"><div class="section-head"><span class="eyebrow">${esc(t.title)}</span><span>${n(remaining.length)} کارت در این دور</span></div>
    <h2 tabindex="-1">${esc(q.q)}</h2>${questionGrid(q)}
    ${reviewShown?`<div class="explanation"><h3>${esc(q.answer)}</h3><p>${esc(q.why)}</p>${questionReference(q,t)}</div><div class="actions">${btn('یادم بود','review-rate',q.id+'|ok','primary')}${btn('دوباره مرور کنم','review-rate',q.id+'|again')}${link('برگشت به درس',lessonLink(t),'quiet')}</div>`
      :'<div class="actions">'+btn('نمایش پاسخ','review-reveal','','primary')+btn('رد کردن فعلاً','review-skip',q.id,'quiet')+'</div>'}
  </article>`;
}

function examView() {
  const exam = state.exam;
  if (!exam) return pageHead('آزمون و تعیین سطح','پاسخ‌ها تا زمان تحویل ذخیره می‌شوند. نمرهٔ منفی یک‌سوم است.')+
    `<div class="home-grid"><section class="panel"><h2>آزمون جامع</h2><p>۵۰ سؤال تألیفی. ترکیب سؤال‌ها تقریبی و بر اساس سهم عمومی و تخصصی دفترچه است.</p>${btn('شروع آزمون جامع','exam-start','mixed','primary')}</section>
    <section class="panel"><h2>تعیین سطح</h2><p>دو سؤال از هر درس برای پیدا کردن نقطهٔ شروع. در مجموع ۲۶ سؤال.</p>${btn('شروع تعیین سطح','exam-start','diagnostic')}</section></div>
    ${state.lastExam?'<div class="actions">'+link('نتیجهٔ آخرین آزمون','result')+'</div>':''}`;
  const id = exam.ids[exam.index];
  const q = questionIndex.get(id);
  return `${pageHead(exam.mode==='mixed'?'آزمون جامع':'تعیین سطح','سؤال '+n(exam.index+1)+' از '+n(exam.ids.length)+' · '+n(Object.keys(exam.answers).length)+' پاسخ داده شده')}
    <div class="exam-layout"><section class="panel question">
      <div class="section-head"><span class="eyebrow">${esc(subjectIndex.get(q.subject).name)}</span>${link('ذخیره و خروج','home','quiet compact')}</div>
      ${showBar(exam.index+1,exam.ids.length,'موقعیت سؤال')}
      <h2 tabindex="-1">${esc(q.q)}</h2>${questionGrid(q)}
      <div class="option-list">${exam.choices[id].map((option,i)=>{
        const selected = exam.answers[id]===option;
        return '<button class="choice'+(selected?' selected':'')+'" data-action="exam-choice" data-value="'+i+'" aria-pressed="'+selected+'"><span class="choice-number">'+n(i+1)+'</span><span>'+esc(option)+'</span></button>';
      }).join('')}</div>
      <div class="actions">${exam.index>0?btn('قبلی','exam-go',exam.index-1):''}${exam.index<exam.ids.length-1?btn('بعدی','exam-go',exam.index+1,'primary'):''}${exam.answers[id]?btn('پاک کردن پاسخ','exam-clear','','quiet'):''}</div>
    </section><aside class="panel exam-grid"><h2>سؤال‌ها</h2><div class="question-grid">
      ${exam.ids.map((qid,i)=>'<button class="day '+(i===exam.index?'chosen ':'')+(exam.answers[qid]?'answered':'')+'" aria-current="'+(i===exam.index?'true':'false')+'" aria-label="سؤال '+n(i+1)+(exam.answers[qid]?'، پاسخ داده شده':'، بی‌پاسخ')+'" data-action="exam-go" data-value="'+i+'">'+n(i+1)+'</button>').join('')}
      </div>${btn('تحویل و دریافت نتیجه','exam-finish','','primary')}</aside></div>`;
}

function resultView() {
  const exam = state.lastExam;
  if (!exam) return pageHead('نتیجهٔ آزمون')+link('رفتن به آزمون','exam','primary');
  const result = score(exam);
  const rows = subjects.map(s=>({s,r:score(exam,exam.ids.filter(id=>questionIndex.get(id).subject===s.id))})).filter(row=>row.r.total);
  const row = ({s,r})=>'<tr><th scope="row"><a href="#map/subject/'+s.id+'">'+esc(s.name)+'</a></th><td>'+n(r.correct)+'</td><td>'+n(r.wrong)+'</td><td>'+n(r.blank)+'</td><td>'+n(r.grade)+'٪</td></tr>';
  const breakdown = q=>`<details class="fold"><summary>${esc(q.q)}${q.grid ? ' · ' + n(q.grid.point[0]+1) + '/' + n(q.grid.point[1]+1) : ''}</summary>${questionGrid(q)}<p>پاسخ تو: ${esc(exam.answers[q.id]||'بی‌پاسخ')}</p><p><strong>پاسخ درست: ${esc(q.answer)}</strong></p><p>${esc(q.why)}</p>${questionReference(q,topicIndex.get(q.topic))}${link('درس مربوط','lesson/'+q.topic,'subtle compact')}</details>`;
  return pageHead('نتیجهٔ آزمون','نمرهٔ تمرینی با کسر یک‌سوم هر پاسخ غلط.')+
    `<section class="panel"><div class="scoreline"><strong>${n(result.grade)}٪</strong><span>${n(result.correct)} درست · ${n(result.wrong)} غلط · ${n(result.blank)} بی‌پاسخ</span></div>
      <div class="table-wrap"><table><thead><tr><th>درس</th><th>درست</th><th>غلط</th><th>خالی</th><th>نمره</th></tr></thead><tbody>${rows.map(row).join('')}</tbody></table></div>
      <div class="actions">${link('مرور اشتباهات','review/weak','primary')}${link('بازگشت به امروز','home')}</div>
    </section>
    <section class="panel answers"><h2>کلید و توضیح</h2>
      ${exam.ids.map(id=>questionIndex.get(id)).filter(q=>exam.answers[q.id]!==q.answer).map(breakdown).join('')}
      <details class="fold"><summary>دیدن توضیح پاسخ‌های درست</summary>${exam.ids.map(id=>questionIndex.get(id)).filter(q=>exam.answers[q.id]===q.answer).map(breakdown).join('')||'<p>پاسخ درست ثبت نشده است.</p>'}</details>
    </section>`;
}

function coverage() {
  const rows = subjects.map(subject => {
    const lessons = topics.filter(t=>t.subject===subject.id);
    return '<tr><th scope="row"><a href="#map/subject/'+subject.id+'">'+esc(subject.name)+'</a></th><td>'+n(subject.weight)+'٪</td><td>'+n(lessons.length)+'</td><td>'+n(count(bank,q=>q.subject===subject.id))+'</td><td>'+esc(scopeNotes[subject.id])+'</td></tr>';
  });
  return pageHead('پوشش و منابع','۱۳ مادهٔ آزمون، با محدودهٔ روشن برای مطالعهٔ داخل برنامه و مرجع تکمیلی.')+
    `<section class="panel"><h2>جدول پوشش</h2>
    <p>مبنای سهم‌ها جدول عمومی ص ۹ و جدول شغل سرپایی ص ۲۱ دفترچه است. معیار «تکمیل» در برنامه به مطالعه و انجام تمرین اشاره دارد. آزمون رسمی می‌تواند زیرمبحث‌های دیگری از همین عنوان‌ها را بسنجد.</p>
    <div class="table-wrap"><table class="coverage"><thead><tr><th>مادهٔ آزمون</th><th>سهم</th><th>مبحث</th><th>تست</th><th>دامنه و ادامهٔ مطالعه</th></tr></thead><tbody>${rows.join('')}</tbody></table></div></section>
    <section class="panel answers"><h2>فهرست منابع</h2>
    <ul class="source-list">${Object.values(sources).map(([title,type,url])=>'<li><strong>'+(url?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a>':esc(title))+'</strong><span>'+esc(type)+'</span></li>').join('')}</ul>
    <details class="fold"><summary>تمرین تکمیلی عمومی و نمونه‌های گذشته</summary><p>همهٔ تست‌های داخل برنامه تألیفی‌اند. فایل‌های ای‌استخدام و فراگیر برای تمرین عمومیِ بیشتر کاربرد دارند. شماره‌صفحه‌ها به نسخهٔ ارسالی اشاره می‌کنند. قواعد حقوقی و داده‌های وابسته به تاریخ را با منبع روز تطبیق بده.</p><p><a href="https://iranestekhdam.ir/storage/medias/2023-10-18/1697604445_soalate-omumi-tamin-ejtemae-1401.pdf" target="_blank" rel="noopener noreferrer">نمونهٔ عمومی تأمین اجتماعی ۱۴۰۱، آرشیو ارسالی کاربران ایران‌استخدام</a></p></details>
    </section>`;
}

function focusMain() {
  main.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'instant'});
}

function render(scroll=false) {
  const {page,id,stage} = route();
  const current = page==='lesson' ? 'map' : page==='result'?'exam':page;
  document.body.classList.toggle('focus-mode',page==='lesson' && state.focus);
  nav.innerHTML = catalog.map(([name,label])=>`<a href="#${name}" ${current===name?'aria-current="page"':''}>${label}</a>`).join('');
  document.title = (topicIndex.get(id)?.title || pageNames[page])+' | مسیر قبولی';
  main.innerHTML = ({home,plan:()=>planView(id),map:()=>mapView(id,stage),lesson:()=>lesson(topicIndex.get(id),stage),
    review:()=>reviewView(id),exam:examView,result:resultView,coverage,
    books:()=>pageHead('تمرین از کتاب‌های ارسالی','سؤال را از روی نسخهٔ اصلی حل کن، پاسخ کتاب را ببین و نتیجه را ثبت کن.')+'<div id="source-practice"></div>'}[page])();
  if (page==='books') mountSourcePractice(main.querySelector('#source-practice'),id);
  if (scroll) focusMain();
}

function openSettings() {
  const previous = state.previous ? '<p class="muted">پیشرفت نسخهٔ قبلی در پشتیبان ثبت شده است. جواب‌های قابل تطبیق به مرور منتقل شدند و تکمیل مباحث جدید جداگانه ثبت می‌شود.</p>' : '';
  settings.innerHTML = `<form id="preferences"><div class="section-head"><h2 id="settings-title">تنظیمات</h2>${btn('بستن','dialog-close','','quiet compact')}</div>
    <label for="start-date">شروع برنامه · میلادی</label><input type="date" id="start-date" dir="ltr" required value="${esc(state.start)}">
    <label for="target-date">تاریخ هدف · از کارت آزمون</label><input type="date" id="target-date" dir="ltr" required value="${esc(state.target)}">
    <button class="button primary" type="submit">ذخیرهٔ تاریخ‌ها</button><p class="danger" id="settings-message" role="status"></p></form>
    <div class="fold"><h3>پشتیبان پیشرفت این مرورگر</h3><div class="actions">${btn('خروجی پشتیبان','export')}${btn('وارد کردن پشتیبان','import')}</div><input hidden type="file" id="import-file" accept=".json,application/json">${previous}</div>
    <div class="actions">${link('پوشش و منابع','coverage','quiet')}${btn('بازنشانی پیشرفت','reset','','danger quiet')}</div><small class="muted">${release}</small>`;
  settings.showModal();
}

function timerDisplay() {
  if (timerDeadline) {
    timerLeft = Math.max(0,Math.ceil((timerDeadline-Date.now())/1000));
    if (!timerLeft) {
      timerDeadline = 0;
      say('بازهٔ تمرکز تمام شد. چند دقیقه استراحت کن.');
    }
  }
  const clock = n(Math.floor(timerLeft/60)).padStart(2,'۰')+':'+n(timerLeft%60).padStart(2,'۰');
  document.querySelector('#timer-button').textContent = timerDeadline ? clock : 'زمان‌سنج';
  const output = timerDialog.querySelector('#clock');
  if (output) {
    output.textContent = clock;
    timerDialog.querySelector('[data-action=timer-toggle]').textContent = timerDeadline?'مکث':'شروع';
  }
}

function openTimer() {
  timerDialog.innerHTML = `<div class="section-head"><h2 id="timer-title">زمان‌سنج تمرکز</h2>${btn('بستن','dialog-close','','quiet compact')}</div>
  <p>یک بازه انتخاب کن و فقط همین مبحث را جلو ببر.</p><div id="clock" class="clock" dir="ltr"></div>
  <div class="actions timer-lengths">${[5,15,25].map(minutes=>btn(n(minutes)+' دقیقه','timer-length',minutes,timerLength===minutes*60?'primary':'subtle')).join('')}</div>
  <div class="actions">${btn('شروع','timer-toggle','','primary')}${btn('بازنشانی','timer-reset')}</div>`;
  timerDisplay();
  if (!timerDialog.open) timerDialog.showModal();
}

function focusQuestion() {
  main.querySelector('.question h2')?.focus({preventScroll:true});
}

function dispatch(action,value) {
  const {page,id,stage} = route();
  const t = topicIndex.get(id);
  const exam = state.exam;
  if (action==='visual' && t && visualCases[t.id]) {
    visualIndex=Number(value);
    const widget=document.querySelector('#interactive-visual');
    widget.querySelectorAll('button').forEach(button=>{
      const active=Number(button.dataset.value)===visualIndex;
      button.setAttribute('aria-pressed',String(active));
      button.classList.toggle('primary',active);
      button.classList.toggle('subtle',!active);
    });
    widget.querySelector('[role=status]').innerHTML=visualResult(visualCases[t.id],t.id);
    return;
  }
  if (action==='timer') return openTimer();
  if (action==='settings') return openSettings();
  if (action==='timer-length') {
    timerLeft = timerLength = Number(value)*60;
    timerDeadline = 0;
    openTimer();
    timerDialog.querySelector('[data-action=timer-length][data-value="'+value+'"]')?.focus();
    return;
  }
  if (action==='timer-toggle') {
    if (timerDeadline) timerDeadline=0;
    else {
      if (!timerLeft) timerLeft=timerLength;
      timerDeadline=Date.now()+timerLeft*1000;
    }
    return timerDisplay();
  }
  if (action==='timer-reset') {
    timerDeadline=0;
    timerLeft=timerLength;
    return timerDisplay();
  }
  if (action==='focus') {
    persist();
    state.focus=!state.focus;
  }
  if (action==='practice-choice' && t && stage==='practice') {
    const q = t.questions[state.progress[t.id]||0];
    const option = Number(value);
    if (!q || option<0 || option>=q.options.length || lessonAttempt?.qid===q.id) return;
    lessonAttempt={qid:q.id,option};
    render();
    main.querySelector('.explanation')?.focus();
    return;
  }
  if (action==='practice-next' && t && lessonAttempt) {
    const at = state.progress[t.id]||0;
    const q = t.questions[at];
    if (q?.id!==lessonAttempt.qid) return;
    logRecall(state,q.id,value);
    state.progress[t.id]=at+1;
    lessonAttempt=null;
  }
  if (action==='restart-topic' && t) {
    state.progress[t.id]=0;
    lessonAttempt=null;
  }
  if (action==='complete' && t) {
    state.studied[t.id]=true;
    say('مبحث تکمیل شد.');
  }
  if (action==='review-reveal') {
    reviewShown=true;
    render();
    main.querySelector('[data-action=review-rate]')?.focus();
    return;
  }
  if (action==='review-reset') reviewSeen=new Set();
  if (action==='review-skip' || action==='review-rate') {
    const [qid,mark] = value.split('|');
    if (mark) logRecall(state,qid,mark);
    reviewSeen.add(qid);
    reviewShown=false;
  }
  if (action==='exam-start' && !state.exam) state.exam=makeExam(value);
  if (exam) {
    const qid=exam.ids[exam.index];
    if (action==='exam-choice') {
      exam.answers[qid]=exam.choices[qid][Number(value)];
      save();
      render();
      main.querySelector('[data-action=exam-choice][data-value="'+value+'"]')?.focus();
      return;
    }
    if (action==='exam-go') exam.index=Number(value);
    if (action==='exam-clear') delete exam.answers[qid];
    if (action==='exam-finish') {
      const result = score(exam);
      if (result.blank && !confirm(n(result.blank)+' سؤال بی‌پاسخ است. آزمون تحویل داده شود؟')) return;
      for (const questionId of exam.ids) {
        const answer=exam.answers[questionId];
        if (answer) logRecall(state,questionId,questionIndex.get(questionId).answer===answer?'ok':'wrong');
      }
      state.lastExam=exam;
      state.results.unshift({at:Date.now(),mode:exam.mode,...result});
      state.results=state.results.slice(0,12);
      state.exam=null;
      save();
      return go('result');
    }
  }
  if (action==='export') {
    const anchor=document.createElement('a');
    anchor.download='masir-tamin-progress.json';
    anchor.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
    anchor.click();
    setTimeout(()=>URL.revokeObjectURL(anchor.href),1000);
    return;
  }
  if (action==='import') return settings.querySelector('#import-file').click();
  if (action==='reset') {
    if (!confirm('پیشرفت، یادداشت‌ها و نتایج این مرورگر پاک شوند؟')) return;
    state=emptyState();
    settings.close();
    go('home');
  }
  save();
  render();
  if (['practice-next','restart-topic','exam-go','exam-start','review-rate','review-skip'].includes(action)) {
    if (main.querySelector('.question h2')) focusQuestion();
    else focusMain();
  } else if (action==='focus') main.querySelector('[data-action=focus]')?.focus();
  else if (page==='plan') main.querySelector('[data-day]')?.focus();
}

document.addEventListener('click', event=>{
  const button=event.target.closest('button[data-action]');
  if (button) {
    event.preventDefault();
    if (button.dataset.action==='dialog-close') return button.closest('dialog').close();
    dispatch(button.dataset.action,button.dataset.value);
  } else if (event.target.closest('a.skip')) {
    event.preventDefault();
    main.focus();
  } else if (event.target.closest('#settings-dialog a')) settings.close();
});
document.addEventListener('input',event=>{
  if (event.target.matches('[data-note]')) persist(event.target);
  if (event.target.id==='search') {
    search=event.target.value;
    document.querySelector('#search-results').innerHTML=searchResult();
  }
});
document.addEventListener('change',async event=>{
  const input=event.target;
  if (input.matches('[data-day]')) {
    state.checks[input.dataset.day]=input.checked;
    save();
    render();
    main.querySelector('[data-day]')?.focus();
  }
  if (input.id==='import-file' && input.files[0]) {
    const file=input.files[0];
    try {
      if (file.size>2e6) throw new Error('Large backup');
      const restored=migrate(JSON.parse(await file.text()));
      if (confirm('پیشرفت این مرورگر با اطلاعات فایل جایگزین شود؟')) {
        state=restored;
        lessonAttempt=null;
        save();
        settings.close();
        go('home');
      }
    } catch {
      settings.querySelector('#settings-message').textContent='پشتیبان معتبر نیست یا از این برنامه ساخته نشده است.';
    }
    input.value='';
  }
});
document.addEventListener('submit',event=>{
  if (event.target.id!=='preferences') return;
  event.preventDefault();
  const start=document.querySelector('#start-date').value;
  const target=document.querySelector('#target-date').value;
  if (!isDate(start) || !isDate(target) || offsetDays(target,start)<0) {
    settings.querySelector('#settings-message').textContent='تاریخ هدف باید در روز شروع یا بعد از آن باشد.';
    return;
  }
  state.start=start;
  state.target=target;
  save();
  settings.close();
  render();
  say('تاریخ‌ها ذخیره شدند.');
});
window.addEventListener('hashchange',()=>{
  lessonAttempt=null;
  visualIndex=0;
  reviewShown=false;
  reviewSeen=new Set();
  render(true);
});
window.setInterval(timerDisplay,1000);
render();
