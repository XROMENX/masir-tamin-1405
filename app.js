function makeItems(rows, prefix) {
  return rows.trim().split('\n').map((line, index) => {
    const [subject, q, answer, b, c, d, why] = line.split('|');
    return {id: prefix + index, subject, q, answer, options:[answer,b,c,d], why, source:'general'};
  });
}
questions.push(...makeItems(`
records|دو مراجعه‌کننده هم‌نامند. قبل از پیوند نتیجه آزمایش کدام اقدام مناسب است؟|تطبیق شناسه پرونده و یک مشخصه مستقل|انتخاب اولین نام|مقایسه نام پزشک|استفاده از تاریخ امروز|تشابه نام برای انتساب نتیجه کافی نیست. تطبیق هویت از مخلوط شدن سوابق جلوگیری می‌کند.
records|در فرم پیگیری، امضا هست اما متن درباره بیماری دیگر است. مشکل اصلی چیست؟|ناسازگاری محتوایی|نبود امضا|ترتیب قفسه|تأخیر در بایگانی|تکمیل خانه‌های فرم صحت بالینی محتوا را تضمین نمی‌کند.
records|بیمار برای پیگیری برگشته و شماره قبلی را همراه ندارد. در روش واحد اولین اقدام چیست؟|جستجو و تطبیق در نمایه بیماران|دادن شماره تازه|ثبت به نام همراه|استفاده از شماره ویزیت قبلی به عنوان ویزیت جدید|شناسه بیمار ثابت است؛ مراجعه جدید باید جداگانه زیر همان هویت ثبت شود.
archive|در روش انتهایی کدام پرونده زودتر چیده می‌شود؟|71-05-12|01-06-12|03-02-13|01-01-14|گروه ۱۲ مقدم است و در تساوی گروه انتهایی، ۰۵ پیش از ۰۶ قرار می‌گیرد.
archive|در روش سریال–واحد شماره دوم بیمار ۸۱۲ است. سوابق قبلی کجا می‌روند؟|زیر شماره ۸۱۲|همیشه زیر شماره اول|در نمایه بیماری|به بایگانی امحا|پرونده‌های قبلی زیر جدیدترین شماره گردآوری می‌شوند.
archive|پرونده در قفسه نیست و کارت جایگزین نام درمانگاه را نشان می‌دهد. اقدام مناسب چیست؟|پیگیری تحویل از درمانگاه|ایجاد شماره جدید|حذف کارت|اعلام فقدان دائمی|کارت جایگزین مسیر امانت را نشان می‌دهد.
hit|یک پیام نتیجه با شناسه ثابت دوبار می‌رسد. سامانه چگونه از ثبت تکراری جلوگیری کند؟|بررسی شناسه و نسخه پیام|حذف همه نتایج هم‌نام|رد همه پیام‌های همان بیمار|ارسال دوباره درخواست آزمایش|شناسه و نسخه، ارسال تکراری را از نتیجه جدید یا اصلاحیه متمایز می‌کنند.
hit|نتیجه در LIS نهایی شده اما در پرونده دیده نمی‌شود. ابتدا چه چیزی قابل پیگیری است؟|وضعیت ارسال و تطبیق شناسه سفارش|رنگ فرم|شماره قفسه|نام شرکت بیمه|ردیابی سفارش و پیام نتیجه محل قطع گردش اطلاعات را مشخص می‌کند.
terms|در خلاصه ویزیت، arthralgia نوشته شده است. کدام ترجمه دقیق‌تر است؟|درد مفصل|التهاب مفصل|برداشت مفصل|تصویربرداری مفصل|arthr به مفصل و algia به درد اشاره دارد؛ درد به تنهایی التهاب را اثبات نمی‌کند.
math|از ۲۴۰ مراجعه، فراوانی نسبی پیگیری‌ها ۰٫۳۵ است. تعداد پیگیری‌ها؟|۸۴|۳۵|۷۲|۹۶|۲۴۰ ضرب در ۰٫۳۵ برابر ۸۴ است.
math|اگر از هر مشاهده ۳ کم و حاصل در ۲ ضرب شود، میانگین اولیه ۱۴ به چند می‌رسد؟|۲۲|۲۵|۱۱|۲۸|میانگین نیز همان تبدیل خطی را می‌پذیرد: ۲ ضرب در (۱۴ منهای ۳).
math|از ۶۰ نفر، ۲۵ نفر در کلاس الف، ۲۰ نفر در ب و ۸ نفر در هر دو هستند. چند نفر در هیچ‌کدام نیستند؟|۲۳|۱۵|۳۷|۷|اجتماع برابر ۲۵ به علاوه ۲۰ منهای ۸ یعنی ۳۷ است. ۲۳ نفر بیرون اجتماع‌اند.
`, 'applied-'));
const mockBank = makeItems(`
records|در شرح حال، بیمار سرگیجه گزارش می‌کند؛ فشار خون نیز اندازه‌گیری می‌شود. کدام داده عینی است؟|عدد فشار اندازه‌گیری‌شده|احساس سرگیجه|نگرانی بیمار|شرح خستگی بیمار|اندازه‌گیری قابل مشاهده و ثبت است؛ سه گزینه دیگر گزارش بیمارند.
records|فرم سرپایی نتیجه ارزیابی دارد اما زمان مراجعه درج نشده. کدام قابلیت بیشتر آسیب می‌بیند؟|بازسازی ترتیب وقایع|تعیین جنسیت|انتخاب قفسه انتهایی|تشخیص نوع فرم|بدون زمان ثبت نمی‌توان سیر تغییرات را با اطمینان مرتب کرد.
records|دو شناسه برای یک بیمار تأیید شده است. هنگام رفع تکرار چه چیزی باید حفظ شود؟|رابطه هر مراجعه با اسناد و سابقه اصلاح|فقط آخرین نسخه چاپی|فقط نام خانوادگی|فقط شماره جدید|یکپارچه‌سازی هویت نباید منشأ و ارتباط اسناد را از بین ببرد.
records|در پرونده، گزارش داروی نسخه‌شده با فهرست داروهای ثبت‌شده تعارض دارد. بازبین چه کند؟|ارجاع اختلاف برای بررسی مسئول ثبت|انتخاب داروی رایج‌تر|حذف هر دو فهرست|حدس بر پایه سن|بازبین نقص را مشخص می‌کند؛ تصحیح بالینی باید مستند و قابل انتساب باشد.
archive|در روش انتهایی بین 81-24-06 و 18-24-06 کدام مقدم است؟|18-24-06|81-24-06|هر دو یک شماره‌اند|بدون نام قابل تعیین نیست|دو گروه راست برابرند. گروه چپ ۱۸ قبل از ۸۱ قرار می‌گیرد.
archive|بیمار در سه مراجعه سه شماره دارد و هر پوشه جدا مانده است. کدام روش استفاده شده؟|سریال|واحد|سریال–واحد با تجمیع کامل|ترتیب الفبایی|سه شماره و سه پرونده مستقل مشخصه شماره‌دهی سریال است.
archive|در روش مستقیم کدام شماره بعد از ۰۰۹۹۹ می‌آید؟|۰۱۰۰۰|۰۰۰۰۱|۰۹۹۹۰|۱۰۰۰۰|ترتیب مستقیم بر ارزش عدد کامل استوار است.
terms|در گزارش، gastroscopy ثبت شده. چه کاری توصیف می‌شود؟|مشاهده داخل معده با ابزار|برداشت معده|برش معده|درد معده|پسوند scopy مشاهده با ابزار و gastr به معده اشاره دارد.
terms|در دو گزارش، proximal و distal برای آسیب ساعد آمده‌اند. ضایعه نزدیک‌تر به آرنج کدام است؟|proximal|distal|lateral به تنهایی|medial به تنهایی|آرنج نسبت به مچ به اتصال اندام به تنه نزدیک‌تر است.
terms|واژه dermatitis درباره کدام فرایند است؟|التهاب پوست|برداشت پوست|درد عصب|شکستگی استخوان|dermat به پوست و itis به التهاب اشاره می‌کند.
hit|پزشک گزارش تصویربرداری را دارد اما تصویر اصلی را برای مقایسه می‌خواهد. کدام سامانه مناسب‌تر است؟|PACS|MPI|LIS|سامانه نوبت‌دهی|PACS تصاویر را ذخیره می‌کند و برای بازیابی در دسترس می‌گذارد.
hit|پزشک وارد سامانه شده ولی اجازه دیدن یک پرونده خاص را ندارد. کدام کنترل عمل کرده؟|مجوزدهی|احراز هویت ناموفق|پشتیبان‌گیری|نمایه‌سازی|ورود موفق هویت را اثبات کرده؛ کنترل بعدی مجاز بودن این عملیات را می‌سنجد.
hit|پیام آزمایش به بیمار درست رسیده ولی واحد اندازه‌گیری منتقل نشده است. چه چیزی آسیب دیده؟|تفسیر معنای نتیجه|فقط سرعت شبکه|فقط هویت پزشک|فقط زمان ارسال|انتقال عدد بدون واحد می‌تواند به تفسیر متفاوت منجر شود.
hit|پس از بازیابی پایگاه داده، تیم می‌خواهد مطمئن شود ویزیت‌ها به بیماران صحیح متصل‌اند. کدام آزمون مرتبط است؟|تطبیق شناسه بیمار و ارتباط مراجعه‌ها|تغییر رنگ داشبورد|شمارش کاربران آنلاین|چاپ فهرست شیفت|بازیابی فایل به تنهایی صحت ارتباط رکوردها را نشان نمی‌دهد.
law|در مثال آموزشی نرخ پایه صفحه ۱۱ جزوه، سهم ۷ درصدی بر مأخذ ۱۰۰ واحد چقدر است؟|۷ واحد|۲۰ واحد|۳۰ واحد|۳ واحد|سهم بیمه‌شده در مثال جزوه هفت درصد مأخذ است.
law|برای دسته‌بندی کمک هزینه ازدواج در فصل تعهدات جزوه کدام بخش را باز می‌کنی؟|تعهدات کوتاه‌مدت|مستمری بازنشستگی|مستمری بازماندگان|ساختار هیئت امنا|صفحه ۲۳ جزوه کمک ازدواج را در گروه تعهدات کوتاه‌مدت آورده است.
org|بودجه سالانه برای تصویب آماده می‌شود. کدام ترتیب با صفحات ۱۴ تا ۱۶ جزوه سازگار است؟|مدیرعامل، هیئت مدیره، هیئت امنا|هیئت امنا، شعبه، پزشک|هیئت نظارت، پزشک، مدیرعامل|شعبه، هیئت نظارت، بانک|مدیرعامل تهیه می‌کند، هیئت مدیره بررسی و تدوین می‌کند و هیئت امنا تصویب می‌کند.
org|در جلسه هیئت مدیره چهار عضو حاضرند و فقط دو نفر موافق‌اند. طبق صفحه ۱۶ چه نتیجه‌ای می‌گیری؟|جلسه رسمیت دارد ولی تصمیم رأی کافی ندارد|تصمیم معتبر است|جلسه با چهار نفر رسمیت ندارد|رأی مدیرعامل همیشه کافی است|حداقل چهار حاضر و سه رأی موافق دو شرط جداگانه‌اند.
religion|کارمند هزینه‌ای را اشتباهاً کمتر از مبلغ واقعی ثبت کرده است. کدام رفتار با صداقت سازگارتر است؟|اعلام خطا و درخواست اصلاح|پنهان کردن اختلاف|تغییر رسید|سرزنش مراجعه‌کننده|شفاف کردن خطا و اصلاح مستند آن از مصادیق صداقت است.
persian|در جمله «پرستار نتیجه را به پزشک رساند»، گیرنده نتیجه کیست؟|پزشک|پرستار|نتیجه|فعل جمله|گروه «به پزشک» گیرنده را مشخص می‌کند؛ «نتیجه» مفعول است.
math|فراوانی سه گروه به‌ترتیب ۶ و ۱۰ و ۴ است. فراوانی نسبی گروه دوم چند درصد است؟|۵۰٪|۱۰٪|۴۰٪|۶۰٪|مجموع ۲۰ است و ۱۰ تقسیم بر ۲۰ برابر نیم است.
math|میانگین پنج عدد برابر ۱۲ است. با افزودن عدد ۱۸ میانگین تازه چیست؟|۱۳|۱۵|۱۲|۱۸|مجموع اولیه ۶۰ بوده است. ۷۸ تقسیم بر ۶ برابر ۱۳ است.
social|فردی با ورود به یک سازمان، قواعد رفتاری آن را از همکاران می‌آموزد. کدام مفهوم مناسب است؟|جامعه‌پذیری|تفکیک قوا|تابعیت|تمرکز اداری|یادگیری هنجارها و انتظارهای جمع نمونه‌ای از جامعه‌پذیری است.
english|Choose the correct sentence about a completed visit yesterday.|The patient arrived yesterday.|The patient arrives yesterday.|The patient has arrive yesterday.|The patient arriving yesterday.|A finished event at a specified past time takes the simple past.
logic|همه پرونده‌های ناقص علامت دارند. یک پرونده علامت دارد. درباره ناقص بودنش چه می‌دانیم؟|اطلاعات کافی نداریم|قطعاً ناقص است|قطعاً کامل است|هیچ پرونده کاملی علامت ندارد|گزاره فقط جهت ناقص بودن به علامت داشتن را تضمین می‌کند.
computer|فرمول =B2*$F$1 یک ردیف پایین کپی می‌شود. کدام حاصل درست است؟|=B3*$F$1|=B2*$F$2|=B3*$F$2|=B2*$F$1|ارجاع نسبی B2 تغییر می‌کند و سطر و ستون F1 ثابت می‌مانند.
`, 'reserved-');

const reading = {
  records: ['مدارک پزشکی، ص ۲ تا ۶، ۱۰ تا ۱۲ و ۱۷', 'مسیر یک مراجعه را دنبال کن. پذیرش مشخصات را کنترل می‌کند، بایگانی سابقه را تحویل می‌دهد و بازگشت آن را پیگیری می‌کند. کدگذار تشخیص ثبت‌شده را به کد تبدیل می‌کند و واحد آمار از داده‌ها گزارش می‌سازد. اگر گزارش ناقص است، اول مشخص کن نقص در کدام مرحله ایجاد شده است.'],
  terms: ['اصطلاحات پزشکی، ص ۳، ۱۰، ۱۲ و ۱۵', 'در واژهٔ Cholecystectomy ابتدا پسوند ectomy را جدا کن که از برداشتن با جراحی خبر می‌دهد. ریشهٔ cholecyst به کیسهٔ صفرا اشاره دارد. در حرکت اندام‌ها abduction دور شدن از خط میانی بدن و adduction نزدیک شدن به آن است. هر دو حرکت را با بازو اجرا کن.'],
  archive: ['اصول بایگانی در مدیریت اطلاعات، ص ۱۷ تا ۲۱ و مدارک پزشکی، ص ۱۰ تا ۱۲', 'مبنای چیدن پرونده را از روش یافتن آن جدا کن. در چیدمان الفبایی، ورود نامی در میانه ممکن است به جابه‌جایی نیاز داشته باشد. در چیدمان عددی متوالی، برای رسیدن از نام به شماره به نمایه نیاز داری. هنگام خروج پرونده، مقصد را هم ثبت کن تا محل آن قابل پیگیری باشد.'],
  hit: ['فناوری اطلاعات سلامت، ص ۲۴۱، ۳۵۰ تا ۳۵۴ و ۴۳۲', 'برای تحلیل نوبت‌دهی، درخواست بیمار را ورودی، بررسی ظرفیت را فرایند و تأیید نوبت را خروجی بگیر. در درخواست پیشنهاد (RFP) هدف و نیاز را توضیح بده. پس از اجرا، زمان انتظار را در دو بازهٔ مشابه مقایسه کن. این شاخص حتی بدون تبدیل به پول قابل اندازه‌گیری است. شروع دوره مربوط به ۱۳۹۰ است.'],
  law: ['جزوه قانون تأمین اجتماعی، ص ۲ و مادهٔ ۲ قانون', 'سه نقش را از هم جدا کن. بیمه‌شده مستقیماً مشمول مقررات است. افراد خانواده در صورت احراز شرایط به تبع او از مزایا استفاده می‌کنند. کارفرما شخص حقیقی یا حقوقی است که کار به دستور یا حساب او انجام می‌شود. کارگاه محل انجام کار است. ارقام تقریبی ص ۳ را مبنای تست قرار نده.'],
  org: ['جزوه رسمی شناخت سازمان، ص ۴۵ تا ۴۷', 'برای تشخیص نوع مرکز، خدمت اصلی را پیدا کن. درمانگاه عمومی برای خدمات پزشکی عمومی و تشخیص سرپایی است. دی‌کلینیک جراحی محدود انجام می‌دهد. واحد طب کار با پیشگیری از آسیب‌های شغلی و تناسب سلامت فرد با شغل سروکار دارد.'],
  math: ['ای‌استخدام، ص ۱۰۳', 'برای شمارش اعضای اجتماع دو مجموعه، اندازه‌ها را جمع و تعداد مشترک‌ها را یک بار کم کن. اگر تعداد افراد خارج هر دو گروه را خواستند، اندازهٔ اجتماع را از کل کم کن.'],
  logic: ['ای‌استخدام، ص ۳۱۰', 'در درک مطلب، قیدهای متن را حفظ کن. «بعضی» وجود دست‌کم یک نمونه را تضمین می‌کند. برای رد یک نتیجهٔ کلی، حالتی پیدا کن که متن در آن درست باشد و نتیجه برقرار نباشد.'],
  computer: ['ای‌استخدام، ص ۴۰۶ و راهنمای Microsoft Excel', 'اصلاح صفحهٔ ۴۰۶ برای اکسل ویندوز، هر دو جهت با یک میان‌بر چاپ شده‌اند. برای برگهٔ بعدی Ctrl + Page Down و برای برگهٔ قبلی Ctrl + Page Up را بزن. برای تمرین مرتب‌سازی، یک جدول چندستونی بساز و بررسی کن که اطلاعات هر ردیف با هم جابه‌جا شوند.'],
  social: ['ای‌استخدام، ص ۵۳۳ و اصل ۴۴ قانون اساسی', 'سه بخش نظام اقتصادی در متن اصل ۴۴ دولتی، تعاونی و خصوصی‌اند. هنگام پاسخ، به تفاوت میان نام بخش و نمونهٔ فعالیت اقتصادی توجه کن.'],
  religion: ['ای‌استخدام، ص ۶۸۳', 'ترتیب نماز و خطبه‌ها را در دو سطر بنویس. در نماز جمعه خطبه‌ها پیش از نماز و در نماز عید فطر و قربان پس از نماز قرار می‌گیرند.'],
  persian: ['ای‌استخدام، ص ۸۶۵', 'برای تشخیص معنای کنایی، کل عبارت را با یک فعل ساده جایگزین کن. «آبروی او را برد» یعنی او را بدنام کرد. در «سیل پل را برد» فعل معنای مستقیم دارد.'],
  english: ['ای‌استخدام، ص ۱۰۴۳', 'در جملهٔ The nurse who called is here واژهٔ who به شخص برمی‌گردد و فاعل called است. در The nurse whose phone rang واژهٔ whose مالکیت را نشان می‌دهد. به واژهٔ بلافاصله بعد از جای خالی دقت کن.']
};

const reviewItems = makeItems(`
records|پرونده برای ویزیت از قفسه خارج شده و هنوز برنگشته است. پیگیری اصلی با کدام واحد است؟|بایگانی|کدگذاری|آمار|حسابداری|تحویل، کنترل بازگشت و قرار دادن مجدد در قفسه به گردش پرونده مربوط است.
records|تشخیص پزشک خوانا و کامل است، اما برای گزارش برحسب طبقهٔ بیماری آماده نیست. گام بعد چیست؟|تخصیص کد طبقه‌بندی|صدور شناسهٔ بیمار|بازنویسی تشخیص توسط پذیرش|تغییر شمارهٔ پرونده|با کدگذاری می‌توان تشخیص‌های مستند را در گروه‌های قابل شمارش قرار داد.
records|درمانگاه تعداد افراد یکتا را می‌خواهد. یک نفر سه بار و چهار نفر هرکدام یک بار مراجعه کرده‌اند. چه عددی گزارش شود؟|۵|۷|۴|۳|برای شمارش اشخاص هر بیمار یک بار شمرده می‌شود. تعداد ویزیت‌ها هفت است.
terms|Cholecystectomy به چه عملی اشاره دارد؟|برداشتن کیسهٔ صفرا|برش مجرای صفرا|تصویربرداری از کبد|ترمیم کیسهٔ صفرا|ریشهٔ واژه کیسهٔ صفرا و پسوند آن برداشتن با جراحی را مشخص می‌کند.
terms|بازو از کنار تنه به طرف بیرون بلند می‌شود. نام حرکت چیست؟|Abduction|Adduction|Flexion|Rotation|فاصله از خط میانی بیشتر می‌شود. در حرکت برگشت به طرف تنه از Adduction استفاده می‌شود.
terms|در مقایسهٔ مچ دست با آرنج، نسبت مچ به محل اتصال اندام چگونه است؟|Distal|Proximal|Medial|Superior|مچ از محل اتصال اندام به تنه دورتر است. نزدیک‌تر را proximal می‌نامند.
archive|در کدام روش اضافه شدن «بهرامی» میان «احمدی» و «جلالی» ممکن است جابه‌جایی ایجاد کند؟|الفبایی|عدد متوالی|سال تشکیل|شمارهٔ انتهایی|موقعیت فیزیکی را ترتیب نام‌ها تعیین می‌کند.
archive|قفسه‌ها عددی‌اند و مراجعه‌کننده فقط نام و مشخصات هویتی دارد. کدام ابزار مسیر جست‌وجو را کوتاه می‌کند؟|نمایهٔ بیماران|گزارش درآمد|فهرست تشخیص‌ها|تقویم امحا|نمایه مشخصات فرد را به شمارهٔ پرونده پیوند می‌دهد. پیش از انتخاب باید هویت تطبیق داده شود.
archive|کدام داده برای یافتن پروندهٔ امانت‌داده‌شده در بخش‌ها ضروری‌تر است؟|واحد تحویل‌گیرنده|نوع قفسه|تعداد صفحات|رنگ پوشه|شمارهٔ پرونده به‌تنهایی محل فعلی پروندهٔ خارج از قفسه را نشان نمی‌دهد.
hit|انتظار از ۴۰ به ۳۰ دقیقه رسیده است. این تغییر چه نوع منفعتی است؟|کمی غیرمالی|صرفاً کیفی|درآمد نقدی|هزینهٔ ثابت|کاهش ده دقیقه‌ای قابل اندازه‌گیری است اما ارزش پولی آن محاسبه نشده است.
hit|در مدل گردش دادهٔ نوبت‌دهی کدام مورد فرایند است؟|بررسی ظرفیت پزشک|درخواست نوبت|پیام تأیید|مخزن نوبت‌ها|بررسی ظرفیت روی داده عملیات انجام می‌دهد. درخواست و تأیید، داده‌های ورودی و خروجی‌اند.
hit|برای دعوت از چند فروشنده جهت ارائهٔ راهکار مطابق نیاز درمانگاه چه سندی مناسب است؟|RFP|پروندهٔ سلامت|گزارش رخداد|فرم ترخیص|در درخواست پیشنهاد نیازها و اهداف درج می‌شود تا پیشنهادها بر یک مبنا بررسی شوند.
law|شرکتی به فرد دستور کار می‌دهد و او در شعبه کار می‌کند. عنوان شعبه به عنوان محل کار چیست؟|کارگاه|کارفرما|بیمه‌شده|بیمه‌گر|در مادهٔ ۲، محل انجام کار از شخصی که کار به دستور او انجام می‌شود جداست.
law|فردی به تبع بیمه‌شده و طبق شرایط از مزایا استفاده می‌کند. عنوان او در تعریف مادهٔ ۲ چیست؟|خانوادهٔ بیمه‌شده|کارفرما|نمایندهٔ کارفرما|بیمه‌شدهٔ اصلی|عبارت «به تبع» رابطهٔ برخورداری از مزایا را مشخص می‌کند.
org|برای انجام جراحی محدود با هدف ترخیص سریع، کدام واحد در جزوه معرفی شده است؟|دی‌کلینیک|درمانگاه عمومی|واحد طب کار|شعبهٔ بیمه|یکی از هدف‌های دی‌کلینیک کاهش نیاز به اشغال تخت بستری است.
org|ارزیابی تناسب توان جسمی کارگر با شغل به کدام واحد مربوط است؟|بهداشت حرفه‌ای و طب کار|دی‌کلینیک|امور مالی|پذیرش سرپایی|پیشگیری از بیماری شغلی و تناسب کار با توان فرد از وظایف این واحد است.
math|از ۴۰ نفر، ۲۲ نفر فارسی و ۱۸ نفر هوش خوانده‌اند. ۷ نفر هر دو را خوانده‌اند. چند نفر هیچ‌کدام را نخوانده‌اند؟|۷|۰|۱۴|۳۳|اجتماع برابر ۲۲ به‌علاوهٔ ۱۸ منهای ۷ یعنی ۳۳ است. از ۴۰ نفر، ۷ نفر باقی می‌مانند.
logic|همهٔ پرونده‌های قرمز بررسی شدند. بعضی پرونده‌های امروز قرمزند. کدام نتیجه قطعی است؟|بعضی پرونده‌های امروز بررسی شده‌اند|همهٔ پرونده‌های امروز بررسی شده‌اند|فقط قرمزها بررسی شده‌اند|هیچ پروندهٔ دیگری بررسی نشده است|همان زیرگروه قرمز امروز برای اثبات گزارهٔ وجودی کافی است.
computer|در Excel ویندوز برای برگشت از برگهٔ سوم به دوم از چه استفاده می‌کنی؟|Ctrl + Page Up|Ctrl + Page Down|Ctrl + Home|Alt + Enter|Page Up همراه Ctrl به برگهٔ قبلی می‌رود. Page Down با Ctrl جهت مخالف دارد.
social|کدام سه‌گانه با بخش‌های اقتصادی اصل ۴۴ سازگار است؟|دولتی، تعاونی، خصوصی|دولتی، صنفی، شهری|تعاونی، بانکی، عمومی|خصوصی، صنعتی، کشاورزی|صنعت و کشاورزی حوزهٔ فعالیت‌اند. تقسیم‌بندی اصل ۴۴ بر سه بخش دولتی، تعاونی و خصوصی استوار است.
religion|در کدام مورد خطبه‌ها پیش از رکعت‌های نماز قرار دارند؟|نماز جمعه|نماز عید فطر|نماز عید قربان|هر سه مورد|در جمعه ابتدا خطبه‌ها ایراد می‌شوند. ترتیب نماز عیدین برعکس است.
persian|«آبروی کسی را بردن» کدام معنا را می‌رساند؟|بدنام کردن|سیراب کردن|رونق دادن|نادیده گرفتن|معنا از کل عبارت کنایی به دست می‌آید و به اعتبار اجتماعی شخص مربوط است.
english|The clerk ___ checked the file is here.|who|whose|where|when|مرجع شخص است و فعل checked فاعل می‌خواهد. برای مالکیت پیش از اسم از whose استفاده می‌کنیم.
`, 'reading-v1-');
for (const item of reviewItems) {
  item.why += ' · برای مرور، ' + reading[item.subject][0];
}
questions.push(...reviewItems);

function readingCard(id) {
  const [reference, note] = reading[id];
  const label = id === 'org' ? 'منبع رسمی' : 'مطالعهٔ تکمیلی';
  return `<section class="card"><span class="pill alt">${label}</span>
    <h3>${reference}</h3><p>${note}</p>
    <button class="outline small" data-reading="${id}">تمرین همین مبحث</button></section>`;
}

function readingGuide() {
  const links = [
    ['تأمین اجتماعی ۱۳۹۳ · تمرین جدول و مرتب‌سازی در اکسل، ص ۸', 'https://iranestekhdam.ir/storage/medias/2025-11-06/1762408329_Kilid-Tamin-Ejtemaei-93-V1.pdf#page=8'],
    ['تأمین اجتماعی ۱۳۹۹ · دانش اجتماعی و حقوق اساسی از ص ۲۴ و شناخت سازمان از ص ۲۸', 'https://iranestekhdam.ir/storage/medias/2025-11-05/1762342060_Kilid-Tamin-Ejtemaei-99-V1.pdf#page=24'],
    ['راهنمای مایکروسافت · میان‌برهای اکسل', 'https://support.microsoft.com/en-us/accessibility/excel/keyboard-shortcuts-in-excel'],
    ['مادهٔ ۲ قانون تأمین اجتماعی · بازنشر لالکس', 'https://lawlex.ir/laws/tamin-ejtemaee/2']
  ];
  return `<section class="card" style="margin-bottom:16px">
    <h2>مرور منابع در ۱۳ درس</h2>
    <p>شماره‌ها از اولین صفحهٔ فایل PDF حساب شده‌اند. پنج جزوهٔ بستهٔ سرپایی و بستری، منابع تکمیلی‌اند. برای شناخت سازمان، نسخهٔ رسمی آذر ۱۴۰۵ را بخوان.</p>
    <div class="actions"><button class="primary" data-reading="special">۱۴ تست تخصصی</button>
    <button class="outline" data-reading="public">۹ تست عمومی</button></div>
    <details><summary>راهنمای صفحه‌ها و تمرین هر درس</summary>
      ${subjects.map(s=>`<p><button class="outline small" data-taskopen="${s.id}">${s.name}</button> ${reading[s.id][0]}</p>`).join('')}
    </details>
    <h3>تمرین و بررسی پاسخ‌ها</h3>
    <p>دو دفترچهٔ قدیمی را ایران استخدام منتشر کرده است. برای مطالب وابسته به سال، جزوهٔ رسمی امسال را ملاک بگیر.</p>
    ${links.map(([name,url])=>`<p><a href="${url}" target="_blank" rel="noopener">${name} ↗</a></p>`).join('')}
    <details><summary>فایل‌های معرفی‌شده در تلگرام · بررسی‌نشده</summary>
      <p>فقط مشخصات پست‌ها بررسی شده است. تمرین‌های سایت از این دو مجموعه استخراج نشده‌اند.</p>
      <p><a href="https://t.me/s/scu_chamran/10845" target="_blank" rel="noopener">فراگیر یکم تا نهم · هفت درس عمومی، ۱۰٫۱ مگابایت</a></p>
      <p><a href="https://t.me/s/Olum_tarbiyati?q=%23عمومی" target="_blank" rel="noopener">جزوه‌های فارسی، معارف، اطلاعات عمومی و فناوری اطلاعات · آرشیو وزارت بهداشت در کانال آموزشی</a></p>
    </details></section>`;
}

const fa=n=>Number(n).toLocaleString('fa-IR',{maximumFractionDigits:1});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='masir-tamin-1405-v1';
const initial=()=>({done:{},read:{},mastered:{},history:{},results:[],exam:'2027-01-13'});
let state=initial();try{state={...state,...JSON.parse(localStorage.getItem(key)||'{}')}}catch(e){}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch(e){alert('مرورگر اجازه ذخیره پیشرفت را نمی‌دهد. از خروجی پشتیبان استفاده کنید.')}};
const $=s=>document.querySelector(s), getSub=id=>subjects.find(s=>s.id===id), byId=id=>questions.find(q=>q.id===id)||mockBank.find(q=>q.id===id);
const navs=[['home','⌂','داشبورد'],['plan','▦','برنامه'],['lessons','▤','درس‌نامه'],['flash','◇','فلش‌کارت'],['exams','◉','آزمون'],['mistakes','↺','اشتباهات'],['sources','⚙','منابع']];
let page='home',filter='all',lessonId=null,flashSubject='all',flashIndex=0,flashRevealed=false,flashDeck=[],quiz=null,quizSubject='all';
const totalMinutes=plan.flat().reduce((a,t)=>a+t[1],0), doneMinutes=()=>plan.reduce((sum,day,i)=>sum+day.reduce((a,t,j)=>a+(state.done[i+'-'+j]?t[1]:0),0),0);
const completedDays=()=>plan.filter((d,i)=>d.every((t,j)=>state.done[i+'-'+j])).length;
const wrongIds=()=>Object.entries(state.history).filter(([id,h])=>h.last==='wrong').map(([id])=>id).filter(byId);
function random(arr){let a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function dateTehran(d){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tehran',year:'numeric',month:'2-digit',day:'2-digit'}).format(d)}
function dayDiff(a,b){return Math.round((Date.parse(a+'T00:00:00Z')-Date.parse(b+'T00:00:00Z'))/86400000)}
function today(){const fmt=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tehran',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());return ['year','month','day'].map(x=>fmt.find(y=>y.type===x).value).join('-')}
function currentDay(){return Math.max(0,Math.min(16,dayDiff(today(),'2026-12-27')))}
const bar=(n,max=100)=>'<div class="bar"><div class="fill" style="width:'+Math.min(100,Math.max(0,n/max*100))+'%"></div></div>';
const title=(t,p='')=>'<div class="page-head"><div><h1>'+t+'</h1><p>'+p+'</p></div></div>';
const sourceTag=s=>'<span class="pill '+(refs[s]?.[2]==='رسمی'?'':'alt')+'">'+esc(refs[s]?.[2]||'تألیفی')+'</span>';
function sourceLink(s){const r=refs[s];return r[1]?'<a href="'+r[1]+'" target="_blank" rel="noopener">'+esc(r[0])+'</a>':esc(r[0])}
const taskName=id=>getSub(id)?.name||({mock:'آزمون جامع',review:'مرور اشتباهات و فلش‌کارت'}[id]);
function nav(){for(let el of [$('#nav'),$('#mobileNav')])el.innerHTML=navs.map(([id,ic,n])=>'<button class="nav-item '+(page===id?'active':'')+'" data-nav="'+id+'"><span class="nav-icon">'+ic+'</span><span>'+n+'</span></button>').join('');$('#crumb').textContent=navs.find(n=>n[0]===page)?.[2]||'درس‌نامه'}
function tasks(i){return plan[i].map(([id,min],j)=>'<div class="task '+(state.done[i+'-'+j]?'done':'')+'"><input class="check" type="checkbox" aria-label="تکمیل '+taskName(id)+'" data-task="'+i+'-'+j+'" '+(state.done[i+'-'+j]?'checked':'')+'><div><div class="task-name">'+taskName(id)+'</div><small>'+fa(min)+' دقیقه</small></div><button class="outline small" data-taskopen="'+id+'">مطالعه</button></div>').join('')}
function home(){let i=currentDay(),left=Math.max(0,dayDiff(state.exam,today())),total=questions.filter(q=>state.history[q.id]).length;return '<section class="hero"><div><div class="date">برنامه ۱۷ روزه · شروع ۶ دی ۱۴۰۵</div><h1>هر روز یک قدم به قبولی.</h1><p>تمرکز روی درس‌های پرضریب، یادگیری فعال و مرور اشتباهات. امروز فقط روی کار بعدی تمرکز کن.</p><button class="light" data-nav="plan">شروع برنامه امروز</button></div><div class="hero-left"><div class="count"><strong>'+fa(left)+'</strong><p>روز تا آزمون<br><span class="date">تاریخ هدف قابل تغییر در تنظیمات</span></p></div></div></section><div class="stats">'+[
['پیشرفت برنامه',fa(doneMinutes()/60)+' / ۶۳ ساعت',bar(doneMinutes(),totalMinutes)],
['روزهای تکمیل‌شده',fa(completedDays())+' / ۱۷',bar(completedDays(),17)],
['تست‌های تمرین‌شده',fa(total)+' / '+fa(questions.length),bar(total,questions.length)],
['نیاز به مرور',fa(wrongIds().length)+' سؤال','<small>بر اساس آخرین پاسخ</small>']
].map(([n,v,b])=>'<div class="stat"><small>'+n+'</small><div class="value">'+v+'</div>'+b+'</div>').join('')+'</div><div class="grid2"><section class="card"><div class="row section-title"><h2>کارهای امروز</h2><span class="pill">'+fa(i+6)+' دی · روز '+fa(i+1)+'</span></div>'+tasks(i)+'<div class="row" style="margin-top:14px"><small>هر کار را پس از انجام تیک بزن.</small><button class="outline small" data-nav="plan">کل برنامه</button></div></section><section class="card"><div class="row section-title"><h2>اولویت دروس تخصصی</h2><span class="pill">۷۰٪ آزمون</span></div>'+subjects.slice(0,5).sort((a,b)=>b.weight-a.weight).map(s=>'<div class="subject-line"><div>'+s.name+bar(s.weight,18)+'</div><b>'+fa(s.weight)+'٪</b></div>').join('')+'<button class="outline small" data-nav="lessons" style="margin-top:12px">همه ۱۳ درس</button></section></div><div class="grid2" style="margin-top:18px"><section class="card"><h2>از خودت آزمون بگیر</h2><p class="muted">تعیین سطح ۱۳ درس با نمره منفی و گزارش جداگانه هر درس.</p><button class="primary" data-start="diagnostic" style="margin-top:14px">آزمون تعیین سطح</button></section><section class="card"><h2>یادگیری فعال</h2><p class="muted">فلش‌کارت‌ها را مرور کن و پاسخ را قبل از دیدن توضیح به یاد بیاور.</p><button class="outline" data-nav="flash" style="margin-top:14px">مرور فلش‌کارت‌ها</button></section></div>'}
const ebookPages = {
  math:'۷ تا ۱۶۱؛ سؤال‌ها از ۸ و ۶۶، درس‌نامه از ۱۰۳',
  logic:'۱۶۲ تا ۳۲۴؛ سؤال‌ها از ۱۶۳ و ۲۹۳، درس‌نامه از ۳۱۰',
  computer:'۳۲۵ تا ۴۴۴؛ سؤال‌ها از ۳۲۶ و ۳۷۳، درس‌نامه از ۴۰۶',
  social:'۴۴۵ تا ۵۶۰؛ سؤال‌ها از ۴۴۶ و ۴۹۵، درس‌نامه از ۵۳۳',
  religion:'۵۶۱ تا ۷۵۳؛ بخش دوم سؤال‌ها از ۶۲۸، درس‌نامه از ۶۸۳',
  persian:'۷۵۴ تا ۹۷۵؛ سؤال‌ها از ۷۵۵ و ۸۱۴، درس‌نامه از ۸۶۵',
  english:'از ۹۷۶؛ سؤال‌ها از ۹۷۷ و ۱۰۲۲، درس‌نامه از ۱۰۴۳'
};
function ebookGuide(){
  const rows=Object.entries(ebookPages).map(([id,pages])=>'<tr><td>'+getSub(id).name+'</td><td>'+pages+'</td></tr>').join('');
  return '<section class="card" style="margin-bottom:16px"><span class="pill alt">منبع تکمیلی عمومی</span><h2>کتاب درس‌نامه و سؤالات ای‌استخدام</h2><p>شماره‌ها مربوط به نسخه شخصی ۱۰۸۷ صفحه‌ای کتاب هستند. این هفت درس مجموعاً ۲۵٪ آزمون کتبی را تشکیل می‌دهند. تاریخ ساخت فایل ۲۰۱۹ است؛ پاسخ‌های وابسته به تاریخ یا قوانین را با منبع روز تطبیق بده.</p><details><summary>فهرست صفحه‌های هفت درس</summary><div class="table-wrap"><table class="table"><thead><tr><th>درس</th><th>صفحه کتاب</th></tr></thead><tbody>'+rows+'</tbody></table></div></details><p>ناشر در کنار بعضی سؤال‌ها نام آزمون و سال را آورده است؛ از جمله فراگیر دوم ۱۳۹۴ در صفحه ۱۶۳ و بانک صادرات ۱۳۹۴ در صفحه ۲۹۳. پاسخ‌های تشریحی را تیم آموزشی ناشر نوشته است.</p></section>';
}
function ebookSession(){
  return '<details class="card daily"><summary><b>تمرین عمومی با کتاب ای‌استخدام</b><span class="pill">۳۵ دقیقه</span></summary><p>این تمرین را در زمان عمومی‌های برنامه انجام بده. از نسخه شخصی کتاب، ۱۰ سؤال ریاضی از صفحه ۸، ۱۰ سؤال هوش از صفحه ۱۶۳ و ۵ سؤال فارسی از صفحه ۷۵۵ انتخاب کن. پاسخ تشریحی زیر سؤال را تا پایان بپوشان.</p><p>کنار هر پاسخ میزان اطمینانت را ثبت کن. در پایان، پاسخ‌های غلط و درست‌های حدسی را مرور کن و مبحثی را که بیشترین خطا داشته برای جلسه بعد انتخاب کن.</p><label><input type="checkbox" class="check" data-bookdone '+(state.bookDone?'checked':'')+'> تمرین و تحلیل پاسخ‌ها را انجام دادم</label></details>';
}

function showPlan(){return title('برنامه ۱۷ روزه','۶ تا ۲۲ دی · ۶۳ ساعت مطالعه خالص')+ebookSession()+'<div class="card"><div class="row"><b>'+fa(doneMinutes()/60)+' ساعت از ۶۳ ساعت</b><span>'+fa(doneMinutes()/totalMinutes*100)+'٪</span></div>'+bar(doneMinutes(),totalMinutes)+'</div><div style="margin-top:16px">'+plan.map((d,i)=>'<details class="card daily" '+(i===currentDay()?'open':'')+'><summary><div><b>'+fa(i+6)+' دی</b> <span class="muted">روز '+fa(i+1)+'</span> '+(i===currentDay()?'<span class="pill">امروز</span>':'')+'</div><div><span class="muted">'+fa(d.filter((_,j)=>state.done[i+'-'+j]).length)+' از '+fa(d.length)+' کار</span> · '+fa(d.reduce((a,t)=>a+t[1],0)/60)+' ساعت</div></summary>'+tasks(i)+'</details>').join('')+'</div>'}
function lessons(){if(lessonId){let s=getSub(lessonId);return '<div class="lesson"><button class="outline small" data-backlesson>بازگشت به درس‌ها</button><div class="page-head" style="margin-top:16px"><div><div class="horizontal">'+sourceTag(s.source)+'<span class="pill gray">ضریب رسمی '+fa(s.weight)+'٪</span></div><h1>'+s.name+'</h1><p>'+s.intro+'</p></div></div>'+readingCard(s.id)+(ebookPages[s.id]?'<section class="card"><h3>تمرین با کتاب ای‌استخدام</h3><p>صفحات '+ebookPages[s.id]+'</p></section>':'')+s.chunks.map(([t,p])=>'<section class="card"><h3>'+t+'</h3><p>'+p+'</p></section>').join('')+'<section class="card"><h3>مرور نکات کلیدی</h3>'+questions.filter(q=>q.subject===s.id).map(q=>'<details class="task"><summary>'+esc(q.q)+'</summary><b>'+esc(q.answer)+'</b><p>'+esc(q.why)+'</p></details>').join('')+'</section><div class="note">این درس‌نامه جمع‌بندی آموزشی است. '+sourceLink(s.source)+(s.id==='hit'?' · '+sourceLink('fhir'):'')+'؛ متن دفترچه فقط عنوان و وزن را مشخص کرده است.</div><div class="actions"><button class="primary" data-read="'+s.id+'">'+(state.read[s.id]?'خوانده شد ✓':'علامت‌گذاری مطالعه شد')+'</button><button class="outline" data-practice="'+s.id+'">تمرین این درس</button><button class="outline" data-flashsubject="'+s.id+'">فلش‌کارت</button></div></div>'}
return title('درس‌نامه','خلاصه آموزشی، نکات کلیدی و دسترسی به منابع')+'<div class="filters">'+[['all','همه ۱۳ درس'],['special','تخصصی'],['general','عمومی']].map(([k,n])=>'<button class="filter '+(filter===k?'active':'')+'" data-filter="'+k+'">'+n+'</button>').join('')+'</div><div class="cards">'+subjects.filter((s,i)=>filter==='all'||(filter==='special'?i<5:i>=5)).map(s=>'<article class="card subject-card"><div class="row"><div class="subject-icon">'+s.icon+'</div><span class="pill">'+fa(s.weight)+'٪</span></div><h3>'+s.name+'</h3><small>'+fa(questions.filter(q=>q.subject===s.id).length)+' نکته و تست · '+(state.read[s.id]?'مطالعه شد ✓':'آماده مطالعه')+'</small>'+sourceTag(s.source)+'<button class="outline" data-lesson="'+s.id+'">باز کردن درس</button></article>').join('')+'</div>'}
function subjectSelect(id,value){return '<select id="'+id+'"><option value="all" '+(value==='all'?'selected':'')+'>همه درس‌ها</option>'+subjects.map(s=>'<option value="'+s.id+'" '+(value===s.id?'selected':'')+'>'+s.name+'</option>').join('')+'</select>'}
function makeDeck(){flashDeck=questions.filter(q=>flashSubject==='all'||q.subject===flashSubject).sort((a,b)=>Number(!!state.mastered[a.id])-Number(!!state.mastered[b.id]));flashIndex=0;flashRevealed=false}
function flash(){if(!flashDeck.length)makeDeck();const q=flashDeck[flashIndex%flashDeck.length],m=flashDeck.filter(x=>state.mastered[x.id]).length;return title('فلش‌کارت','ابتدا پاسخ را به خاطر بیاور، سپس کارت را برگردان.')+'<div class="quiz"><div class="card"><label class="label" for="flashSelect">درس</label>'+subjectSelect('flashSelect',flashSubject)+'<div class="row" style="margin-top:12px"><small>'+fa(flashIndex+1)+' از '+fa(flashDeck.length)+'</small><span class="pill">'+fa(m)+' کارت مسلط</span></div>'+bar(m,flashDeck.length)+'</div><button class="flash" data-reveal style="width:100%;color:var(--ink)"><div><small>'+getSub(q.subject).name+' · '+(flashRevealed?'پاسخ':'روی کارت بزن تا پاسخ را ببینی')+'</small><br><strong>'+esc(flashRevealed?q.answer:q.q)+'</strong>'+(flashRevealed?'<p>'+esc(q.why)+'</p>':'')+'</div></button><div class="row"><button class="outline" data-flashprev>قبلی</button><button class="outline" data-flashnext>بعدی</button></div>'+(flashRevealed?'<div class="actions"><button class="outline" data-master="no">نیاز به مرور</button><button class="primary" data-master="yes">بلدم ✓</button></div>':'')+'</div>'}
function pickWeighted(){return [...mockBank]}
function startQuiz(mode,id='all',bank=questions){let pool=bank.filter(q=>id==='all'||q.subject===id),qs=mode==='diagnostic'?subjects.flatMap(s=>random(questions.filter(q=>q.subject===s.id)).slice(0,2)):mode==='mock'?pickWeighted():mode==='wrong'?random(wrongIds().map(byId)):random(pool).slice(0,Math.min(20,pool.length));if(!qs.length){alert('هنوز سؤالی برای مرور وجود ندارد.');return}quiz={mode,qs:random(qs).map(q=>({...q,options:random(q.options)})),at:0,answers:{},checked:{},finished:false,started:Date.now()};page='exams';render();scrollTop()}
function result(){let grouped=subjects.map(s=>{let qs=quiz.qs.filter(q=>q.subject===s.id),c=qs.filter(q=>quiz.answers[q.id]===q.answer).length,w=qs.filter(q=>quiz.answers[q.id]&&quiz.answers[q.id]!==q.answer).length;return {s,n:qs.length,c,w,blank:qs.length-c-w,score:qs.length?(c-w/3)/qs.length*100:null}}).filter(x=>x.n);let c=grouped.reduce((a,x)=>a+x.c,0),w=grouped.reduce((a,x)=>a+x.w,0),n=quiz.qs.length,raw=(c-w/3)/n*100,weighted=grouped.length===13?grouped.reduce((a,x)=>a+x.score*x.s.weight/100,0):null;return {grouped,c,w,n,raw,weighted}}
function finish(){if(quiz.finished)return;quiz.qs.forEach(q=>{const a=quiz.answers[q.id];if(a)state.history[q.id]={last:a===q.answer?'right':'wrong',answer:a,at:Date.now()}});quiz.finished=true;const r=result();state.results.unshift({mode:quiz.mode,date:new Date().toISOString(),score:r.weighted??r.raw,n:r.n});save();render();scrollTop()}
function exams(){if(!quiz)return title('مرکز آزمون','تست تألیفی با نمره منفی یک‌سوم؛ مطابق قاعده دفترچه')+'<div class="grid2"><section class="card"><div class="pill">۲ سؤال از هر درس · ۲۶ سؤال</div><h2>آزمون تعیین سطح</h2><p class="muted">پیش از شروع برنامه، نقاط ضعف و قوت خود را مشخص کن.</p><button class="primary" data-start="diagnostic" style="margin-top:16px">شروع تعیین سطح</button></section><section class="card"><div class="pill">۲۶ سؤال اختصاصی · نمره با ضرایب رسمی</div><h2>آزمون جامع شبیه‌سازی</h2><p class="muted">این فرم شامل هر ۱۳ درس است. سؤال‌ها تا اولین آزمون جامع در تمرین و فلش‌کارت نمایش داده نمی‌شوند. دفعات بعد همین فرم با ترتیب تازه تکرار می‌شود.</p><button class="primary" data-start="mock" style="margin-top:16px">شروع آزمون جامع</button></section><section class="card"><h2>بانک تست موضوعی</h2><label class="label" for="quizSelect">انتخاب درس</label>'+subjectSelect('quizSelect',quizSubject)+'<div style="margin-top:14px"><button class="primary" data-start="practice">تمرین تصادفی (تا ۲۰ سؤال)</button></div></section><section class="card"><h2>سوابق آزمون</h2>'+(state.results.length?state.results.slice(0,5).map(r=>'<div class="task"><div>'+({diagnostic:'تعیین سطح',mock:'جامع',practice:'تمرین',wrong:'مرور'}[r.mode])+' <small>'+fa(r.n)+' سؤال</small></div><b>'+fa(r.score)+'٪</b></div>').join(''):'<p class="muted">هنوز آزمونی ثبت نشده است.</p>')+'</section></div><div class="note">نمره تمرینی = (درست − غلط÷۳) ÷ تعداد کل ×۱۰۰. نمرات واقعی ممکن است با تراز و ضوابط سازمان متفاوت باشند.</div>';
if(quiz.finished){const r=result();return title('گزارش آزمون','پاسخ‌های اشتباه برای مرور ذخیره شدند.')+'<div class="quiz"><div class="card" style="text-align:center"><small>'+(r.weighted!==null?'نمره وزنی تمرینی':'نمره خام تمرینی')+'</small><div class="score">'+fa(r.weighted??r.raw)+'٪</div><div class="horizontal" style="justify-content:center"><span class="pill">'+fa(r.c)+' درست</span><span class="pill alt">'+fa(r.w)+' غلط</span><span class="pill gray">'+fa(r.n-r.c-r.w)+' بی‌پاسخ</span></div><small>نمره خام: '+fa(r.raw)+'٪ · بدون تراز رسمی</small></div><div class="card" style="margin-top:14px"><h2>عملکرد درس‌به‌درس</h2><div class="table-wrap"><table class="table"><thead><tr><th>درس</th><th>درست</th><th>غلط</th><th>بدون پاسخ</th><th>نمره</th></tr></thead><tbody>'+r.grouped.map(x=>'<tr><td>'+x.s.name+'</td><td>'+fa(x.c)+'</td><td>'+fa(x.w)+'</td><td>'+fa(x.blank)+'</td><td>'+fa(x.score)+'٪</td></tr>').join('')+'</tbody></table></div></div><div class="card" style="margin-top:14px"><h2>پاسخ‌نامه تشریحی</h2>'+quiz.qs.map(q=>'<details class="task"><summary>'+(!quiz.answers[q.id]?'○':quiz.answers[q.id]===q.answer?'✓':'×')+' '+esc(q.q)+'</summary><p>پاسخ شما: '+esc(quiz.answers[q.id]||'بی‌پاسخ')+'</p><b>پاسخ صحیح: '+esc(q.answer)+'</b><p>'+esc(q.why)+'</p><small>'+sourceLink(q.source)+'</small></details>').join('')+'</div><div class="actions"><button class="primary" data-nav="mistakes">مرور اشتباهات</button><button class="outline" data-newquiz>آزمون جدید</button></div></div>'}
let q=quiz.qs[quiz.at],ans=quiz.answers[q.id],checked=quiz.checked[q.id],practice=['practice','wrong'].includes(quiz.mode);return '<div class="quiz"><div class="row"><button class="outline small" data-quit>خروج از آزمون</button><span class="pill">'+({diagnostic:'تعیین سطح',mock:'جامع',practice:'تمرین',wrong:'مرور اشتباهات'}[quiz.mode])+'</span></div><section class="card" style="margin-top:14px"><div class="row"><small>سؤال '+fa(quiz.at+1)+' از '+fa(quiz.qs.length)+'</small><small>'+fa(Object.keys(quiz.answers).length)+' پاسخ داده شده</small></div>'+bar(quiz.at+1,quiz.qs.length)+'<div class="horizontal" style="margin-top:18px"><span class="pill gray">'+getSub(q.subject).name+'</span>'+sourceTag(q.source)+'</div><h2 class="question">'+esc(q.q)+'</h2><div class="options">'+q.options.map((o,i)=>'<button class="option '+(ans===o?'selected ':'')+(checked?o===q.answer?'correct':ans===o?'wrong':'':'')+'" data-answer="'+i+'" '+(checked?'disabled':'')+'><span class="letter">'+fa(i+1)+'</span>'+esc(o)+'</button>').join('')+'</div>'+(checked?'<div class="feedback '+(ans!==q.answer?'bad':'')+'"><b>'+(ans===q.answer?'پاسخ درست!':'پاسخ صحیح: '+esc(q.answer))+'</b><p>'+esc(q.why)+'</p><small>'+sourceLink(q.source)+'</small></div>':'')+'<div class="quiz-nav"><button class="outline" data-prev '+(quiz.at===0?'disabled':'')+'>قبلی</button>'+(practice&&!checked&&ans?'<button class="primary" data-check>بررسی پاسخ</button>':'<button class="outline" data-skip '+(checked?'disabled':'')+'>بدون پاسخ</button>')+'<button class="primary" data-next>'+(quiz.at===quiz.qs.length-1?'پایان آزمون':'سؤال بعدی')+'</button></div></section><div class="actions"><button class="outline small" data-finish>تحویل آزمون و دریافت نتیجه</button></div></div>'}
function mistakes(){const ids=wrongIds();return title('دفترچه اشتباهات','تمرکز روی سؤال‌هایی که در آخرین تلاش اشتباه پاسخ داده‌ای.')+(ids.length?'<div class="card"><div class="row"><h2>'+fa(ids.length)+' سؤال نیازمند مرور</h2><button class="primary" data-start="wrong">تمرین مجدد</button></div>'+ids.map(id=>{const q=byId(id);return '<details class="task"><summary>'+esc(q.q)+' <span class="pill gray">'+getSub(q.subject).name+'</span></summary><p>پاسخ قبلی: '+esc(state.history[id].answer)+'</p><b>صحیح: '+esc(q.answer)+'</b><p>'+esc(q.why)+'</p><small>'+sourceLink(q.source)+'</small></details>'}).join('')+'</div>':'<div class="card empty"><div class="big">✓</div><h2>هیچ اشتباه ثبت‌شده‌ای نیست</h2><p class="muted">آزمون بده تا سؤال‌های اشتباه اینجا ظاهر شوند.</p><button class="primary" data-nav="exams" style="margin-top:15px">رفتن به آزمون</button></div>')}
function sources(){return title('منابع و تنظیمات','رسمی، مرجع تکمیلی و محتوای تمرینی را از هم جدا نگه دار.')+readingGuide()+ebookGuide()+'<div class="card"><h2>منابع رسمی</h2><p class="muted">سرفصل و ضرایب: صفحات ۹ و ۲۱ دفترچه؛ قاعده نمره منفی: صفحه ۹. تاریخ هدف پیش‌فرض اولین روز بازه ۲۳ تا ۲۵ دی است.</p><div class="source-list" style="margin-top:12px">'+['booklet','org','guide'].map(s=>'<div class="task source-item"><span class="pill">رسمی</span><div><h3>'+sourceLink(s)+'</h3></div></div>').join('')+'</div></div><div class="card" style="margin-top:14px"><h2>آرشیو آزمون‌های گذشته</h2><p><a href="https://t.me/s/Iranestekhdam_ir/20211" target="_blank" rel="noopener">فروردین ۱۴۰۳ · سازمان تأمین اجتماعی · ایران استخدام</a></p><p>به گفته ناشر، بخش‌هایی از عمومی و تخصصی کارشناس امور بیمه‌ای را داوطلبان ارسال کرده‌اند. برای تمرین عمومی استفاده کن. اصالت دفترچه تخصصی سرپایی و کلید رسمی آن احراز نشده است.</p><p><a href="https://irantahsil.org/wp-content/uploads/2022/09/Social-Security-Organization-employment-test-registration-book-1401.pdf#page=16" target="_blank" rel="noopener">۱۴۰۱ · سازمان تأمین اجتماعی · دفترچه راهنما، کارشناس پذیرش و اطلاعات</a></p><p>برای مقایسه سرفصل‌ها؛ این فایل راهنمای ثبت‌نام است. آگهی‌های «شرکت کار و تأمین» به استخدام کارفرمای دیگری مربوط می‌شوند. سؤال‌های داخل برنامه تألیفی‌اند.</p></div><div class="card" style="margin-top:14px"><h2>مراجع تخصصی پیشنهادی</h2><p class="muted">این منابع معتبر آموزشی‌اند، اما به عنوان کتاب رسمی آزمون اعلام نشده‌اند. برای مطالب حقوقی متن کامل قانون و اصلاحات را بررسی کن.</p>'+['who','med','onc','fhir','law'].map(s=>'<div class="task source-item"><span class="pill alt">تکمیلی</span><div><h3>'+sourceLink(s)+'</h3><small>'+({who:'مدارک پزشکی و بایگانی',med:'ریشه، پیشوند و پسوندهای پزشکی',onc:'پرونده و سامانه‌های اطلاعات سلامت',fhir:'استاندارد تبادل اطلاعات سلامت',law:'متن قانون؛ بازنشر غیررسمی'}[s])+'</small></div></div>').join('')+'<div class="note">تمام تست‌ها و فلش‌کارت‌ها تألیفی هستند. مطالب عمومی و بعضی نکات تخصصی (مانند DICOM و امنیت) مرور پیشنهادی‌اند؛ همه نکات یا مواد قانونی در این نسخه پوشش کامل ندارند.</div></div><div class="card" style="margin-top:14px"><h2>تاریخ آزمون و پیشرفت</h2><label for="examDate" class="label">تاریخ آزمون (میلادی؛ بعد از دریافت کارت تنظیم کن)</label><div class="date-control"><input type="date" id="examDate" value="'+esc(state.exam)+'"><button class="outline" data-setdate>ذخیره تاریخ</button></div><p class="muted" style="margin-top:15px">پیشرفت در حافظه همین مرورگر ذخیره می‌شود؛ برای انتقال به دستگاه دیگر خروجی پشتیبان بگیر.</p><div class="actions"><button class="outline" data-export>خروجی پشتیبان</button><button class="outline" data-import>ورود پشتیبان</button><input id="importFile" type="file" accept=".json,application/json" hidden><button class="danger" data-reset>پاک کردن پیشرفت</button></div></div>'}
function scrollTop(){window.scrollTo({top:0,behavior:'instant'})}
function render(){nav();$('#app').innerHTML=({home,plan:showPlan,lessons,flash,exams,mistakes,sources}[page]||home)()}
function go(p){if(page==='exams'&&quiz&&!quiz.finished&&p!=='exams'&&!confirm('آزمون در جریان است. خروج، پاسخ‌های ثبت‌نشده را از بین می‌برد. ادامه می‌دهی؟'))return;if(page==='exams'&&p!=='exams')quiz=null;page=p;if(p==='lessons')lessonId=null;render();scrollTop()}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let d=b.dataset;
if(d.nav)return go(d.nav);
if(d.filter){filter=d.filter;render()}
if(d.lesson){lessonId=d.lesson;render();scrollTop()}
if('backlesson'in d){lessonId=null;render();scrollTop()}
if(d.read){state.read[d.read]=true;save();render()}
if(d.taskopen){if(d.taskopen==='review')go('mistakes');else if(d.taskopen==='mock')startQuiz('mock');else{page='lessons';lessonId=d.taskopen;render();scrollTop()}}
if(d.reading) {
  const selected = reviewItems.filter(item => {
    const specialist = subjects.slice(0,5).some(s => s.id === item.subject);
    if (d.reading === 'special') return specialist;
    if (d.reading === 'public') return !specialist;
    return item.subject === d.reading;
  });
  startQuiz('practice', 'all', selected);
}
if(d.practice)startQuiz('practice',d.practice);
if(d.flashsubject){flashSubject=d.flashsubject;makeDeck();go('flash')}
if('reveal'in d){flashRevealed=!flashRevealed;render()}
if('flashnext'in d){flashIndex=(flashIndex+1)%flashDeck.length;flashRevealed=false;render()}
if('flashprev'in d){flashIndex=(flashIndex-1+flashDeck.length)%flashDeck.length;flashRevealed=false;render()}
if(d.master){state.mastered[flashDeck[flashIndex].id]=d.master==='yes';save();flashIndex=(flashIndex+1)%flashDeck.length;flashRevealed=false;render()}
if(d.start)startQuiz(d.start,d.start==='practice'?quizSubject:'all');
if('answer'in d){let q=quiz.qs[quiz.at];if(!quiz.checked[q.id])quiz.answers[q.id]=q.options[Number(d.answer)];render()}
if('check'in d){quiz.checked[quiz.qs[quiz.at].id]=true;render()}
if('prev'in d){quiz.at=Math.max(0,quiz.at-1);render()}
if('skip'in d){const q=quiz.qs[quiz.at];if(!quiz.checked[q.id])delete quiz.answers[q.id];if(quiz.at===quiz.qs.length-1)finish();else{quiz.at++;render()}}
if('next'in d){if(quiz.at===quiz.qs.length-1)finish();else{quiz.at++;render()}}
if('finish'in d&&confirm('آزمون تحویل داده شود؟'))finish();
if('newquiz'in d){quiz=null;render();scrollTop()}
if('quit'in d&&confirm('از این آزمون خارج شوی؟ پاسخ‌ها ذخیره نمی‌شوند.')){quiz=null;render()}
if('setdate'in d){let v=$('#examDate').value;if(v){state.exam=v;save();alert('تاریخ ذخیره شد.')} }
if('export'in d){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.download='masir-tamin-progress.json';a.click();URL.revokeObjectURL(a.href)}
if('import'in d)$('#importFile').click();
if('reset'in d&&confirm('تمام پیشرفت این مرورگر پاک شود؟')){state=initial();save();render()}
});
document.addEventListener('change',async e=>{let t=e.target;if(t.hasAttribute('data-bookdone')){state.bookDone=t.checked;save()}if(t.dataset.task){state.done[t.dataset.task]=t.checked;save();const opened=[...document.querySelectorAll('.daily')].map(x=>x.open);render();document.querySelectorAll('.daily').forEach((x,i)=>x.open=opened[i]);}if(t.id==='flashSelect'){flashSubject=t.value;makeDeck();render()}if(t.id==='quizSelect')quizSubject=t.value;if(t.id==='importFile'&&t.files[0]){try{let x=JSON.parse(await t.files[0].text());if(!x||!x.done||!x.read||!x.history||!Array.isArray(x.results)||!/^\d{4}-\d{2}-\d{2}$/.test(x.exam))throw Error();if(confirm('پیشرفت فعلی با فایل جایگزین شود؟')){state={...initial(),...x};save();render()}}catch(e){alert('فایل پشتیبان نامعتبر است.')}}});
let remain=25*60,running=false,deadline=0;function tick(){if(running){remain=Math.max(0,Math.ceil((deadline-Date.now())/1000));if(!remain){running=false;$('#timerToggle').textContent='شروع';alert('جلسه تمرکز تمام شد. چند دقیقه استراحت کن.')}}$('#clock').textContent=fa(Math.floor(remain/60)).padStart(2,'۰')+':'+fa(remain%60).padStart(2,'۰')}
$('#focusBtn').onclick=()=>$('#focusDialog').showModal();$('#closeFocus').onclick=()=>$('#focusDialog').close();$('#timerToggle').onclick=()=>{running=!running;if(running){if(!remain)remain=1500;deadline=Date.now()+remain*1000}$('#timerToggle').textContent=running?'توقف':'شروع';tick()};$('#timerReset').onclick=()=>{running=false;remain=1500;$('#timerToggle').textContent='شروع';tick()};setInterval(tick,250);
render();
