import {sourceIndex} from './source-index.js?v=studio4';

const books = {ebook:'درس‌نامه و سؤالات ای‌استخدام', faragir:'فراگیر ۱ تا ۹'};
const subjects = {
  math:'ریاضی و آمار', logic:'هوش', computer:'فناوری اطلاعات عمومی',
  social:'اطلاعات عمومی و حقوق اساسی', religion:'معارف', persian:'ادبیات فارسی', english:'زبان انگلیسی'
};
const numbers = new Intl.NumberFormat('fa-IR');
const progressKey = 'masir-tamin-pdf-practice-v1';
const library = new Map();
const session = {book:'ebook', subject:'math', filter:'all', position:0, answer:false};
let progress = {};
let loadNotice = '';
let loading = false;
let renderId = 0;
let pdfjs;
try {
  const saved = JSON.parse(localStorage.getItem(progressKey) || '{}');
  if (saved && typeof saved === 'object' && !Array.isArray(saved)) progress = saved;
} catch { /* Start with an empty practice history. */ }

function keyFor(book, subject, index) {
  return book + ':' + subject + ':' + index;
}

function sourcePath(book, page) {
  return library.get(book).url + '#page=' + page;
}

export function slices(startPage, start, endPage, end) {
  const pages = [];
  for (let page=startPage; page<=endPage; page++) {
    const top = page===startPage ? start : 0.073;
    const bottom = page===endPage ? end : 0.91;
    if (bottom>top) pages.push({page,top,bottom});
  }
  return pages;
}

async function loadBook(file) {
  const data = await file.arrayBuffer();
  const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', data)), b=>b.toString(16).padStart(2,'0')).join('');
  const book = Object.keys(books).find(id=>sourceIndex[id].sha256===hash);
  if (!book) return 'این نسخه با PDFهای فهرست‌شده تطبیق ندارد. همان فایل ۱۰۸۷ یا ۵۷۰ صفحه‌ای ارسالی را انتخاب کن.';
  if (!library.has(book)) {
    const url = URL.createObjectURL(file);
    try {
      const cdn = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/';
      pdfjs ??= await import(cdn + 'build/pdf.mjs');
      pdfjs.GlobalWorkerOptions.workerSrc = cdn + 'build/pdf.worker.mjs';
      const document = await pdfjs.getDocument({
        data, isEvalSupported:false, cMapUrl:cdn+'cmaps/',
        cMapPacked:true, standardFontDataUrl:cdn+'standard_fonts/'
      }).promise;
      library.set(book,{document,url});
    } catch (error) {
      URL.revokeObjectURL(url);
      throw error;
    }
  }
  session.book = book;
  session.filter = 'all';
  session.position = 0;
  session.answer = false;
  return books[book] + ' آماده است.';
}

async function draw(host, doc, parts, generation) {
  for (const {page,top,bottom} of parts) {
    if (generation!==renderId || !host.isConnected) return;
    const pdfPage = await doc.getPage(page);
    if (generation!==renderId || !host.isConnected) return;
    const viewport = pdfPage.getViewport({scale:1.75});
    const canvas = document.createElement('canvas');
    const horizontalMargin = Math.round(viewport.width * .035);
    canvas.width = Math.ceil(viewport.width - horizontalMargin*2);
    canvas.height = Math.ceil(viewport.height * (bottom-top));
    canvas.setAttribute('role','img');
    canvas.setAttribute('aria-label','بخشی از صفحهٔ ' + numbers.format(page) + ' فایل PDF');
    await pdfPage.render({canvasContext:canvas.getContext('2d'),viewport,
      transform:[1,0,0,1,-horizontalMargin,-top*viewport.height]}).promise;
    if (generation!==renderId || !host.isConnected) return;
    host.append(canvas);
  }
}

function options(items, selected) {
  return Object.entries(items).map(([id,label])=>
    '<option value="'+id+'"'+(id===selected?' selected':'')+'>'+label+'</option>').join('');
}

function button(label, operation, variant='subtle', disabled=false) {
  return '<button class="button '+variant+'" type="button" data-source-op="'+operation+'"'+(disabled?' disabled':'')+'>'+label+'</button>';
}

export function mountSourcePractice(root, initialSubject) {
  if (Object.hasOwn(subjects,initialSubject) && session.subject!==initialSubject) {
    session.subject = initialSubject;
    session.position = 0;
    session.answer = false;
  }
  const generation = ++renderId;
  const {book, subject, filter} = session;
  const rows = sourceIndex[book].subjects[subject];
  const mark = index=>progress[keyFor(book,subject,index)];
  const active = rows.map((row,index)=>({row,index}))
    .filter(({index})=>filter==='all' || (filter==='new' ? !mark(index) : ['wrong','guess'].includes(mark(index))));
  const position = Math.max(0,Math.min(session.position,active.length-1));
  session.position = position;
  const current = active[position];
  const file = library.get(book);
  const completed = rows.filter((_,index)=>Boolean(mark(index))).length;
  const weak = rows.filter((_,index)=>['wrong','guess'].includes(mark(index))).length;
  const paper = current?.row;
  const label = paper ? 'سؤال '+numbers.format(paper[0])+' · صفحهٔ PDF '+numbers.format(paper[1]) : '';
  const count = numbers.format(rows.length);
  root.innerHTML = `
    <section class="panel source-picker"><div class="section-head"><h2>تمرین از کتاب</h2><span>${numbers.format(completed)} از ${count} مرور شده · ${numbers.format(weak)} غلط یا حدسی</span></div>
      <div class="source-filters">
        <label>کتاب<select data-source-field="book">${options(books,book)}</select></label>
        <label>درس<select data-source-field="subject">${options(subjects,subject)}</select></label>
        <label>نمایش<select data-source-field="filter">${options({all:'همهٔ تمرین‌ها',new:'تمرین‌نشده',weak:'غلط و حدسی'},filter)}</select></label>
      </div>
      <label class="source-upload">باز کردن PDF شخصی در این مرورگر
        <input type="file" accept=".pdf,application/pdf" data-source-file ${loading?'disabled':''}>
      </label>
      <p class="muted" data-source-status role="status"></p>
      <details class="fold"><summary>نسخه‌ها و نحوهٔ کار</summary><p>کتاب ۱۰۸۷صفحه‌ای ای‌استخدام یا کتاب ۵۷۰صفحه‌ای فراگیر ۱ تا ۹ را انتخاب کن. فایل در مرورگر خوانده می‌شود و در مخزن سایت قرار ندارد. جایگاه‌ها از شمارهٔ سؤال و نشان پاسخ استخراج شده‌اند. نسخه‌ها ممکن است سؤال مشترک داشته باشند.</p><p>پاسخ همان متن ناشر است. بعضی موارد فقط کلید دارند. اگر سؤال به متن مشترک، شکل یا بخش دیگری از صفحه ارجاع می‌دهد، از «باز کردن صفحهٔ کامل» کمک بگیر. تمرین کتاب با خودارزیابی ثبت می‌شود.</p></details>
    </section>
    ${!file?'<section class="panel"><h2>این کتاب را باز کن</h2><p>پس از انتخاب PDF، سؤال و پاسخ همان نسخه اینجا باز می‌شوند. وضعیت مرور روی همین مرورگر می‌ماند.</p></section>'
      :!paper?'<section class="panel"><h2>در این فیلتر سؤالی باقی نمانده</h2><p>فیلتر یا درس دیگری انتخاب کن.</p></section>'
      :`<section class="panel source-paper"><div class="section-head"><h2 tabindex="-1">${label}</h2><span>${numbers.format(position+1)} از ${numbers.format(active.length)}</span></div>
       <div class="actions"><a class="button quiet" target="_blank" rel="noopener" href="${sourcePath(book,paper[1])}">باز کردن صفحهٔ کامل</a></div>
       <div data-source-question class="source-canvas"></div>
       <div class="actions">${button('قبلی','prev','quiet',position===0)}${button('بعدی','next','quiet',position>=active.length-1)}
         ${session.answer?'':button('دیدن پاسخ ناشر','reveal','primary')}</div>
       ${session.answer?`<section class="explanation" tabindex="-1"><h3>پاسخ کتاب · صفحهٔ ${numbers.format(paper[3])}</h3>
         <div data-source-answer class="source-canvas"></div>
         <div class="actions"><a class="button quiet" target="_blank" rel="noopener" href="${sourcePath(book,paper[3])}">صفحهٔ کامل پاسخ</a></div>
         <p>جواب تو چطور بود؟</p><div class="actions">${button('درست و مطمئن','right','primary')}${button('حدسی','guess')}${button('غلط یا بلد نبودم','wrong')}</div>
       </section>`:''}</section>`}
  `;
  const status = root.querySelector('[data-source-status]');
  status.textContent = loading ? 'در حال باز کردن فایل…' : loadNotice;
  root.querySelector('[data-source-file]').onchange = async event=>{
    const pdf = event.target.files[0];
    if (!pdf || loading) return;
    loading = true;
    mountSourcePractice(root);
    try { loadNotice = await loadBook(pdf); }
    catch (error) {
      console.warn('Could not render personal PDF',error);
      loadNotice = 'نمایش PDF برقرار نشد. اتصال به کتابخانهٔ نمایش PDF را بررسی کن و دوباره فایل را باز کن.';
    } finally {
      loading = false;
      if (root.isConnected) mountSourcePractice(root);
    }
  };
  root.querySelectorAll('[data-source-field]').forEach(control=>{
    control.onchange = () => {
      session[control.dataset.sourceField] = control.value;
      session.position = 0;
      session.answer = false;
      mountSourcePractice(root);
      root.querySelector('[data-source-field="'+control.dataset.sourceField+'"]')?.focus();
    };
  });
  if (!file || !paper) return;
  const [,qPage,qTop,aPage,aTop,endPage,endTop] = paper;
  const renderParts = (selector, parts) => {
    const target = root.querySelector(selector);
    draw(target,file.document,parts,generation).catch(error=>{
      if (generation!==renderId || !target.isConnected) return;
      console.warn('Could not draw PDF region',error);
      target.textContent = 'این بخش در نمای فشرده باز نشد. صفحهٔ کامل را باز کن.';
    });
  };
  renderParts('[data-source-question]',slices(qPage,qTop,aPage,aTop));
  if (session.answer) renderParts('[data-source-answer]',slices(aPage,aTop,endPage,endTop));
  root.querySelectorAll('[data-source-op]').forEach(control=>{
    control.onclick = () => {
      const op = control.dataset.sourceOp;
      session.answer = op==='reveal';
      if (op==='prev' || op==='next') session.position += op==='prev' ? -1 : 1;
      if (['right','wrong','guess'].includes(op)) {
        progress[keyFor(book,subject,current.index)] = op;
        loadNotice = 'نتیجهٔ این تمرین ثبت شد.';
        try { localStorage.setItem(progressKey,JSON.stringify(progress)); }
        catch { loadNotice = 'نتیجه فعلاً ثبت شده، ولی مرورگر اجازهٔ ذخیرهٔ دائمی نداد.'; }
        const hidesCurrent = filter==='new' || (filter==='weak' && op==='right');
        if (!hidesCurrent && position < active.length-1) session.position++;
      }
      mountSourcePractice(root);
      root.querySelector(session.answer?'.explanation':'.source-paper h2')?.focus();
    };
  });
}
