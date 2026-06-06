// content-loader.js - نسخه نهایی و کامل

// تابع بارگذاری محتوا از XML
// content-loader.js - فایل کامل و مستقل

// تابع بارگذاری محتوا از XML
// تابع شروع شبیه‌ساز
// تابع بارگذاری محتوا از XML (با callback)
// در ابتدای فایل content-loader.js اضافه کنید:
window.stepNames = [];
window.stepDetailsArray = [];
window.currentTextualStep = 0;
const stepNamesFromXML = [];

// film 
// دیتابیس ویدیوهای مرتبط
const relatedVideos = [
    {
        id: 1,
        title: "آشنایی با تراکنش VA41 در SAP",
        src: "images/film.mp4",
        thumbnail: "images/thumb1.jpg",
        duration: "12:30",
        description: "آموزش کامل تراکنش VA41 برای ثبت قراردادهای فروش"
    },
    {
        id: 2,
        title: "ثبت قرارداد عرضه عمومی - بخش دوم",
        src: "images/video2.mp4",
        thumbnail: "images/thumb2.jpg",
        duration: "08:45",
        description: "ادامه فرآیند ثبت قرارداد و نکات تکمیلی"
    },
    {
        id: 3,
        title: "قیمت‌گذاری در قراردادهای فروش",
        src: "images/video3.mp4",
        thumbnail: "images/thumb3.jpg",
        duration: "15:20",
        description: "آموزش تنظیم شرایط قیمت در قراردادها"
    },
    {
        id: 4,
        title: "صدور فاکتور فروش (VF01)",
        src: "images/video4.mp4",
        thumbnail: "images/thumb4.jpg",
        duration: "10:15",
        description: "فرآیند صدور فاکتور از روی قرارداد"
    },
    {
        id: 5,
        title: "مدیریت مشتریان در ماژول SD",
        src: "images/video5.mp4",
        thumbnail: "images/thumb5.jpg",
        duration: "18:00",
        description: "ثبت و مدیریت اطلاعات مشتریان"
    }
];



const sellerAgentList = ["", "کارگزاری آگاه", "کارگزاری بانک ملت", "کارگزاری تأمین سرمایه تمدن", "کارگزاری بانک صنعت و معدن", "کارگزاری بانک سپه", "کارگزاری سهم آشنا", "کارگزاری آرمان توسعه", "کارگزاری نوین آریا", "کارگزاری مهر اقتصاد", "کارگزاری بهاران", "کارگزاری حافظ", "کارگزاری اقتصاد بیدار", "کارگزاری مفید", "کارگزاری آسمان", "کارگزاری البرز"];
const materialList = ["", "AW402 - حلال 402", "AW401 - حلال 401", "Naphtha - نفتا", "Gasoline - بنزین", "Kerosene - نفت سفید", "Diesel - گازوئیل", "Fuel Oil - نفت کوره", "Bitumen - قیر", "LPG", "Sulfur", "Polymer", "Solvent", "Base Oil"];
const patternList = ["", "ZSD009 - الگوی استاندارد بورس", "ZSD010 - الگوی صادراتی", "ZSD011 - الگوی داخلی"];
const incotermsList = ["", "EXW", "FCA", "FAS", "FOB", "CFR", "CIF", "CPT", "CIP", "DPU", "DAP", "DDP"];
const paymentTermsList = ["", "فوری", "نقدی 3 روز", "نقدی 5 روز", "7 روز", "30 روز", "60 روز", "90 روز", "LC", "ضمانتنامه", "تهاتری"];
const paymentMethodList = ["", "پرداخت نقدی", "چک روز", "چک بلند مدت", "LC", "مانده مطالبات", "نقدی", "نقدی-اعتباری", "تنخواه", "ضمانتنامه", "تهاتری"];
const accAssmtGrpList = ["", "-", "دیداری", "دیداری 5 روز", "مدت دار", "مدت دار 5 روز"];
const meansList = ["", "فله", "خط لوله", "پالت", "کانتینر", "کارتن", "کپسول", "بشکه"];
const shippingTypeList = ["", "truck", "rail", "sea", "pipeline", "air", "land"];
const purchaseOrderTypeList = ["", "01 نقدی", "02 سلف", "03 کشف پریمیوم", "04 نسیه"];
const distChannelList = ["", "10 - داخلی", "20 - صادراتی", "30 - پخش"];
const divisionList = [
    "", "02 - فرآورده‌های ویژه (کانال 10)", "04 - خدمات (کانال 10)", "05 - ضایعات (کانال 10)", "06 - عمومی (کانال 10)",
    "02 - فرآورده‌های ویژه (کانال 20)", "03 - فرآورده اصلی (کانال 30)"
];
const contractTypeList = ["", "عرضه عمومی", "مزایده با ضمانت", "مزایده بدون ضمانت", "قرارداد خدمات", "قرارداد اجاره", "سهمیه تهاتری", "عرضه کشف پریمیوم", "عرضه پریمیوم"];
const salesGroupList = ["", "01 - حسابداری سفارشات", "02 - حسابداری فروش", "03 - دفاتر مالی", "04 - خزانه‌داری", "05 - حقوق و دستمزد"];

const fieldHelp = {
    contractType: "نوع قرارداد: با توجه به نوع قرارداد (نوع نامه عرضه)، یکی از انواع آن (عرضه عمومی، عرضه کشف پریمیوم، عرضه پریمیوم) انتخاب می‌گردد. برای این شبیه‌ساز حتماً باید 'عرضه عمومی' انتخاب شود",
    distChannel: "کانال توزیع: مشخص‌کننده شیوه توزیع کالا و خدمات است. چنانچه عرضه در رینگ داخلی بورس انجام شده باشد، کانال «داخلی» و در صورت عرضه در رینگ صادراتی، کانال «صادراتی» انتخاب می‌شود.",
    division: "بخش سازمانی (Division): این فیلد مشخص‌کننده دسته‌بندی محصولات از منظر فروش می‌باشد. بخش انتخاب‌شده باید با کانال توزیع در فیلد قبلی هماهنگ باشد. در عرضه‌های انجام‌شده در بورس کالا و انرژی ایران، دسته‌بندی مد نظر «فرآورده ویژه - کانال 10 یا 20» می‌باشد.",
    salesGroup: "گروه فروش (Sales Group): این فیلد اختیاری می‌باشد و کاربر می‌تواند با توجه به واحد اقدام‌کننده (مانند واحد حسابداری فروش، دفاتر مالی، خزانه‌داری و...) گزینه مناسب را از لیست انتخاب نماید. در صورت عدم انتخاب، سیستم با خللی مواجه نخواهد شد.", salesOrganization: " سازمان فروش -به صورت پيش فرض پالایشگاه نفت اصفهان (1000)از ليست انتخاب گردد",
    salesOffice: " دفتر فروش - با توجه به تمركز فروش در شرايط فعلي در پالايشگاه اصفهان دفتر مرکزی (1001) از ليست انتخاب گردد",
    soldTo: "تعیین طرف قرارداد (Sold-to Party): بر اساس نوع عرضه در بورس کالا یا بورس انرژی ایران و وفق توافقات انجام‌شده در قراردادهای عرضه عمومی، در صورت عرضه در بورس کالا، مشتری «بورس کالا» و در صورت عرضه در بورس انرژی، مشتری «بورس انرژی» انتخاب می‌گردد. درج دستی یا انتخاب از لیست امکان‌پذیر می‌باشد.",
    shipTo: "تحویل‌گیرنده (Ship-to Party): این فیلد جهت تعیین شخص یا سازمان تحویل‌گیرنده سفارش مورد استفاده قرار می‌گیرد. متعاقب انتخاب مشتری در فیلد Sold-to و فشردن کلید Enter، سیستم به‌طور خودکار همان مقدار را در این فیلد درج می‌نماید. شایان ذکر است برابر فرآیند جاری پالایشگاه و مفاد قراردادهای عرضه عمومی، تحویل‌گیرنده سفارش و مشتری یکسان می‌باشند؛ لذا ویرایش دستی این فیلد ضرورتی ندارد.", custReference: "مرجع مشتری (Cust. reference): این فیلد به منظور ثبت یک شناسه (کد یا متن) جهت رهگیری و پیگیری آتی قراردادهاي ثبت‌شده در سيستم در اختیار کاربر قرار گرفته است. وفق توافقات انجام‌پذیرفته، می‌بایست شماره قرارداد صادره از سوی بورس کالا یا بورس انرژی ایران در این فیلد درج گردد.",
    docDate: "این تاریخ در سیستم به‌عنوان تاریخ روز ایجاد قرارداد پر خواهد شد؛ لذا طبق توافق انجام‌شده، مقرر گردید که این تاریخ دقیقاً برابر با تاریخ عرضه در بورس باشد. بنابراین لازم است تاریخ مذکور طبق آن ویرایش شود.", validFrom: "تاريخ شروع اعتبار قرارداد مطابق با مفاد نامه عرضه از تاريخ عرضه شروع مي‌گردد؛ لذا لازم است تاريخ اعتبار را مطابق با آن تكميل نماييد.",
    validTo: "تاريخ پايان اعتبار قرارداد كه از مفاد قرارداد در نامه عرضه مي‌باشد. لازم به ذكر است تاريخ پايان اعتبار قرارداد به معناي پايان بارگيري تا آن تاريخ مي‌باشد؛ لذا بعد از اين تاريخ امكان بارگيري وجود ندارد.", currency: "منظور واحد پولی معامله با مشتری می‌باشد که به صورت پیش‌فرض از مستر دیتای مشتری که در BP تعریف شده است فراخوان می‌گردد. لذا بسته به نوع ارز معامله می‌توان آن را تغییر داد. این فیلد مستقیم بر كاندیشن‌های جدول قیمت تأثیرگذار می‌باشد.",
    priceListType: "در اين فيلد نوع رويه قيمت‌گذاري مشخص مي‌گردد. با توجه به اينكه رويه فعلي پالايشگاه جهت قيمت‌گذاري استفاده از قيمت‌هاي انجمن صنفي مي‌باشد، لازم است «انجمن صنفي» از ليست انتخاب گردد.", meansTransport: "در این فیلد باید نوع بسته بندي كالا (مانند فله، خط لوله، کانتینر و ...) مطابق با مفاد قرارداد مشخص گردد.",
    shippingType: "در اين فيلد بايد روش حمل كالا مطابق با مفاد قرارداد مشخص گردد", incoterms: "اینکوترمز (Incoterms): شرایط حمل و تحویل کالا را تعیین می‌نماید و مشخص‌کننده مسئولیت‌ها، هزینه‌ها و ریسک هر طرف تا نقطه تحویل است. مطابق با قرارداد عرضه عمومی در بورس، معمولاً «EXW (درب کارخانه)» انتخاب می‌شود.",
    incotermsLocation: "در این فیلد، اطلاعات تکمیلی مربوط به محل دقیق تحویل کالا باید درج گردد. در حال حاضر، این فیلد به‌صورت پیش‌فرض با عبارت «درب کارخانه» مقداردهی شده است. چنانچه مطابق با مفاد قرارداد، محل تحویل متفاوتی تعیین گردیده باشد، امکان ویرایش و اصلاح آن وجود دارد.",
    paymentTerms: "در این فیلد، شرایط پرداخت مطابق با مفاد قرارداد باید از لیست انتخاب گردد.",
    paymentMethod: "در این فیلد، نوع تسویه حساب متناسب با قرارداد باید از لیست موجود انتخاب گردد.",
    accAssmtGrp: "در صورتی که شرایط تسویه قرارداد از نوع LC (اعتبار اسنادی) باشد، این فیلد جهت تعیین بانک عامل و وصول اعتباری مورد استفاده قرار می‌گیرد. لطفاً گزینه متناسب با قرارداد را از لیست انتخاب نمایید.", sellerAgent: "در این فیلد، کارگزار معامله‌گر طرف فروشنده (پالایشگاه) در بورس، باید از لیست کارگزارانی که قبلاً در سیستم تعریف شده‌اند، انتخاب گردد.",
    purchaseOrderType: "در این فیلد، نوع معامله از لحاظ نحوه تسویه (نقدی، سلف، نسیه، کشف پریمیوم و ...) باید از لیست تعیین گردد.",
    yourReference: "این فیلد در اختیار کاربر جهت درج یک مرجع اختیاری می‌باشد. لازم به ذکر است، طبق توافق انجام‌شده و به دلیل اجرای موازی سیستم‌ها، می‌بایست شماره سند سیستم موازی در این فیلد درج گردد.", pattern: "منظور از کد الگو، همان نامه‌ای می‌باشد که اطلاعات عرضه جهت ارائه به بورس در آن ثبت شده است. این الگوها که برای هر کالا (material)  متفاوت می‌باشند، قبلاً در تراکنش ZSD009تعریف شده‌اند. در این فیلد، صرفاً الگوی مورد نظر انتخاب می‌گردد و سیستم بر اساس الگوی تعریف‌شده و همچنین اطلاعات قرارداد، نامه‌ای به بورس جهت ارسال ارائه می‌دهد. لازم به ذکر است، جهت دریافت نامه پس از ثبت قرارداد، می‌توان از تراکنش VA42 و مسیر Sales Document → Issue output to استفاده نمود.",
    material: "در صفحه اصلی قرارداد، مطابق با تصویر، می‌بایست كالا (Material) مورد نظر را از لیست انتخاب نموده و یا در صورت حفظ بودن کد آن، مستقیماً کد را وارد کنید. سپس چند بار کلید Enter را بزنید تا حاشیه‌های زردرنگ (که نشان‌دهنده فیلدهای تأیید نشده هستند) به طور کامل پاک شوند.",
    targetQty: "پس از تکمیل فیلد قبلی (کالا) و فشردن چند بار کلید Enter، نوع واحد کالا به طور خودکار مشخص می‌گردد. لذا در این فیلد، فقط کافی است مقدار هدف را وارد نمایید.",
    ZPR0: "قیمت پایه - اجباری",
    ZPR2: "اعشار قيمت پايه - به صورت مبلغ کل (نرخ واحد نیست)",
    ZVAT: "مالیات بر ارزش افزوده (درصد) - پیش‌فرض 10%",
    ZAVS: "VAT غير عملياتي (درصد) - بر اساس ZLOD+ZZLC محاسبه می‌شود",
    ZLOD: "هزینه بارگیری (اختیاری)",
    ZZLC: "سایر هزینه‌ها (اختیاری)",
    cond_ZPR0: "قیمت پایه محصول به ازای هر واحد کالا (نرخ واحد) می‌باشد. این مبلغ بر اساس نوع کالا و رویه قیمت‌گذاری تعیین می‌گردد. درج این فیلد الزامی است.",
    cond_ZVAT: "نرخ مالیات بر ارزش افزوده که به صورت درصد محاسبه می‌شود. مبنای محاسبه، جمع مبلغ (ZPR0 × مقدار) + ZPR2 می‌باشد. نرخ پیش‌فرض ۱۰ درصد است.",
    cond_ZAVS: "سایر عوارض که به صورت درصد محاسبه می‌شود. این عوارض فقط بر اساس مجموع ZLOD + ZZLC محاسبه می‌گردد. نرخ پیش‌فرض ۱۰ درصد است.",
    cond_ZPR2: "اعشار قیمت پایه، به صورت مبلغ کل (نه نرخ واحد) وارد می‌شود. این مبلغ به کل مبلغ پایه اضافه و سپس مبنای محاسبه مالیات قرار می‌گیرد. درج این فیلد اختیاری است.",
    cond_ZLOD: "هزینه بارگیری به ازای هر واحد کالا (نرخ واحد). در صورت وجود، این مبلغ به ازای کل مقدار کالا محاسبه و به جمع کل اضافه می‌شود. درج این فیلد اختیاری است.",
    cond_ZZLC: "سایر هزینه‌های جانبی که به صورت مبلغ کل (ثابت) وارد می‌شود. درج این فیلد اختیاری است.",
};




const xmlString = document.getElementById('moduleXmlData').innerHTML;
const parser = new DOMParser();
const xmlDoc = parser.parseFromString(xmlString, 'text/xml');


window.loadModuleContent = function (callback) {

    try {
        if (xmlDoc.querySelector('parsererror')) {
            console.error('خطا در ساختار XML');
            if (callback) callback(false);
            return false;
        }

        console.log('✅ XML با موفقیت parse شد');

        // ========== ساخت المان‌های شبیه‌ساز ==========
       // window.buildSimulatorLayout(xmlDoc);

        // ========== بقیه بخش‌های مقدمه ==========
        const subtitle = xmlDoc.querySelector('general subtitle')?.textContent;
        if (subtitle) {
            const el = document.getElementById('moduleSubtitle');
            if (el) el.innerHTML = subtitle;
        }

        const objectiveText = xmlDoc.querySelector('objective text')?.textContent;
        if (objectiveText) {
            const el = document.getElementById('objectiveText');
            if (el) el.innerHTML = `<strong style="color:#0f172a;">🎯 هدف فایل:</strong> ${objectiveText}`;
        }

        const mainDesc = xmlDoc.querySelector('general mainDescription')?.textContent;
        if (mainDesc) {
            const el = document.getElementById('mainDescription');
            if (el) el.innerHTML = `این فایل یک <strong>آموزش شبیه‌سازی شده</strong> برای ${mainDesc}`;
        }

        // لیست مخاطبان
        const audienceList = document.getElementById('audienceList');
        if (audienceList) {
            audienceList.innerHTML = '';
            xmlDoc.querySelectorAll('audience item').forEach(item => {
                const li = document.createElement('li');
                li.textContent = item.textContent;
                audienceList.appendChild(li);
            });
        }

        // لیست پیش‌نیازها
        const prereqList = document.getElementById('prerequisitesList');
        if (prereqList) {
            prereqList.innerHTML = '';
            xmlDoc.querySelectorAll('prerequisites item').forEach(item => {
                const li = document.createElement('li');
                li.textContent = item.textContent;
                prereqList.appendChild(li);
            });
        }

        // لیست ساختار فایل
        const structureList = document.getElementById('structureList');
        if (structureList) {
            structureList.innerHTML = '';
            xmlDoc.querySelectorAll('structure item').forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = item.innerHTML;
                structureList.appendChild(li);
            });
        }

        // ویژگی‌های خاص
        const featuresGrid = document.getElementById('featuresGrid');
        if (featuresGrid) {
            featuresGrid.innerHTML = '';
            xmlDoc.querySelectorAll('features item').forEach(item => {
                const div = document.createElement('div');
                div.style.cssText = 'color:#475569; font-size:0.9rem;';
                div.innerHTML = `✅ ${item.textContent}`;
                featuresGrid.appendChild(div);
            });
        }

        // زمان تقریبی
        const timeValue = xmlDoc.querySelector('timeEstimate')?.textContent;
        if (timeValue) {
            const el = document.getElementById('timeValue');
            if (el) el.textContent = timeValue;
        }

        // دستاورد نهایی
        const achievementValue = xmlDoc.querySelector('achievement')?.textContent;
        if (achievementValue) {
            const el = document.getElementById('achievementValue');
            if (el) el.textContent = achievementValue;
        }

        // گام‌های شبیه‌ساز
        // ========== ساخت stepNames از روی XML ==========
        const stepNamesFromXML = [];
        xmlDoc.querySelectorAll('simulator stepNames item').forEach(item => {
            stepNamesFromXML.push(item.textContent);
        });

        // ========== استخراج stepDetails از XML ==========
        // استخراج stepDetails با tips
        window.stepDetailsArray = [];
        xmlDoc.querySelectorAll('stepDetails step').forEach(stepNode => {
            const stepNumber = stepNode.getAttribute('number');
            const title = stepNode.querySelector('title')?.textContent || '';
            const description = stepNode.querySelector('description')?.textContent || '';

            // استخراج tips
            const tips = [];
            stepNode.querySelectorAll('tips item').forEach(tipNode => {
                tips.push(tipNode.textContent);
            });

            // استخراج images
            const images = [];
            stepNode.querySelectorAll('images image').forEach(imgNode => {
                images.push({
                    src: imgNode.getAttribute('src'),
                    caption: imgNode.getAttribute('caption') || ''
                });
            });

            window.stepDetailsArray.push({
                number: stepNumber,
                title,
                description,
                tips,  // <-- اضافه شد
                images
            });
        });
        console.log('✅ stepDetails:', window.stepDetailsArray.length);

        // مقداردهی متغیر سراسری stepNames
        if (typeof stepNames !== 'undefined') {
            stepNames.length = 0;
            stepNamesFromXML.forEach(name => stepNames.push(name));
        } else {
            // اگر متغیر stepNames تعریف نشده بود، تعریفش کن
            window.stepNames = [...stepNamesFromXML];
        }


        // اطلاعات لوگو
        const logoIcon = xmlDoc.querySelector('logoArea icon').textContent;
        const logotitle = xmlDoc.querySelector('logoArea title').textContent;
        const logoSubtitle = xmlDoc.querySelector('logoArea subtitle').textContent;

        const logoIconEl = document.querySelector('.logo-icon');
        if (logoIconEl) logoIconEl.textContent = logoIcon;

        const logoTitleEl = document.querySelector('.logo-area h1');
        if (logoTitleEl) logoTitleEl.textContent = logotitle;

        const logoSubtitleEl = document.querySelector('.logo-area p');
        if (logoSubtitleEl) logoSubtitleEl.textContent = logoSubtitle;


        //اطلاعات چك ليست ها 
        // ========== چک‌لیست نهایی ==========
        const checklistTitle = xmlDoc.querySelector('checklist title')?.textContent || '📋 چک‌لیست نهایی';
        const checklistItems = [];
        xmlDoc.querySelectorAll('checklist items item').forEach(item => {
            checklistItems.push(item.textContent);
        });

        const checklistSection = document.getElementById('checklist-section');
        if (checklistSection) {
            // ساخت HTML کامل چک‌لیست
            let checklistHTML = `
        <h2>${checklistTitle}</h2>
        <ul style="margin-right:30px; line-height:2;">
    `;

            checklistItems.forEach(item => {
                checklistHTML += `<li>${item}</li>`;
            });

            checklistHTML += `</ul>`;

            checklistSection.innerHTML = checklistHTML;

        }

        console.log('✅ چک‌لیست از XML ساخته شد');

        console.log('✅ محتوای XML با موفقیت بارگذاری شد');


        // بارگذاری بخش ویدیو
        loadVideoFromXML(xmlDoc);


        // فراخوانی callback بعد از اتمام کار
        if (callback) setTimeout(callback, 50);
        return true;

    } catch (error) {
        console.error('❌ خطا در بارگذاری XML:', error);
        if (callback) callback(false);
        return false;
    }
};


// ========== رندر بخش ویدیو از XML ==========
function renderVideoSection(xmlDoc) {
    const container = document.getElementById('videoContainer');
    if (!container) return;

    // خواندن اطلاعات از XML
    const mainVideoSrc = xmlDoc.querySelector('videoSection mainVideo src')?.textContent || 'images/film.mp4';
    const mainVideoTitle = xmlDoc.querySelector('videoSection mainVideo title')?.textContent || 'ویدیو آموزشی';
    const mainVideoDesc = xmlDoc.querySelector('videoSection mainVideo description')?.textContent || '';

    const views = xmlDoc.querySelector('videoSection stats views')?.textContent || '0';
    const likes = xmlDoc.querySelector('videoSection stats likes')?.textContent || '0';
    const dislikes = xmlDoc.querySelector('videoSection stats dislikes')?.textContent || '0';
    const date = xmlDoc.querySelector('videoSection stats date')?.textContent || '';

    // خواندن لینک‌های مرتبط
    const relatedLinks = [];
    xmlDoc.querySelectorAll('videoSection relatedLinks link').forEach(link => {
        relatedLinks.push({
            video: link.getAttribute('video'),
            title: link.getAttribute('title'),
            text: link.textContent
        });
    });

    // خواندن ویدیوهای پیشنهادی
    const suggestedVideos = [];
    xmlDoc.querySelectorAll('videoSection suggestedVideos video').forEach(video => {
        suggestedVideos.push({
            src: video.getAttribute('src'),
            title: video.getAttribute('title'),
            thumbnail: video.getAttribute('thumbnail'),
            duration: video.getAttribute('duration')
        });
    });

    // ساخت HTML
    let html = `
        <div class="video-main">
            <div class="video-player-wrapper">
                <video id="trainingVideo" class="video-player" controls preload="metadata">
                    <source src="${mainVideoSrc}" type="video/mp4">
                    مرورگر شما پشتیبانی نمی‌کند.
                </video>
            </div>
            <div class="video-info">
                <h3 id="videoTitle">${mainVideoTitle}</h3>
                <div class="video-stats">
                    <span id="viewCount"><i class="bi bi-eye"></i> <span id="viewCountNum">${views}</span> بازدید</span>
                    <span id="uploadDate"><i class="bi bi-calendar"></i> ${date}</span>
                </div>
                <div class="video-actions">
                    <button class="video-btn like-btn" id="likeBtn"><i class="bi bi-hand-thumbs-up"></i> لایک <span id="likeCountSpan">${likes}</span></button>
                    <button class="video-btn dislike-btn" id="dislikeBtn"><i class="bi bi-hand-thumbs-down"></i> دیسلایک <span id="dislikeCountSpan">${dislikes}</span></button>
                    <button class="video-btn share-btn" id="shareBtn"><i class="bi bi-share"></i> اشتراک‌گذاری</button>
                    <button class="video-btn download-btn" id="downloadVideoBtn"><i class="bi bi-download"></i> دانلود</button>
                </div>
                
                <!-- تگ‌های موضوعات مرتبط -->
                <div class="video-tags" id="videoTags">
                    <span class="tag">#SAP</span>
                    <span class="tag">#VA41</span>
                    <span class="tag">#قرارداد_عرضه_عمومی</span>
                    <span class="tag">#بورس_کالا</span>
                </div>
                
                <!-- لینک‌های آموزش مرتبط -->
                <div class="related-links" id="relatedLinks">
                    <strong>آموزش‌های مرتبط:</strong><br>
    `;

    relatedLinks.forEach(link => {
        html += `<span class="related-link" data-video="${link.video}" data-title="${link.title}">${link.text}</span>`;
    });

    html += `
                </div>
                <div class="video-description">
                    <p id="videoDesc">${mainVideoDesc}</p>
                </div>
            </div>
        </div>
        <div class="video-sidebar">
            <div class="related-header"><h4><i class="bi bi-collection-play"></i> ویدیوهای مرتبط</h4></div>
            <div class="related-list" id="relatedVideosList">
    `;

    suggestedVideos.forEach(video => {
        html += `
            <div class="related-item" data-video="${video.src}" data-title="${video.title}">
                <div class="related-thumb">
                    <img src="${video.thumbnail}" alt="${video.title}" onerror="this.src='https://placehold.co/120x68/1e293b/fbbf24?text=Video'">
                </div>
                <div class="related-info">
                    <div class="related-title">${video.title}</div>
                    <div class="related-duration"><i class="bi bi-clock"></i> ${video.duration}</div>
                </div>
            </div>
        `;
    });

    html += `
            </div>
        </div>
    `;

    container.innerHTML = html;

    // اتصال رویدادها
    attachVideoEvents();
}

// ========== اتصال رویدادهای ویدیو (فقط دانلود) ==========
function attachVideoEvents() {
    // دانلود ویدیو
    const downloadBtn = document.getElementById('downloadVideoBtn');
    const videoPlayer = document.getElementById('trainingVideo');

    if (downloadBtn && videoPlayer) {
        downloadBtn.onclick = () => {
            const a = document.createElement('a');
            a.href = videoPlayer.currentSrc || videoPlayer.src;
            a.download = '';
            a.click();
            showMessage('✅ دانلود ویدیو شروع شد');
        };
    }

    // لینک‌های مرتبط
    document.querySelectorAll('.related-link').forEach(link => {
        link.addEventListener('click', () => {
            const videoSrc = link.getAttribute('data-video');
            const videoTitle = link.getAttribute('data-title');
            if (videoSrc) changeVideo(videoSrc, videoTitle);
        });
    });

    // ویدیوهای پیشنهادی
    document.querySelectorAll('.related-item').forEach(item => {
        item.addEventListener('click', () => {
            const videoSrc = item.getAttribute('data-video');
            const videoTitle = item.getAttribute('data-title');
            if (videoSrc) changeVideo(videoSrc, videoTitle);
        });
    });
}


// ========== تغییر ویدیو ==========
function changeVideo(src, title) {
    const videoPlayer = document.getElementById('trainingVideo');
    const videoTitle = document.getElementById('videoTitle');

    if (videoPlayer) {
        videoPlayer.src = src;
        videoPlayer.load();
        videoPlayer.play().catch(e => console.log("پخش خودکار ممکن نیست", e));
    }

    if (videoTitle && title) videoTitle.textContent = title;
    showMessage(`در حال پخش: ${title}`);
}

function showMessage(msg) {
    const div = document.createElement('div');
    div.className = 'success-msg';
    div.innerHTML = `<i class="bi bi-check-circle"></i> ${msg}`;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3000);
}

// ========== نمایش پیام ==========
function showMessage(msg) {
    const div = document.createElement('div');
    div.className = 'success-msg';
    div.innerHTML = `<i class="bi bi-check-circle"></i> ${msg}`;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3000);
}


(function () {
    // اطمینان از وجود عناصر
    const downloadBtn = document.getElementById('downloadVideoBtn');
    const videoPlayer = document.getElementById('trainingVideo');


    // دانلود ویدیو
    if (downloadBtn && videoPlayer) {
        downloadBtn.onclick = () => {
            const a = document.createElement('a');
            a.href = videoPlayer.src;
            a.download = '';
            a.click();
        };
    }



    // اعمال تغییر ویدیو روی لینک‌های مرتبط (related-link)
    document.querySelectorAll('.related-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const videoSrc = link.getAttribute('data-video');
            const videoTitle = link.getAttribute('data-title');
            if (videoSrc) changeVideo(videoSrc, videoTitle);
        });
    });
    // اعمال تغییر ویدیو روی ویدیوهای پیشنهادی (related-item)
    document.querySelectorAll('.related-item').forEach(item => {
        item.addEventListener('click', () => {
            const videoSrc = item.getAttribute('data-video');
            const videoTitle = item.getAttribute('data-title');
            if (videoSrc) changeVideo(videoSrc, videoTitle);
        });
    });
})();
// ========== آپدیت splashScreen بعد از لود کامل صفحه ==========
document.addEventListener('DOMContentLoaded', function () {
    // صبر می‌کنیم تا XML هم بیاد (چون توی HTML هست)
    setTimeout(function () {
        const xmlString = document.getElementById('moduleXmlData')?.innerHTML;
        if (!xmlString) return;

        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlString, 'text/xml');

        if (xmlDoc.querySelector('parsererror')) return;

        // گرفتن مقادیر از XML
        const logo = xmlDoc.querySelector('splashScreen logo')?.textContent || '⛽';
        const title = xmlDoc.querySelector('splashScreen title')?.textContent || '📋 ثبت قرارداد عرضه عمومی داخلی';
        const description = xmlDoc.querySelector('splashScreen description')?.textContent || 'شبیه‌ساز تعاملی فرآیند فروش فرآورده‌های نفتی در بورس کالا / انرژی ایران';
        const features = xmlDoc.querySelector('splashScreen features')?.textContent || '✅ ۱۵ گام تخصصی | راهنمای هوشمند | تصاویر و فیلم | ذخیره خودکار | تمرین خودکار';
        const creditLabel = xmlDoc.querySelector('splashScreen creditLabel')?.textContent || '🎯 تهیه‌کننده';
        const creditOrg = xmlDoc.querySelector('splashScreen creditOrg')?.textContent || 'واحد فناوری اطلاعات و ارتباطات';
        const creditName = xmlDoc.querySelector('splashScreen creditName')?.textContent || 'محسن میرلوحی';

        // آپدیت المان‌ها
        const splashScreen = document.getElementById('splashScreen');
        if (splashScreen) {
            const logoEl = splashScreen.querySelector('.splash-logo');
            if (logoEl) logoEl.textContent = logo;

            const titleEl = splashScreen.querySelector('h2');
            if (titleEl) titleEl.innerHTML = title;

            const pEls = splashScreen.querySelectorAll('p');
            if (pEls[0]) pEls[0].textContent = description;
            if (pEls[1]) pEls[1].innerHTML = features;

            const labelEl = splashScreen.querySelector('.splash-credit-label');
            if (labelEl) labelEl.innerHTML = creditLabel;

            const orgEl = splashScreen.querySelector('.splash-credit-org');
            if (orgEl) orgEl.textContent = creditOrg;

            const nameEl = splashScreen.querySelector('.splash-hidden-name');
            if (nameEl) nameEl.textContent = creditName;

            console.log('✅ splashScreen از XML آپدیت شد');
        }
    }, 50); // تاخیر 50 میلی‌ثانیه برای اطمینان از وجود XML
});
// بقیه کدهای قبلی (startSimulator و ...) همینطور باقی می‌مانند

// ========== تابع شروع شبیه‌ساز (اصلاح شده) ==========
// ========== تابع شروع شبیه‌ساز (نسخه دوحالته) ==========
window.startSimulator = function () {
    const splashScreen = document.getElementById('splashScreen');
    const mainHeader = document.getElementById('mainHeader');
    const tabsWrapper = document.getElementById('tabsWrapper');
    const footer = document.getElementById('footer');

    if (splashScreen) splashScreen.style.display = 'none';
    if (mainHeader) mainHeader.style.display = 'flex';
    if (tabsWrapper) tabsWrapper.style.display = 'flex';
    if (footer) footer.style.display = 'block';

    // نمایش همه بخش‌ها به صورت عمودی (حالت اولیه)
    const allSections = document.querySelectorAll('.section-content');
    allSections.forEach(section => {
        section.style.display = 'block';
    });

    window.loadModuleContent(function (success) {
        if (success !== false) {
            console.log('✅ XML بارگذاری شد');

            // مقداردهی اولیه textual-section
            window.currentTextualStep = 0;
            if (typeof buildTextualSidebar === 'function') {
                buildTextualSidebar();
                renderTextualStep(0);
            }

            // تنظیم دکمه‌های قبلی/بعدی
            const prevBtn = document.getElementById('textualPrevBtn');
            const nextBtn = document.getElementById('textualNextBtn');

            if (prevBtn) {
                prevBtn.onclick = () => {
                    if (window.currentTextualStep > 0) {
                        window.currentTextualStep--;
                        renderTextualStep(window.currentTextualStep);
                        if (typeof renderTextualStep === 'function') renderTextualStep(window.currentTextualStep);
                        if (typeof buildTextualSidebar === 'function') buildTextualSidebar();
                    }
                };
            }

            if (nextBtn) {
                nextBtn.onclick = () => {
                    if (window.currentTextualStep < window.stepNames.length - 1) {
                        window.currentTextualStep++;
                        renderTextualStep(window.currentTextualStep);
                        if (typeof renderTextualStep === 'function') renderTextualStep(window.currentTextualStep);
                        if (typeof buildTextualSidebar === 'function') buildTextualSidebar();
                    }
                };
            }

            // تنظیم رویداد کلیک روی تب‌ها (حالت دوگانه)
            let lastActiveTab = null;
            const tabs = document.querySelectorAll('.tab-btn');

            tabs.forEach(btn => {
                btn.removeEventListener('click', window.tabClickHandler);

                window.tabClickHandler = function (e) {
                    const sectionId = this.getAttribute('data-section');
                    const targetSection = document.getElementById(sectionId);

                    // اگر روی تب فعال کلیک شده باشد، همه بخش‌ها را نشان بده
                    if (lastActiveTab === this) {
                        // بازگشت به حالت نمایش همه بخش‌ها
                        document.querySelectorAll('.section-content').forEach(section => {
                            section.style.display = 'block';
                        });
                        tabs.forEach(b => b.classList.remove('active'));
                        lastActiveTab = null;
                    }
                    // در غیر این صورت، فقط بخش مربوطه را نشان بده
                    else {
                        document.querySelectorAll('.section-content').forEach(section => {
                            section.style.display = 'none';
                        });
                        if (targetSection) targetSection.style.display = 'block';
                        tabs.forEach(b => b.classList.remove('active'));
                        this.classList.add('active');
                        lastActiveTab = this;
                    }
                };

                btn.addEventListener('click', window.tabClickHandler);
            });
        }
    });
};


// اتصال رویداد به دکمه بعد از لود کامل صفحه
document.addEventListener('DOMContentLoaded', function () {
    const startBtn = document.getElementById('startSimulatorDirectBtn');
    if (startBtn) {
        startBtn.onclick = window.startSimulator;
        console.log('✅ رویداد دکمه شروع متصل شد');
    }
    console.log('✅ رویداد دکمه شروع متصل شد');
});

// ========== داده قرارداد کامل ==========
let contractData = {
    id: null,
    general: {
        contractType: "",
        distChannel: "",
        division: "",
        salesGroup: "",
        salesOrganization: "",
        salesOffice: ""
    },
    parties: { soldTo: "", shipTo: "", custReference: "" },
    sales: { docDate: "", validFrom: "", validTo: "", currency: "IRR", priceListType: "" },
    shipping: { meansTransport: "", shippingType: "" },
    billing: { incoterms: "", incotermsLocation: "درب کارخانه", paymentTerms: "" },
    accounting: { paymentMethod: "", accAssmtGrp: "" },
    partner: { sellerAgent: "" },
    orderData: { purchaseOrderType: "", yourReference: "" },
    contractPattern: { pattern: "" },
    item: { material: "", targetQty: "" },
    conditions: { ZPR0: 0, ZPR2: 0, ZVAT: 10, ZAVS: 10, ZLOD: 0, ZZLC: 0 },
    saved: false,
    va41Confirmed: false
};
let currentWiz = 0;
let currentTextualStep = 0;
const totalWiz = 15;
let contractsDB = [];
let nextContractNumber = 5140000001;

function getUnitForMaterial(material) {
    return unitMap[material] || "L60";
}

function normalizePersianDate(dateStr) {
    if (!dateStr || dateStr.trim() === "") return "";
    let cleaned = dateStr.replace(/[^\d]/g, '');
    if (cleaned.length === 8) {
        let year = cleaned.substring(0, 4);
        let month = cleaned.substring(4, 6);
        let day = cleaned.substring(6, 8);
        return `${year}/${month}/${day}`;
    }
    let parts = dateStr.split('/');
    if (parts.length === 3) {
        let year = parts[0].padStart(4, '0');
        let month = parts[1].padStart(2, '0');
        let day = parts[2].padStart(2, '0');
        return `${year}/${month}/${day}`;
    }
    return dateStr;
}

function loadContractsFromLocal() {
    const saved = localStorage.getItem("sap_contracts_db_v3");
    if (saved) {
        try { contractsDB = JSON.parse(saved); } catch (e) { contractsDB = []; }
    }
    if (contractsDB.length === 0) {
        contractsDB = [];
        nextContractNumber = 5140000001;
    } else {
        let maxNum = 5140000000;
        contractsDB.forEach(c => { let num = parseInt(c.id); if (num > maxNum) maxNum = num; });
        nextContractNumber = maxNum + 1;
    }
    updateContractsList();
}

function saveContractsToLocal() {
    localStorage.setItem("sap_contracts_db_v3", JSON.stringify(contractsDB));
    updateContractsList();
}

function updateContractsList() {
    const container = document.getElementById('contractsList');
    if (!container) return;
    if (contractsDB.length === 0) {
        container.innerHTML = '<div style="text-align:center; color:#6b7280; padding:10px;">هیچ قراردادی ثبت نشده است</div>';
        return;
    }
    let html = '';
    contractsDB.forEach(contract => {
        html += `<div class="contract-item" data-id="${contract.id}">
                        <span class="contract-number">${contract.id}</span>
                        <span style="font-size:0.7rem;">${contract.item.material || 'بدون کالا'}</span>
                        <button class="delete-contract" data-id="${contract.id}">🗑️</button>
                    </div>`;
    });
    container.innerHTML = html;
    document.querySelectorAll('.contract-item').forEach(el => {
        el.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-contract')) return;
            const id = el.dataset.id;
            loadContractById(id);
        });
    });
    document.querySelectorAll('.delete-contract').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = btn.dataset.id;
            if (confirm(`آیا از حذف قرارداد ${id} اطمینان دارید؟`)) {
                contractsDB = contractsDB.filter(c => c.id != id);
                saveContractsToLocal();
                if (contractData.id == id) {
                    resetToNewContract();
                }
            }
        });
    });
}

function resetToNewContract() {
    contractData = {
        id: null,
        general: { contractType: "", distChannel: "", division: "", salesGroup: "", salesOrganization: "", salesOffice: "" },
        parties: { soldTo: "", shipTo: "", custReference: "" },
        sales: { docDate: getTodayPersian(), validFrom: "", validTo: "", currency: "IRR", priceListType: "" },
        shipping: { meansTransport: "", shippingType: "" },
        billing: { incoterms: "", incotermsLocation: "درب کارخانه", paymentTerms: "" },
        accounting: { paymentMethod: "", accAssmtGrp: "" },
        partner: { sellerAgent: "" },
        orderData: { purchaseOrderType: "", yourReference: "" },
        contractPattern: { pattern: "" },
        item: { material: "", targetQty: "" },
        conditions: { ZPR0: 0, ZPR2: 0, ZVAT: 10, ZAVS: 10, ZLOD: 0, ZZLC: 0 },
        saved: false,
        va41Confirmed: false
    };
    currentWiz = 0;
    saveToLocal();
    renderWizard();
    buildStepList();
    updateSummary();
    updateProgress();
}


function loadContractById(id) {
    const contract = contractsDB.find(c => c.id == id);
    if (contract) {
        contractData = JSON.parse(JSON.stringify(contract));
        contractData.id = contract.id;
        contractData.saved = true;
        currentWiz = 0;
        saveToLocal();
        renderWizard();
        buildStepList();
        updateSummary();
        updateProgress();
        document.getElementById('aiMsg').innerHTML = `✅ قرارداد ${id} بارگذاری شد. می‌توانید ویرایش کرده و دوباره ذخیره کنید.`;
    }
}

function saveFinalContract() {
    let errors = validateAll();
    if (errors.length > 0) {
        const saveMsgDiv = document.getElementById('saveMsg');
        if (saveMsgDiv) saveMsgDiv.innerHTML = '<div class="error-box">❌ خطا: ' + errors.map(e => e.msg).join(', ') + '</div>';
        return;
    }
    if (contractData.id) {
        const index = contractsDB.findIndex(c => c.id == contractData.id);
        if (index !== -1) {
            contractsDB[index] = JSON.parse(JSON.stringify(contractData));
            const saveMsgDiv = document.getElementById('saveMsg');
            if (saveMsgDiv) saveMsgDiv.innerHTML = `<div class="success-box">✅ قرارداد ${contractData.id} با موفقیت به‌روزرسانی شد.</div>`;
            alert(`قرارداد ${contractData.id} به‌روزرسانی شد.`);
        }
    } else {
        contractData.id = nextContractNumber.toString();
        nextContractNumber++;
        const newContract = JSON.parse(JSON.stringify(contractData));
        contractsDB.push(newContract);
        const saveMsgDiv = document.getElementById('saveMsg');
        if (saveMsgDiv) saveMsgDiv.innerHTML = `<div class="success-box">✅ قرارداد با شماره ${contractData.id} ثبت شد.</div>`;
        alert(`قرارداد عرضه عمومی با شماره ${contractData.id} ثبت شد.`);
    }
    contractData.saved = true;
    saveToLocal();
    saveContractsToLocal();
}

function getTodayPersian() {
    const today = new Date();
    const year = today.toLocaleDateString('fa-IR', { year: 'numeric' });
    const month = today.toLocaleDateString('fa-IR', { month: '2-digit' });
    const day = today.toLocaleDateString('fa-IR', { day: '2-digit' });
    return `${year}/${month}/${day}`;
}

function isValidPersianDate(dateStr) {
    if (!dateStr || dateStr.trim() === "") return false;
    const normalized = normalizePersianDate(dateStr);
    const regex = /^(\d{4})\/(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])$/;
    if (!regex.test(normalized)) return false;
    let [y, m, d] = normalized.split('/').map(Number);
    if (y < 1300 || y > 1500) return false;
    if (m === 2 && d > 29) return false;
    if ([1, 3, 5, 7, 8, 10, 12].includes(m) && d > 31) return false;
    if ([4, 6, 9, 11].includes(m) && d > 30) return false;
    return true;
}

function loadFromLocal() {
    const saved = localStorage.getItem("sap_contract_final_v6");
    if (saved) { try { Object.assign(contractData, JSON.parse(saved)); } catch (e) { } }
    const wiz = localStorage.getItem("sap_wiz_final_v6");
    if (wiz) currentWiz = parseInt(wiz);
    if (currentWiz >= totalWiz) currentWiz = 0;
    if (!contractData.sales.docDate) contractData.sales.docDate = getTodayPersian();
    updateLastSaveTime();
    loadContractsFromLocal();
}

function saveToLocal() {
    localStorage.setItem("sap_contract_final_v6", JSON.stringify(contractData));
    localStorage.setItem("sap_wiz_final_v6", currentWiz);
    localStorage.setItem("sap_last_save", Date.now().toString());
    updateLastSaveTime();
}

function updateLastSaveTime() {
    const ts = localStorage.getItem("sap_last_save");
    const el = document.getElementById("lastSaveTime");
    if (el && ts) { const date = new Date(parseInt(ts)); el.innerText = `آخرین ذخیره: ${date.toLocaleString('fa-IR')}`; }
    else if (el) el.innerText = "هنوز ذخیره‌ای نیست";
}

function clearAllData() {
    if (confirm("تمام داده‌های قرارداد پاک می‌شوند. آیا مطمئن هستید؟")) {
        resetToNewContract();
        document.getElementById('aiMsg').innerHTML = "همه داده‌ها پاک شد. از گام اول شروع کنید.";
    }
}

function updateProgress() {
    let totalRequired = 0;
    let completed = 0;

    let isEmpty = !contractData.general.contractType &&
        !contractData.general.distChannel &&
        !contractData.general.division &&
        !contractData.general.salesOrganization &&
        !contractData.general.salesOffice &&
        !contractData.parties.custReference &&
        !contractData.sales.validFrom &&
        !contractData.sales.validTo &&
        !contractData.item.material &&
        contractData.conditions.ZPR0 === 0;

    if (isEmpty) {
        const percentSpan = document.getElementById('circularPercent');
        const progElem = document.getElementById('progressPercent');
        if (percentSpan) percentSpan.innerText = '0%';
        if (progElem) progElem.innerText = 'پیشرفت الزامات: 0%';
        return;
    }

    const check = (condition) => { totalRequired++; if (condition) completed++; };

    check(contractData.general.contractType === "عرضه عمومی");
    check(contractData.general.distChannel !== "");
    check(contractData.general.division !== "");
    check(contractData.general.salesOrganization !== "");
    check(contractData.general.salesOffice !== "");
    check(contractData.parties.custReference !== "");
    check(contractData.sales.validFrom !== "" && isValidPersianDate(contractData.sales.validFrom));
    check(contractData.sales.validTo !== "" && isValidPersianDate(contractData.sales.validTo));
    check(contractData.sales.priceListType !== "");
    check(contractData.shipping.meansTransport !== "");
    check(contractData.shipping.shippingType !== "");
    check(contractData.billing.paymentTerms !== "");
    check(contractData.accounting.paymentMethod !== "");
    check(contractData.accounting.accAssmtGrp !== "");
    check(contractData.orderData.purchaseOrderType !== "");
    check(contractData.orderData.yourReference !== "");
    check(contractData.contractPattern.pattern !== "");
    check(contractData.item.material !== "");
    check(contractData.item.targetQty !== "" && parseFloat(contractData.item.targetQty) > 0);
    check(contractData.conditions.ZPR0 > 0);
    check(contractData.conditions.ZVAT > 0);

    let percent = totalRequired === 0 ? 0 : Math.round((completed / totalRequired) * 100);
    percent = Math.min(100, percent);

    const percentSpan = document.getElementById('circularPercent');
    if (percentSpan) percentSpan.innerText = `${percent}%`;
    const progElem = document.getElementById('progressPercent');
    if (progElem) progElem.innerText = `پیشرفت الزامات: ${percent}%`;
}

function updateSummary() {
    const div = document.getElementById('liveSummary');
    if (div) div.innerHTML = `<div>نوع قرارداد: ${contractData.general.contractType || '-'}</div><div>ارز: ${contractData.sales.currency}</div><div>کالا: ${contractData.item.material || '-'}</div><div>مقدار: ${contractData.item.targetQty || 0} ${getUnitForMaterial(contractData.item.material)}</div><div>قیمت پایه: ${contractData.conditions.ZPR0.toLocaleString()} ${contractData.sales.currency}/${getUnitForMaterial(contractData.item.material)}</div><div>اعشار قيمت پايه: ${contractData.conditions.ZPR2.toLocaleString()} ${contractData.sales.currency}</div>`;
}

function validateAll() {
    let err = [];
    if (!contractData.orderData.yourReference) err.push({ msg: "Your Reference", step: 8 });
    if (!contractData.orderData.purchaseOrderType) err.push({ msg: "Purchase Order Type", step: 8 });
    if (!contractData.contractPattern.pattern) err.push({ msg: "الگوی قرارداد", step: 9 });
    if (!contractData.item.material) err.push({ msg: "کالا", step: 10 });
    if (!contractData.item.targetQty) err.push({ msg: "مقدار هدف", step: 10 });
    if (contractData.conditions.ZPR0 <= 0) err.push({ msg: "قیمت پایه ZPR0", step: 11 });
    if (!contractData.parties.custReference) err.push({ msg: "Cust. reference", step: 2 });
    if (!contractData.sales.validFrom) err.push({ msg: "تاریخ اعتبار از", step: 3 });
    if (!contractData.sales.validTo) err.push({ msg: "تاریخ اعتبار تا", step: 3 });
    if (!contractData.sales.priceListType) err.push({ msg: "Price List Type", step: 3 });
    if (!contractData.shipping.meansTransport) err.push({ msg: "Means of Transport", step: 4 });
    if (!contractData.shipping.shippingType) err.push({ msg: "Shipping Type", step: 4 });
    if (!contractData.billing.paymentTerms) err.push({ msg: "Terms of Payment", step: 5 });
    if (!contractData.accounting.paymentMethod) err.push({ msg: "Payment Method", step: 6 });
    if (!contractData.accounting.accAssmtGrp) err.push({ msg: "Account Assignment Group", step: 6 });
    if (contractData.general.contractType !== "عرضه عمومی") err.push({ msg: "نوع قرارداد باید 'عرضه عمومی' باشد", step: 1 });
    if (!contractData.general.distChannel) err.push({ msg: "کانال توزیع", step: 1 });
    if (!contractData.general.division) err.push({ msg: "بخش", step: 1 });
    if (!contractData.general.salesOrganization) err.push({ msg: "سازمان فروش", step: 1 });
    if (!contractData.general.salesOffice) err.push({ msg: "دفتر فروش", step: 1 });
    return err;
}

function saveCurrentStep() {
    if (currentWiz === 0) {
        const confirmVa41 = document.getElementById('confirmVa41');
        if (confirmVa41) contractData.va41Confirmed = confirmVa41.checked;
    }
    else if (currentWiz === 1) {
        contractData.general.contractType = document.getElementById('cType')?.value;
        contractData.general.distChannel = document.getElementById('distChan')?.value;
        contractData.general.division = document.getElementById('division')?.value;
        contractData.general.salesGroup = document.getElementById('sGroup')?.value;
        contractData.general.salesOrganization = document.getElementById('salesOrg')?.value;
        contractData.general.salesOffice = document.getElementById('salesOffice')?.value;
    }
    else if (currentWiz === 2) { contractData.parties.soldTo = document.getElementById('soldTo')?.value; contractData.parties.shipTo = document.getElementById('shipTo')?.value; contractData.parties.custReference = document.getElementById('custRef')?.value; }
    else if (currentWiz === 3) {
        contractData.sales.docDate = document.getElementById('docDate')?.value;
        let validFromRaw = document.getElementById('validFrom')?.value;
        let validToRaw = document.getElementById('validTo')?.value;
        contractData.sales.validFrom = normalizePersianDate(validFromRaw);
        contractData.sales.validTo = normalizePersianDate(validToRaw);
        contractData.sales.currency = document.getElementById('currency')?.value;
        contractData.sales.priceListType = document.getElementById('priceList')?.value;
    }
    else if (currentWiz === 4) { contractData.shipping.meansTransport = document.getElementById('means')?.value; contractData.shipping.shippingType = document.getElementById('shipType')?.value; }
    else if (currentWiz === 5) { contractData.billing.incoterms = document.getElementById('incoterms')?.value; contractData.billing.incotermsLocation = document.getElementById('incotermsLoc')?.value; contractData.billing.paymentTerms = document.getElementById('payTerms')?.value; }
    else if (currentWiz === 6) { contractData.accounting.paymentMethod = document.getElementById('payMethod')?.value; contractData.accounting.accAssmtGrp = document.getElementById('accGroup')?.value; }
    else if (currentWiz === 7) { contractData.partner.sellerAgent = document.getElementById('sellerAgent')?.value; }
    else if (currentWiz === 8) { contractData.orderData.purchaseOrderType = document.getElementById('poType')?.value; contractData.orderData.yourReference = document.getElementById('yourRef')?.value; }
    else if (currentWiz === 9) { contractData.contractPattern.pattern = document.getElementById('pattern')?.value; }
    else if (currentWiz === 10) { contractData.item.material = document.getElementById('material')?.value; contractData.item.targetQty = document.getElementById('targetQty')?.value; }
    else if (currentWiz === 11) {
        const zpr0 = document.getElementById('cond_ZPR0');
        if (zpr0) contractData.conditions.ZPR0 = parseFloat(zpr0.value) || 0;
        const zvat = document.getElementById('cond_ZVAT');
        if (zvat) contractData.conditions.ZVAT = parseFloat(zvat.value) || 10;
        const zpr2 = document.getElementById('cond_ZPR2');
        if (zpr2) contractData.conditions.ZPR2 = parseFloat(zpr2.value) || 0;
        const zavs = document.getElementById('cond_ZAVS');
        if (zavs) contractData.conditions.ZAVS = parseFloat(zavs.value) || 10;
        const zlod = document.getElementById('cond_ZLOD');
        if (zlod) contractData.conditions.ZLOD = parseFloat(zlod.value) || 0;
        const zzlc = document.getElementById('cond_ZZLC');
        if (zzlc) contractData.conditions.ZZLC = parseFloat(zzlc.value) || 0;
    }
    saveToLocal();
    updateSummary();
    updateProgress();
}

function autoFillSampleData() {
    contractData = {
        id: null,
        general: { contractType: "عرضه عمومی", distChannel: "10 - داخلی", division: "02 - فرآورده‌های ویژه (کانال 10)", salesGroup: "", salesOrganization: "1000", salesOffice: "1001" },
        parties: { soldTo: "111575|بورس انرژی ایران", shipTo: "111575|بورس انرژی ایران", custReference: "REF-2025-001" },
        sales: { docDate: getTodayPersian(), validFrom: "1404/01/25", validTo: "1404/12/29", currency: "IRR", priceListType: "انجمن صنفی" },
        shipping: { meansTransport: "فله", shippingType: "truck" },
        billing: { incoterms: "EXW", incotermsLocation: "درب کارخانه", paymentTerms: "نقدی 5 روز" },
        accounting: { paymentMethod: "پرداخت نقدی", accAssmtGrp: "-" },
        partner: { sellerAgent: "کارگزاری آگاه" },
        orderData: { purchaseOrderType: "01 نقدی", yourReference: "PO-12345" },
        contractPattern: { pattern: "ZSD009 - الگوی استاندارد بورس" },
        item: { material: "AW402 - حلال 402", targetQty: "1000000" },
        conditions: { ZPR0: 500000, ZPR2: 50000000, ZVAT: 10, ZAVS: 10, ZLOD: 0, ZZLC: 0 },
        saved: false, va41Confirmed: true
    };
    currentWiz = 0;
    saveToLocal();
    renderWizard();
    buildStepList();
    updateSummary();
    updateProgress();
    document.getElementById('aiMsg').innerHTML = "✅ تمرین خودکار: داده‌های نمونه بارگذاری شد. اعشار قيمت پايه به صورت مبلغ کل در نظر گرفته شده است.";
    alert("تمرین خودکار انجام شد. اکنون می‌توانید با داده‌های یک قرارداد موفق کار کنید.");
}

function loadImageForStep(stepNumber, imgElementId, errorMsgId) {
    const img = document.getElementById(imgElementId);
    const errorSpan = document.getElementById(errorMsgId);
    if (!img) return;
    const stepIdx = stepNumber;
    const possiblePaths = [`images/${stepIdx}.jpg`, `images/${stepIdx}.png`, `images/step${stepIdx}.jpg`, `images/step${stepIdx}.png`];
    let tried = 0;
    function tryNext() {
        if (tried >= possiblePaths.length) {
            if (errorSpan) {
                errorSpan.style.display = 'block';
                errorSpan.innerHTML = `⚠️ تصویر یافت نشد. مسیرهای امتحان شده:<br>${possiblePaths.join('<br>')}<br>لطفاً نام فایل‌ها را به صورت ${stepIdx}.jpg یا ${stepIdx}.png در پوشه images قرار دهید.`;
            }
            img.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23f8d7da'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23c0392b' font-size='14'%3Eتصویر مرحله ${stepIdx} در دسترس نیست%3C/text%3E%3C/svg%3E";
            return;
        }
        const path = possiblePaths[tried];
        img.src = path;
        img.onerror = () => { tried++; tryNext(); };
        img.onload = () => { if (errorSpan) errorSpan.style.display = 'none'; };
    }
    tryNext();
}

function validateChannelDivision() {
    const distChan = document.getElementById('distChan')?.value;
    const division = document.getElementById('division')?.value;
    if (!distChan || !division) return true;
    if (distChan === "10 - داخلی") {
        const expected = "02 - فرآورده‌های ویژه (کانال 10)";
        if (division !== expected && division !== "") {
            alert("خطا: با توجه به کانال توزیع 'داخلی'، بخش باید '02 - فرآورده‌های ویژه (کانال 10)' باشد.");
            return false;
        }
    } else if (distChan === "20 - صادراتی") {
        const expected = "02 - فرآورده‌های ویژه (کانال 20)";
        if (division !== expected && division !== "") {
            alert("خطا: با توجه به کانال توزیع 'صادراتی'، بخش باید '02 - فرآورده‌های ویژه (کانال 20)' باشد.");
            return false;
        }
    } else if (distChan === "30 - پخش") {
        const expected = "03 - فرآورده اصلی (کانال 30)";
        if (division !== expected && division !== "") {
            alert("خطا: با توجه به کانال توزیع 'پخش'، بخش باید '03 - فرآورده اصلی (کانال 30)' باشد.");
            return false;
        }
    }
    return true;
}

function renderGeneral() {
    return `<div class="form-group"><label><i class="bi bi-question-circle" data-field="contractType"></i> نوع قرارداد <span style="color:red">* (فقط عرضه عمومی قابل قبول است)</span></label><select id="cType">${contractTypeList.map(v => `<option ${contractData.general.contractType === v ? 'selected' : ''} value="${v}">${v || "-- انتخاب کنید --"}</option>`).join('')}</select></div>
                 <div class="form-group"><label><i class="bi bi-question-circle" data-field="salesOrganization"></i> سازمان فروش <span style="color:red">*</span></label>
                    <select id="salesOrg">
                        <option value="">-- انتخاب کنید --</option>
                        <option value="1000" ${contractData.general.salesOrganization === "1000" ? 'selected' : ''}>1000 - پالایشگاه نفت اصفهان</option>
                    </select>
                 </div>
                 <div class="form-group"><label><i class="bi bi-question-circle" data-field="distChannel"></i> کانال توزیع <span style="color:red">*</span></label>
                    <select id="distChan">
                        ${distChannelList.map(v => `<option ${contractData.general.distChannel === v ? 'selected' : ''} value="${v}">${v || "-- انتخاب کنید --"}</option>`).join('')}
                    </select>
                 </div>
                 <div class="form-group"><label><i class="bi bi-question-circle" data-field="division"></i> بخش <span style="color:red">*</span></label>
                    <select id="division">
                        ${divisionList.map(v => `<option ${contractData.general.division === v ? 'selected' : ''} value="${v}">${v || "-- انتخاب کنید --"}</option>`).join('')}
                    </select>
                 </div>
                 <div class="form-group"><label><i class="bi bi-question-circle" data-field="salesOffice"></i> دفتر فروش <span style="color:red">*</span></label>
                    <select id="salesOffice">
                        <option value="">-- انتخاب کنید --</option>
                        <option value="1001" ${contractData.general.salesOffice === "1001" ? 'selected' : ''}>1001 - دفتر مرکزی</option>
                    </select>
                 </div>
                 <div class="form-group"><label><i class="bi bi-question-circle" data-field="salesGroup"></i> گروه فروش <span style="color:gray;">(اختیاری)</span></label>
                    <select id="sGroup">
                        ${salesGroupList.map(v => `<option ${contractData.general.salesGroup === v ? 'selected' : ''} value="${v}">${v || "-- انتخاب نکنید --"}</option>`).join('')}
                    </select>
                 </div>`;
}

function renderConditions() {
    const qty = parseFloat(contractData.item.targetQty) || 0;
    const currency = contractData.sales.currency || "IRR";
    const material = contractData.item.material || "";
    const unit = getUnitForMaterial(material);
    const priceBase = contractData.conditions.ZPR0 || 0;
    const vatPercent = contractData.conditions.ZVAT || 10;
    const zavsPercent = contractData.conditions.ZAVS || 10;
    let zpr2 = contractData.conditions.ZPR2 || 0;
    let zlod = contractData.conditions.ZLOD || 0;
    let zzlc = contractData.conditions.ZZLC || 0;

    const addedCodes = [];
    if (zpr2 !== 0) addedCodes.push("ZPR2");
    if (zlod !== 0) addedCodes.push("ZLOD");
    if (zzlc !== 0) addedCodes.push("ZZLC");

    let baseAmount = qty * priceBase;
    let vatAmount = (baseAmount + zpr2) * vatPercent / 100;
    let zpr2Amount = zpr2;
    let zlodAmount = qty * zlod;
    let zavsAmount = (zlod + zzlc) * qty * zavsPercent / 100;
    let total = baseAmount + zpr2Amount + vatAmount + zlodAmount + zavsAmount + zzlc;

    let rowsHtml = `
            <tr id="row_ZPR0">
                                <td><i class="bi bi-question-circle" data-field="cond_ZPR0" style="cursor:pointer;"></i> <strong>ZPR0 (قیمت پایه)</strong> <span style="background:#fef3c7;">اجباری</span></td>
                <td>${qty.toLocaleString()} ${unit}</td>
                <td><input type="number" id="cond_ZPR0" value="${priceBase}" step="1000" class="cond-input" style="width:130px"> ${currency}/${unit}</td>
                <td id="amount_ZPR0">${baseAmount.toLocaleString()} ${currency}</td>
                <td style="color:#aaa;">—<\/td>
                <\/tr>
            <tr id="row_ZVAT">
             <td><i class="bi bi-question-circle" data-field="cond_ZVAT" style="cursor:pointer;"></i> <strong>ZVAT (VAT عملياتي)</strong> <span style="background:#fef3c7;">اجباری</span>
                <td>${qty.toLocaleString()} ${unit}<\/td>
                <td><input type="number" id="cond_ZVAT" value="${vatPercent}" step="0.1" class="cond-input" style="width:130px"> درصد<\/td>
                <td id="amount_ZVAT">${vatAmount.toLocaleString()} ${currency}<\/td>
                <td style="color:#aaa;">—<\/td>
                <\/tr>
            <tr id="row_ZAVS">
                                <td><i class="bi bi-question-circle" data-field="cond_ZAVS" style="cursor:pointer;"></i> <strong>ZAVS (VAT غير عملياتي)</strong> <span style="background:#fef3c7;">پیش‌فرض 10%</span>
                <td>${qty.toLocaleString()} ${unit}<\/td>
                <td><input type="number" id="cond_ZAVS" value="${zavsPercent}" step="0.1" class="cond-input" style="width:130px"> درصد<\/td>
                <td id="amount_ZAVS">${zavsAmount.toLocaleString()} ${currency}<\/td>
                <td><button class="remove-condition" data-code="ZAVS" disabled style="opacity:0.5;">🗑️<\/button><\/td>
                <\/tr>
        `;

    const optionalItems = [
        { code: "ZPR2", label: "ZPR2 (اعشار قیمت پایه)", unit: `${currency}`, type: "fixed", val: zpr2, step: 1000000 },
        { code: "ZLOD", label: "ZLOD (هزینه بارگیری)", unit: `${currency}/${unit}`, type: "perUnit", val: zlod, step: 1000 },
        { code: "ZZLC", label: "ZZLC (سایر هزینه‌ها)", unit: `${currency}`, type: "fixed", val: zzlc, step: 1000000 }
    ];

    optionalItems.forEach(item => {
        if (addedCodes.includes(item.code)) {
            let amount = item.type === 'perUnit' ? qty * item.val : item.val;
            let valueDisplay = item.val;
            let stepAttr = item.step || 1000;
            rowsHtml += `
                    <tr id="row_${item.code}">
                        <td><strong>${item.label}</strong><\/td>
                        <td>${item.type === 'perUnit' ? qty.toLocaleString() + ' ' + unit : '—'}<\/td>
                        <td><input type="number" id="cond_${item.code}" value="${valueDisplay}" step="${stepAttr}" class="cond-input" style="width:130px"> ${item.unit}<\/td>
                        <td id="amount_${item.code}">${amount.toLocaleString()} ${currency}<\/td>
                        <td><button class="remove-condition" data-code="${item.code}">🗑️<\/button><\/td>
                        <\/tr>
                `;
        }
    });

    const available = optionalItems.filter(item => !addedCodes.includes(item.code));
    let optionsHtml = '<option value="">-- اضافه کنید --</option>';
    available.forEach(item => { optionsHtml += `<option value="${item.code}">${item.label}</option>`; });

    return `
            <div class="error-box" style="background: #fee2e2; border-right: 4px solid #ef4444; color: #b91c1c; margin-bottom: 15px;">
                ⚠️ <strong>نکته مهم:</strong> جهت تکمیل جدول قیمت، لطفاً به راهنمای هوشمند هر کانديشن (کلیک روی علامت <i class="bi bi-question-circle"></i> در کنار هر عنوان) مراجعه کنید.
            </div>
            <div class="info-box">
            🔸 VAT  عملياتي (ZPR0 + ZPR2) محاسبه می‌گردد.<br>
            🔸 VAT غير عملياتي (ZLOD+ZZLC) محاسبه می‌شود.</div>
            <div class="cond-add-bar"><select id="condSelect">${optionsHtml}</select><button id="addConditionBtn" class="btn-wiz">➕ اضافه</button></div>
            <table class="pricing-table"><thead><tr><th>شرط</th><th>مقدار کالا</th><th>نرخ/مبلغ</th><th>مبلغ کل</th><th></th> </thead><tbody id="conditionsTableBody">${rowsHtml}</tbody> </table>
            <div id="totalPriceDisplay" class="total-price">💰 جمع كل(TOTAL): ${total.toLocaleString()} ${currency}</div>
        `;
}

function attachConditionsEvents() {
    let qty = parseFloat(contractData.item.targetQty) || 0;
    let currency = contractData.sales.currency || "IRR";
    const material = contractData.item.material || "";
    const unit = getUnitForMaterial(material);

    function recalc() {
        qty = parseFloat(contractData.item.targetQty) || 0;
        currency = contractData.sales.currency || "IRR";
        const zpr0 = parseFloat(document.getElementById('cond_ZPR0')?.value) || 0;
        const zvat = parseFloat(document.getElementById('cond_ZVAT')?.value) || 0;
        const zavsPercent = parseFloat(document.getElementById('cond_ZAVS')?.value) || 10;
        let zpr2 = 0, zlod = 0, zzlc = 0;
        const zpr2El = document.getElementById('cond_ZPR2');
        if (zpr2El) zpr2 = parseFloat(zpr2El.value) || 0;
        const zlodEl = document.getElementById('cond_ZLOD');
        if (zlodEl) zlod = parseFloat(zlodEl.value) || 0;
        const zzlcEl = document.getElementById('cond_ZZLC');
        if (zzlcEl) zzlc = parseFloat(zzlcEl.value) || 0;

        let baseAmount = qty * zpr0;
        let vatAmount = (baseAmount + zpr2) * zvat / 100;
        let zpr2Amount = zpr2;
        let zlodAmount = qty * zlod;
        let zavsAmount = (zlod + zzlc) * qty * zavsPercent / 100;
        let total = baseAmount + zpr2Amount + vatAmount + zlodAmount + zavsAmount + zzlc;

        if (document.getElementById('amount_ZPR0')) document.getElementById('amount_ZPR0').innerText = baseAmount.toLocaleString() + ' ' + currency;
        if (document.getElementById('amount_ZVAT')) document.getElementById('amount_ZVAT').innerText = vatAmount.toLocaleString() + ' ' + currency;
        if (document.getElementById('amount_ZAVS')) document.getElementById('amount_ZAVS').innerText = zavsAmount.toLocaleString() + ' ' + currency;
        if (document.getElementById('amount_ZPR2')) document.getElementById('amount_ZPR2').innerText = zpr2.toLocaleString() + ' ' + currency;
        if (document.getElementById('amount_ZLOD')) document.getElementById('amount_ZLOD').innerText = zlodAmount.toLocaleString() + ' ' + currency;
        if (document.getElementById('amount_ZZLC')) document.getElementById('amount_ZZLC').innerText = zzlc.toLocaleString() + ' ' + currency;
        if (document.getElementById('totalPriceDisplay')) document.getElementById('totalPriceDisplay').innerText = `💰 جمع کل: ${total.toLocaleString()} ${currency}`;

        contractData.conditions.ZPR0 = zpr0; contractData.conditions.ZVAT = zvat; contractData.conditions.ZAVS = zavsPercent;
        contractData.conditions.ZPR2 = zpr2; contractData.conditions.ZLOD = zlod; contractData.conditions.ZZLC = zzlc;
        saveToLocal(); updateSummary(); updateProgress();
    }

    const attachEvents = () => {
        document.querySelectorAll('.cond-input').forEach(inp => {
            inp.removeEventListener('input', recalc);
            inp.addEventListener('input', recalc);
        });
    };
    attachEvents();

    const addBtn = document.getElementById('addConditionBtn');
    const select = document.getElementById('condSelect');
    if (addBtn) {
        addBtn.onclick = () => {
            const code = select.value;
            if (!code) return;
            if (document.getElementById(`row_${code}`)) { alert('این شرط قبلاً اضافه شده است.'); return; }
            let label = '', unitCode = '', type = '', step = 1000;
            if (code === 'ZPR2') { label = 'ZPR2 (اعشار قیمت پایه)'; unitCode = `${currency}`; type = 'fixed'; step = 1000000; }
            else if (code === 'ZLOD') { label = 'ZLOD (هزینه بارگیری)'; unitCode = `${currency}/${unit}`; type = 'perUnit'; step = 1000; }
            else if (code === 'ZZLC') { label = 'ZZLC (سایر هزینه‌ها)'; unitCode = `${currency}`; type = 'fixed'; step = 1000000; }
            else return;
            const newRow = document.createElement('tr');
            newRow.id = `row_${code}`;
            newRow.innerHTML = `<td><i class="bi bi-question-circle" data-field="cond_${code}" style="cursor:pointer;"></i> <strong>${label}</strong></td>
                    <td>${type === 'perUnit' ? (qty.toLocaleString() + ' ' + unit) : '—'}</td>
                    <td><input type="number" id="cond_${code}" value="0" step="${step}" class="cond-input" style="width:130px"> ${unitCode}</td>
                    <td id="amount_${code}">0 ${currency}</td>
                    <td><button class="remove-condition" data-code="${code}">🗑️</button></td>`;
            document.getElementById('conditionsTableBody').appendChild(newRow);
            const newInput = document.getElementById(`cond_${code}`);
            newInput.addEventListener('input', recalc);
            const removeBtn = newRow.querySelector('.remove-condition');
            removeBtn.onclick = () => { newRow.remove(); const opt = document.createElement('option'); opt.value = code; opt.textContent = label; select.appendChild(opt); recalc(); };
            const optToRemove = select.querySelector(`option[value="${code}"]`);
            if (optToRemove) optToRemove.remove();
            select.value = '';
            recalc();
        };
    }
    document.querySelectorAll('.remove-condition').forEach(btn => {
        if (btn.getAttribute('data-code') !== 'ZAVS') {
            btn.onclick = (e) => {
                const code = btn.getAttribute('data-code');
                const row = document.getElementById(`row_${code}`);
                if (row) row.remove();
                let label = '';
                if (code === 'ZPR2') label = 'ZPR2 (اعشار قیمت پایه)';
                else if (code === 'ZLOD') label = 'ZLOD (هزینه بارگیری)';
                else if (code === 'ZZLC') label = 'ZZLC (سایر هزینه‌ها)';
                if (label) { const opt = document.createElement('option'); opt.value = code; opt.textContent = label; select.appendChild(opt); }
                recalc();
            };
        }
    });
}

// تابع ساخت المان‌های شبیه‌ساز از روی XML
window.buildSimulatorLayout = function (xmlDoc) {
    const simLayout = document.getElementById('sim-layout');
    if (!simLayout) {
        console.error('❌ المان sim-layout پیدا نشد');
        return;
    }
};

function updateStepProgressBar() {
    const currentStepNumber = currentWiz + 1;
    const percent = (currentStepNumber / totalWiz) * 100;
    const progressFill = document.getElementById('stepProgressFill');
    const progressTextSpan = document.getElementById('stepProgressText');
    if (progressFill) progressFill.style.width = percent + '%';
    if (progressTextSpan) progressTextSpan.innerText = `مرحله ${currentStepNumber} از ${totalWiz}`;
}

function renderWizard() {
    const stepsHtml = stepNames.map((name, idx) => `<div class="wiz-step ${idx === currentWiz ? 'active' : ''} ${idx < currentWiz ? 'done' : ''}" data-step="${idx}">${name}</div>`).join('');
    document.getElementById('wizardSteps').innerHTML = stepsHtml;

    const wizardContentDiv = document.getElementById('wizardContent');
    const existingProgressBar = document.getElementById('stepProgressContainer');
    if (!existingProgressBar && wizardContentDiv && wizardContentDiv.parentNode) {
        const progressContainer = document.createElement('div');
        progressContainer.id = 'stepProgressContainer';
        progressContainer.className = 'progress-bar-container';
        progressContainer.innerHTML = `
                <div class="progress-bar-fill" id="stepProgressFill"></div>
                <div class="progress-text" id="stepProgressText">مرحله 1 از 15</div>
            `;
        wizardContentDiv.parentNode.insertBefore(progressContainer, wizardContentDiv);
    }
    updateStepProgressBar();

    let content = '';
    switch (currentWiz) {
        case 0: content = `<div class="info-box"><strong>🔑 مرحله ۱: ورود به تراکنش VA41</strong><br>در نوار بالای صفحه اصلی سیستم SAP، کد <strong style="color:#f59e0b;">VA41</strong> را وارد کرده و Enter بزنید تا فرم ثبت قرارداد باز شود.</div><div class="form-group"><label><i class="bi bi-question-circle" data-field="confirmVa41"></i> تایید ورود به VA41</label><div><input type="checkbox" id="confirmVa41" ${contractData.va41Confirmed ? 'checked' : ''}> <span>من وارد تراکنش VA41 شده‌ام و فرم قرارداد باز شده است.</span></div></div><div class="info-box">پس از تیک زدن، می‌توانید به گام بعد بروید.</div>`; break;
        case 1: content = renderGeneral(); break; case 2: content = `<div class="form-group"><label><i class="bi bi-question-circle" data-field="soldTo"></i> Sold-to</label><select id="soldTo"><option value="">-- انتخاب کنید --</option><option value="111575|بورس انرژی ایران" ${contractData.parties.soldTo === "111575|بورس انرژی ایران" ? 'selected' : ''}>111575 - بورس انرژی</option><option value="112667|بورس کالای ایران" ${contractData.parties.soldTo === "112667|بورس کالای ایران" ? 'selected' : ''}>112667 - بورس کالا</option></select></div><div class="form-group"><label><i class="bi bi-question-circle" data-field="shipTo"></i> Ship-to</label><select id="shipTo"><option value="">-- انتخاب کنید --</option><option value="111575|بورس انرژی ایران" ${contractData.parties.shipTo === "111575|بورس انرژی ایران" ? 'selected' : ''}>111575 - بورس انرژی</option><option value="112667|بورس کالای ایران" ${contractData.parties.shipTo === "112667|بورس کالای ایران" ? 'selected' : ''}>112667 - بورس کالا</option></select></div><div class="form-group"><label><i class="bi bi-question-circle" data-field="custReference"></i> Cust. reference <span style="color:red">*</span></label><input type="text" id="custRef" value="${contractData.parties.custReference}"></div>`; break;
        case 3: content = `<div class="form-group"><label><i class="bi bi-question-circle" data-field="docDate"></i> Document Date (شمسی)</label><input type="text" id="docDate" placeholder="1403/01/15" value="${contractData.sales.docDate || getTodayPersian()}"></div><div class="form-group"><label><i class="bi bi-question-circle" data-field="validFrom"></i> Valid From (شمسی) <span style="color:red">*</span></label><input type="text" id="validFrom" placeholder="1403/01/01" value="${contractData.sales.validFrom}"></div><div class="form-group"><label><i class="bi bi-question-circle" data-field="validTo"></i> Valid To (شمسی) <span style="color:red">*</span></label><input type="text" id="validTo" placeholder="1403/12/29" value="${contractData.sales.validTo}"></div><div class="form-group"><label><i class="bi bi-question-circle" data-field="currency"></i> Currency</label><select id="currency">${["IRR", "USD", "EUR", "AED", "CNY", "ITH"].map(v => `<option ${contractData.sales.currency === v ? 'selected' : ''}>${v}</option>`).join('')}</select></div><div class="form-group"><label><i class="bi bi-question-circle" data-field="priceListType"></i> Price List Type <span style="color:red">*</span></label><select id="priceList"><option value="">-- انتخاب کنید --</option>${["انجمن صنفی", "پلتس"].map(v => `<option ${contractData.sales.priceListType === v ? 'selected' : ''}>${v}</option>`).join('')}</select></div>`; break;
        case 4: content = `<div class="form-group"><label><i class="bi bi-question-circle" data-field="meansTransport"></i> Means of Transport <span style="color:red">*</span></label><select id="means">${meansList.map(v => `<option ${contractData.shipping.meansTransport === v ? 'selected' : ''} value="${v}">${v || "-- انتخاب کنید --"}</option>`).join('')}</select></div><div class="form-group"><label><i class="bi bi-question-circle" data-field="shippingType"></i> Shipping Type <span style="color:red">*</span></label><select id="shipType">${shippingTypeList.map(v => `<option ${contractData.shipping.shippingType === v ? 'selected' : ''} value="${v}">${v || "-- انتخاب کنید --"}</option>`).join('')}</select></div>`; break;
        case 5: content = `<div class="form-group"><label><i class="bi bi-question-circle" data-field="incoterms"></i> Incoterms</label><select id="incoterms">${incotermsList.map(v => `<option ${contractData.billing.incoterms === v ? 'selected' : ''} value="${v}">${v || "-- انتخاب کنید --"}</option>`).join('')}</select></div><div class="form-group"><label><i class="bi bi-question-circle" data-field="incotermsLocation"></i> Incoterms Location</label><input type="text" id="incotermsLoc" value="${contractData.billing.incotermsLocation}"></div><div class="form-group"><label><i class="bi bi-question-circle" data-field="paymentTerms"></i> Terms of Payment <span style="color:red">*</span></label><select id="payTerms">${paymentTermsList.map(v => `<option ${contractData.billing.paymentTerms === v ? 'selected' : ''} value="${v}">${v || "-- انتخاب کنید --"}</option>`).join('')}</select></div>`; break;
        case 6: content = `<div class="form-group"><label><i class="bi bi-question-circle" data-field="paymentMethod"></i> Payment Method <span style="color:red">*</span></label><select id="payMethod">${paymentMethodList.map(v => `<option ${contractData.accounting.paymentMethod === v ? 'selected' : ''} value="${v}">${v || "-- انتخاب کنید --"}</option>`).join('')}</select></div><div class="form-group"><label><i class="bi bi-question-circle" data-field="accAssmtGrp"></i> Account Assignment Group <span style="color:red">*</span></label><select id="accGroup">${accAssmtGrpList.map(v => `<option ${contractData.accounting.accAssmtGrp === v ? 'selected' : ''} value="${v}">${v || "-- انتخاب کنید --"}</option>`).join('')}</select></div>`; break;
        case 7: content = `<div class="form-group"><label><i class="bi bi-question-circle" data-field="sellerAgent"></i> کارگزار فروش (Seller's Agent)</label><select id="sellerAgent">${sellerAgentList.map(v => `<option ${contractData.partner.sellerAgent === v ? 'selected' : ''} value="${v}">${v || "-- انتخاب کنید --"}</option>`).join('')}</select><div class="info-box">واسط معامله در بورس را انتخاب کنید.</div></div>`; break;
        case 8: content = `<div class="form-group"><label><i class="bi bi-question-circle" data-field="purchaseOrderType"></i> Purchase Order Type <span style="color:red">*</span></label><select id="poType">${purchaseOrderTypeList.map(v => `<option ${contractData.orderData.purchaseOrderType === v ? 'selected' : ''} value="${v}">${v || "-- انتخاب کنید --"}</option>`).join('')}</select></div><div class="form-group"><label><i class="bi bi-question-circle" data-field="yourReference"></i> Your Reference <span style="color:red">*</span></label><input type="text" id="yourRef" value="${contractData.orderData.yourReference}"></div>`; break;
        case 9: content = `<div class="form-group"><label><i class="bi bi-question-circle" data-field="pattern"></i> Contract Pattern <span style="color:red">*</span></label><select id="pattern">${patternList.map(v => `<option ${contractData.contractPattern.pattern === v ? 'selected' : ''} value="${v}">${v || "-- انتخاب کنید --"}</option>`).join('')}</select><div class="info-box">✅ پس از ثبت و تکمیل کامل اطلاعات هدر قرارداد که در این مرحله به پایان رسیده است، می‌بایست با فشردن دکمه «Back» به صفحه اصلی قرارداد بازگردید.</div></div>`; break;
        case 10: content = `<div class="form-group"><label><i class="bi bi-question-circle" data-field="material"></i> Material <span style="color:red">*</span></label><select id="material">${materialList.map(v => `<option ${contractData.item.material === v ? 'selected' : ''} value="${v}">${v || "-- انتخاب کنید --"}</option>`).join('')}</select></div><div class="form-group"><label><i class="bi bi-question-circle" data-field="targetQty"></i> Target Quantity (${getUnitForMaterial(contractData.item.material)}) <span style="color:red">*</span></label><input type="number" id="targetQty" value="${contractData.item.targetQty}"></div><button id="goToConditionsBtn" class="btn-wiz" style="margin-top:10px;">✏️ تنظیم شرایط قیمت</button>`; break;
        case 11: content = renderConditions(); break;
        case 12: let errors = validateAll(); content = `<div class="validation-panel"><div class="validation-header"><i class="bi bi-shield-check" style="font-size:1.5rem; color:#f59e0b;"></i><span class="validation-status">اعتبارسنجی قرارداد</span></div>` + (errors.length === 0 ? `<div class="success-box" style="display:flex; align-items:center; gap:10px;"><i class="bi bi-check-circle-fill" style="font-size:1.2rem;"></i> ✅ همه الزامات تکمیل است. قرارداد آماده ذخیره می‌باشد.</div>` : `<div class="error-box" style="margin-bottom:20px;"><i class="bi bi-exclamation-triangle-fill"></i> ❌ ${errors.length} خطا یافت شد. لطفاً موارد زیر را اصلاح کنید:</div><ul class="validation-list">${errors.map(e => `<li class="error-item" data-step="${e.step}"><i class="bi bi-x-circle-fill validation-icon" style="color:#ef4444;"></i><span><strong>${e.msg}</strong> - مرحله ${e.step + 1}: ${stepNames[e.step]}</span><i class="bi bi-arrow-left-short" style="margin-right:auto;"></i></li>`).join('')}</ul><div class="info-box">💡 برای رفع خطا، روی مورد مورد نظر کلیک کنید تا به همان مرحله بروید.</div>`) + `</div>`; break;
        case 13: let err2 = validateAll(); content = `<div class="${err2.length ? 'error-box' : 'success-box'}">${err2.length ? '❌ خطا: ' + err2.map(e => e.msg).join(', ') : '✅ آماده ذخیره نهایی.'}</div>`; break;
        case 14: content = `<div id="saveMsg"></div><button id="finalSaveBtn" class="btn-wiz">💾 ذخیره نهایی قرارداد</button>`; break;
    }
    document.getElementById('wizardContent').innerHTML = content;
    if (currentWiz === 10) { const goBtn = document.getElementById('goToConditionsBtn'); if (goBtn) goBtn.onclick = () => { saveCurrentStep(); currentWiz = 11; renderWizard(); buildStepList(); }; }
    if (currentWiz === 11) { attachConditionsEvents(); }
    if (currentWiz === 12) { document.querySelectorAll('.validation-list li.error-item').forEach(el => { el.addEventListener('click', () => { let step = parseInt(el.dataset.step); if (!isNaN(step)) { saveCurrentStep(); currentWiz = step; renderWizard(); buildStepList(); } }); }); }
    if (currentWiz === 14) {
        const finalBtn = document.getElementById('finalSaveBtn');
        if (finalBtn) {
            finalBtn.onclick = () => {
                saveCurrentStep();
                saveFinalContract();
            };
        }
    }
    document.querySelectorAll('.wiz-step').forEach(stepDiv => { stepDiv.addEventListener('click', (e) => { let idx = parseInt(stepDiv.dataset.step); if (!isNaN(idx)) { saveCurrentStep(); currentWiz = idx; renderWizard(); buildStepList(); } }); });
    const prevBtn = document.getElementById('wizPrevBtn');
    const nextBtn = document.getElementById('wizNextBtn');
    if (prevBtn) prevBtn.disabled = (currentWiz === 0);
    if (nextBtn) nextBtn.innerText = (currentWiz === 14) ? 'ذخیره نهایی' : 'بعدی ◀';
    loadImageForStep(currentWiz + 1, 'stepImage', 'stepImageErrorMsg');
    updateSummary(); updateProgress(); attachFieldHelp();
    if (currentWiz === 2) { let sold = document.getElementById('soldTo'), ship = document.getElementById('shipTo'); if (sold && ship) sold.onchange = () => ship.value = sold.value; }
    if (currentWiz === 3) {
        const currencySelect = document.getElementById('currency');
        if (currencySelect) currencySelect.onchange = () => { contractData.sales.currency = currencySelect.value; saveToLocal(); if (currentWiz === 11) renderWizard(); };
    }
    if (currentWiz === 10) {
        const materialSelect = document.getElementById('material');
        if (materialSelect) {
            materialSelect.onchange = () => {
                const unitLabel = document.querySelector('#targetQty')?.parentElement?.querySelector('label');
                if (unitLabel) unitLabel.innerText = `Target Quantity (${getUnitForMaterial(materialSelect.value)}) *`;
            };
        }
    }
    if (currentWiz === 1) {
        const distChan = document.getElementById('distChan');
        const division = document.getElementById('division');
        if (distChan && division) {
            const validateDiv = () => validateChannelDivision();
            distChan.addEventListener('change', validateDiv);
            division.addEventListener('change', validateDiv);
        }
    }
    buildStepList();
    updateStepProgressBar();
}

function buildStepList() {
    const container = document.getElementById('stepListContainer');
    if (!container) return;

    // خواندن گروه‌ها از XML
    let groups = [];
    const groupsFromXML = xmlDoc.querySelectorAll('simulator stepGroups group');

    if (groupsFromXML.length > 0) {
        // استفاده از گروه‌بندی XML
        groupsFromXML.forEach(group => {
            groups.push({
                title: group.getAttribute('title'),
                start: parseInt(group.getAttribute('start')),
                end: parseInt(group.getAttribute('end'))
            });
        });
    }

    let html = '';
    for (let g of groups) {
        html += `<div class="step-group-title"><i class="bi bi-folder2-open"></i> ${g.title}</div>`;
        for (let i = g.start; i <= g.end; i++) {
            if (i < stepNames.length) {
                const activeClass = (i === currentWiz) ? 'active' : '';
                html += `<div class="step-item ${activeClass}" data-stepidx="${i}">
                            <div class="step-num">${i + 1}</div>
                            <div>${stepNames[i]}</div>
                         </div>`;
            }
        }
    }
    container.innerHTML = html;

    document.querySelectorAll('.step-item').forEach(el => {
        el.addEventListener('click', () => {
            let idx = parseInt(el.dataset.stepidx);
            if (!isNaN(idx)) {
                saveCurrentStep();
                currentWiz = idx;
                renderWizard();
                buildStepList();
            }
        });
    });
}

// ========== رندر بخش ویدیو از XML (فقط دانلود) ==========
function loadVideoFromXML(xmlDoc) {
    const mainVideoSrc = xmlDoc.querySelector('videoSection mainVideo src')?.textContent || 'images/film.mp4';
    const mainVideoTitle = xmlDoc.querySelector('videoSection mainVideo title')?.textContent || 'ویدیو آموزشی';
    const mainVideoDesc = xmlDoc.querySelector('videoSection mainVideo description')?.textContent || '';

    const videoPlayer = document.getElementById('trainingVideo');
    if (videoPlayer && mainVideoSrc) {
        videoPlayer.src = mainVideoSrc;
        videoPlayer.load();
    }

    const videoTitle = document.getElementById('videoTitle');
    if (videoTitle && mainVideoTitle) videoTitle.textContent = mainVideoTitle;

    const videoDesc = document.getElementById('videoDesc');
    if (videoDesc && mainVideoDesc) videoDesc.textContent = mainVideoDesc;

    // لینک‌های مرتبط
    const relatedLinksContainer = document.getElementById('relatedLinks');
    if (relatedLinksContainer) {
        const links = xmlDoc.querySelectorAll('videoSection relatedLinks link');
        if (links.length > 0) {
            let linksHtml = '<strong>آموزش‌های مرتبط:</strong><br>';
            links.forEach(link => {
                const videoSrc = link.getAttribute('video');
                const title = link.getAttribute('title');
                const text = link.textContent;
                linksHtml += `<span class="related-link" data-video="${videoSrc}" data-title="${title}">${text}</span>`;
            });
            relatedLinksContainer.innerHTML = linksHtml;
        }
    }

    // ویدیوهای پیشنهادی
    const suggestedContainer = document.getElementById('relatedVideosList');
    if (suggestedContainer) {
        const videos = xmlDoc.querySelectorAll('videoSection suggestedVideos video');
        if (videos.length > 0) {
            let videosHtml = '';
            videos.forEach(video => {
                const src = video.getAttribute('src');
                const title = video.getAttribute('title');
                const thumbnail = video.getAttribute('thumbnail');
                const duration = video.getAttribute('duration');
                videosHtml += `
                    <div class="related-item" data-video="${src}" data-title="${title}">
                        <div class="related-thumb">
                            <img src="${thumbnail}" alt="${title}" onerror="this.src='https://placehold.co/120x68/1e293b/fbbf24?text=Video'">
                        </div>
                        <div class="related-info">
                            <div class="related-title">${title}</div>
                            <div class="related-duration"><i class="bi bi-clock"></i> ${duration}</div>
                        </div>
                    </div>
                `;
            });
            suggestedContainer.innerHTML = videosHtml;
        }
    }

    // اتصال رویدادها
    attachVideoEvents();
}
// ========== تابع تغییر ویدیو ==========
function changeVideo(src, title) {
    const videoPlayer = document.getElementById('trainingVideo');
    const videoTitle = document.getElementById('videoTitle');
    const viewSpan = document.getElementById('viewCountNum');

    if (videoPlayer) {
        videoPlayer.src = src;
        videoPlayer.load();
        videoPlayer.play().catch(e => console.log("پخش خودکار ممکن نیست", e));
    }

    if (videoTitle && title) videoTitle.textContent = title;

    // افزایش بازدید
    let viewCount = parseInt(localStorage.getItem('va41_view')) || 1245;
    viewCount++;
    if (viewSpan) viewSpan.textContent = viewCount;
    localStorage.setItem('va41_view', viewCount);

    showMessage(`در حال پخش: ${title}`);
}

function showMessage(msg) {
    const div = document.createElement('div');
    div.className = 'success-msg';
    div.innerHTML = `<i class="bi bi-check-circle"></i> ${msg}`;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3000);
}

function buildTextualSidebar() {
    const sidebar = document.getElementById('sidebarStepsList');
    if (!sidebar) return;

    // خواندن گروه‌ها از XML
    let groups = [];
    const groupsFromXML = xmlDoc.querySelectorAll('simulator stepGroups group');

    if (groupsFromXML.length > 0) {
        groupsFromXML.forEach(group => {
            groups.push({
                title: group.getAttribute('title'),
                start: parseInt(group.getAttribute('start')),
                end: parseInt(group.getAttribute('end'))
            });
        });
    } 

    let html = '';
    for (let g of groups) {
        if (g.start < stepNames.length) {
            html += `<div class="group-title-sidebar">${g.title}</div>`;
            for (let i = g.start; i <= g.end && i < stepNames.length; i++) {
                const activeClass = (i === window.currentTextualStep) ? 'active' : '';
                html += `<div class="sidebar-step ${activeClass}" data-stepidx="${i}">
                            <div class="step-num-small">${i + 1}</div>
                            <div>${stepNames[i]}</div>
                         </div>`;
            }
        }
    }
    sidebar.innerHTML = html;

    document.querySelectorAll('.sidebar-step').forEach(el => {
        el.addEventListener('click', () => {
            let idx = parseInt(el.dataset.stepidx);
            if (!isNaN(idx)) {
                window.currentTextualStep = idx;
                renderTextualStep(window.currentTextualStep);
                buildTextualSidebar();
            }
        });
    });
}

// ========== تابع باز کردن مودال تصاویر با استایل شیک ==========
function openTextualImageModal(images, startIndex) {
    if (!images || images.length === 0) return;
    let currentImages = images;
    let currentIndex = startIndex;

    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-container">
            <button class="modal-close-btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <div class="modal-image-wrapper">
                <img class="modal-image" id="modalImage" src="" alt="تصویر">
                <div class="modal-image-counter" id="modalCounter"></div>
            </div>
            <div class="modal-caption" id="modalCaption"></div>
            <div class="modal-nav">
                <button class="modal-nav-btn prev-btn" id="prevImg">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                    قبلی
                </button>
                <button class="modal-nav-btn next-btn" id="nextImg">
                    بعدی
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    const modalImg = modal.querySelector('#modalImage');
    const modalCaption = modal.querySelector('#modalCaption');
    const modalCounter = modal.querySelector('#modalCounter');

    function updateModal() {
        modalImg.src = currentImages[currentIndex].src;
        modalCaption.innerText = currentImages[currentIndex].caption;
        modalCounter.innerText = `${currentIndex + 1} / ${currentImages.length}`;
    }
    updateModal();

    modal.querySelector('.modal-close-btn').onclick = () => modal.remove();
    modal.querySelector('#prevImg').onclick = () => {
        currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
        updateModal();
    };
    modal.querySelector('#nextImg').onclick = () => {
        currentIndex = (currentIndex + 1) % currentImages.length;
        updateModal();
    };
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };

    // انیمیشن ورود
    setTimeout(() => modal.classList.add('active'), 10);
}


function setupTextualImageZoom() {
    const imgElement = document.getElementById('textualImage');
    if (!imgElement) return;
    const newImg = imgElement.cloneNode(true);
    imgElement.parentNode.replaceChild(newImg, imgElement);
    newImg.id = 'textualImage';
    newImg.style.cursor = 'pointer';
    newImg.onclick = function (e) {
        e.stopPropagation();
        const src = this.src;
        let modal = document.createElement('div'); modal.className = 'modal';
        modal.innerHTML = `<div class="close-modal">&times;</div><img class="modal-content" src="${src}">`;
        document.body.appendChild(modal); modal.style.display = 'flex';
        modal.querySelector('.close-modal').onclick = () => modal.remove();
        modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    };
}

function renderTextualStep(stepIndex) {
    const stepData = window.stepDetailsArray?.[stepIndex];

    console.log('رندر مرحله:', stepIndex, stepData);

    // عنوان
    const titleEl = document.getElementById('textualTitle');
    if (titleEl && stepData) {
        titleEl.innerText = `مرحله ${stepIndex + 1}: ${stepData.title || window.stepNames[stepIndex] || 'بدون عنوان'}`;
    }

    // توضیحات اصلی
    const descEl = document.getElementById('textualDesc');
    if (descEl && stepData) {
        descEl.innerHTML = stepData.description || 'توضیحاتی برای این مرحله موجود نیست.';
    }

    // نکات (tips)
    const tipsEl = document.getElementById('textualTips');
    if (tipsEl && stepData) {
        let tipsHtml = `<h4><i class="bi bi-lightbulb"></i> نکات کلیدی و تخصصی</h4>`;
        if (stepData.tips && stepData.tips.length > 0) {
            tipsHtml += `<ul style="margin-right:1.5rem; list-style-type:disc; padding-right:1rem;">`;
            stepData.tips.forEach(tip => {
                tipsHtml += `<li style="margin-bottom:0.5rem; line-height:1.6;">${tip}</li>`;
            });
            tipsHtml += `</ul>`;
        } else {
            tipsHtml += `<p style="color:#cbd5e1;">نکته خاصی برای این مرحله ثبت نشده است.</p>`;
        }
        tipsEl.innerHTML = tipsHtml;
    }

    // تصاویر (اسلایدر با کپشن زیر هر تصویر)
    const imageContainer = document.getElementById('textualImageContainer');
    if (imageContainer && stepData) {
        if (stepData.images && stepData.images.length > 0) {
            let sliderHtml = `<div class="image-slider" id="textualImageSlider" style="display:flex; gap:1rem; overflow-x:auto; padding:0.8rem 0.2rem; scroll-behavior:smooth;">`;

            stepData.images.forEach((img, idx) => {
                sliderHtml += `
                    <div class="slide-item" style="flex-shrink:0; text-align:center;">
                        <img src="${img.src}" alt="${img.caption}" class="slide-img" data-index="${idx}" 
                            style="width:280px; height:200px; object-fit:cover; border-radius:16px; cursor:pointer; transition:all 0.2s;">
                        <div class="slide-caption" style="font-size:0.75rem; color:#94a3b8; margin-top:0.5rem; max-width:280px; text-align:center;">
                            ${img.caption || ''}
                        </div>
                    </div>
                `;
            });

            sliderHtml += `</div>`;
            imageContainer.innerHTML = sliderHtml;

            // اتصال رویداد کلیک به تصاویر
            document.querySelectorAll('#textualImageSlider .slide-img').forEach(img => {
                img.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (typeof openTextualImageModal === 'function') {
                        openTextualImageModal(stepData.images, parseInt(img.dataset.index));
                    } else {
                        console.log('بزرگنمایی:', img.alt);
                    }
                });
            });
        } else {
            imageContainer.innerHTML = '<p style="color:#94a3b8; padding:1rem; text-align:center;">📷 تصویری برای این گام موجود نیست.</p>';
        }
    }
}

function attachFieldHelp() {
    // تابع کمکی برای اتصال رویدادها به یک المان
    function bindEventsToElement(el) {
        if (el.hasAttribute('data-field-help-bound')) return;
        el.setAttribute('data-field-help-bound', 'true');
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            let field = el.dataset.field || el.id;
            if (field && fieldHelp[field])
                document.getElementById('aiMsg').innerHTML = `<i class="bi bi-lightbulb"></i> ${fieldHelp[field]}`;
        });
        el.addEventListener('focus', () => {
            let field = el.dataset.field || el.id;
            if (field && fieldHelp[field])
                document.getElementById('aiMsg').innerHTML = `<i class="bi bi-info-circle"></i> ${fieldHelp[field]}`;
        });
    }

    // اتصال به المان‌های موجود
    document.querySelectorAll('.bi-question-circle, input, select, [data-field]').forEach(el => {
        bindEventsToElement(el);
    });

    // نظارت بر المان‌های جدیدی که به صفحه اضافه می‌شوند
    const observer = new MutationObserver(() => {
        document.querySelectorAll('.bi-question-circle, input, select, [data-field]').forEach(el => {
            bindEventsToElement(el);
        });
    });
    observer.observe(document.body, { childList: true, subtree: true });
}

function addRippleEffect(btn) {
    btn.addEventListener('click', function (e) {
        const x = e.clientX - e.target.getBoundingClientRect().left;
        const y = e.clientY - e.target.getBoundingClientRect().top;
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
}

function initSmoothScrollTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const sections = document.querySelectorAll('.section-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = btn.getAttribute('data-section');
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                tabBtns.forEach(btn => {
                    if (btn.getAttribute('data-section') === activeId) {
                        tabBtns.forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.3, rootMargin: "-80px 0px -20% 0px" });

    sections.forEach(section => { observer.observe(section); });

    setTimeout(() => {
        for (let section of sections) {
            const rect = section.getBoundingClientRect();
            if (rect.top >= 0 && rect.top < window.innerHeight / 2) {
                const id = section.getAttribute('id');
                tabBtns.forEach(btn => {
                    if (btn.getAttribute('data-section') === id) {
                        tabBtns.forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                    }
                });
                break;
            }
        }
    }, 100);
}

function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'enabled') {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '☀️';
    } else {
        darkModeToggle.innerHTML = '🌙';
    }
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'enabled');
            darkModeToggle.innerHTML = '☀️';
        } else {
            localStorage.setItem('darkMode', 'disabled');
            darkModeToggle.innerHTML = '🌙';
        }
    });
}

let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
    const header = document.getElementById('mainHeader');
    if (!header || header.style.display === 'none') return;
    if (window.scrollY > lastScrollY && window.scrollY > 80) {
        header.classList.add('hide-header');
    } else if (window.scrollY < lastScrollY) {
        header.classList.remove('hide-header');
    }
    lastScrollY = window.scrollY;
});

document.getElementById('startSimulatorDirectBtn').onclick = () => {
    document.getElementById('splashScreen').style.display = 'none';
    document.getElementById('mainHeader').style.display = 'flex';
    document.getElementById('tabsWrapper').style.display = 'flex';
    document.getElementById('footer').style.display = 'block';

    initDarkMode();
    initSmoothScrollTabs();

    document.getElementById('helpBtn')?.addEventListener('click', () => {
        alert('🤖 راهنمای هوشمند: برای راهنمایی هر فیلد روی علامت (?) کنار آن کلیک کنید یا فیلد را فوکوس کنید.');
    });

    renderWizard();
    buildTextualSidebar();
    currentTextualStep = 0;
    renderTextualStep(0);

    const imgArea = document.getElementById('stepImageArea');
    if (imgArea) imgArea.onclick = () => { const img = document.getElementById('stepImage'); if (img && img.src) { let modal = document.createElement('div'); modal.className = 'modal'; modal.innerHTML = `<div class="close-modal">&times;</div><img class="modal-content" src="${img.src}">`; document.body.appendChild(modal); modal.style.display = 'flex'; modal.querySelector('.close-modal').onclick = () => modal.remove(); modal.onclick = (e) => { if (e.target === modal) modal.remove(); }; } };

    document.getElementById('clearAllDataBtn').onclick = clearAllData;
    document.getElementById('autoFillBtn').onclick = autoFillSampleData;

    document.getElementById('wizNextBtn').onclick = () => {
        if (currentWiz === 1) {
            let contractType = document.getElementById('cType')?.value;
            if (contractType !== "عرضه عمومی") {
                alert("نوع قرارداد حتماً باید 'عرضه عمومی' باشد.");
                return;
            }
            if (!validateChannelDivision()) return;
        }
        if (currentWiz === 3) {
            let validFromRaw = document.getElementById('validFrom')?.value;
            let validToRaw = document.getElementById('validTo')?.value;
            let validFrom = normalizePersianDate(validFromRaw);
            let validTo = normalizePersianDate(validToRaw);
            if (!isValidPersianDate(validFrom)) { alert("تاریخ اعتبار از نامعتبر است (مثال: 1404/01/25 یا 14040125)"); return; }
            if (!isValidPersianDate(validTo)) { alert("تاریخ اعتبار تا نامعتبر است (مثال: 1404/12/29 یا 14041229)"); return; }
            document.getElementById('validFrom').value = validFrom;
            document.getElementById('validTo').value = validTo;
        }
        saveCurrentStep();
        if (currentWiz === 0 && !contractData.va41Confirmed) { alert("لطفاً تیک تأیید ورود به VA41 را بزنید."); return; }
        if (currentWiz < totalWiz - 1) { currentWiz++; renderWizard(); }
        else {
            saveCurrentStep();
            let err = validateAll();
            if (err.length === 0) {
                if (currentWiz === 14) {
                    saveFinalContract();
                } else {
                    alert('قرارداد نهایی شد');
                }
            } else alert('خطا: ' + err.map(e => e.msg).join(','));
        }
    };

    document.getElementById('wizPrevBtn').onclick = () => { if (currentWiz > 0) { saveCurrentStep(); currentWiz--; renderWizard(); } };
    document.getElementById('textualPrevBtn').onclick = () => { if (currentTextualStep > 0) { currentTextualStep--; renderTextualStep(currentTextualStep); } };
    document.getElementById('textualNextBtn').onclick = () => { if (currentTextualStep < totalWiz - 1) { currentTextualStep++; renderTextualStep(currentTextualStep); } };

    setInterval(() => { updateSummary(); updateProgress(); }, 1000);
    setTimeout(() => { document.querySelectorAll('.btn-wiz, .btn-start, .tab-btn').forEach(btn => addRippleEffect(btn)); }, 100);
    updateProgress();
};

loadFromLocal();
updateProgress();

// متغیرها
let currentVideo = {
    src: "images/film.mp4",
    title: "ثبت قرارداد عرضه عمومی در SAP (VA41)",
    description: "در این ویدیو با فرآیند کامل ثبت قرارداد عرضه عمومی در بورس کالا و انرژی ایران با استفاده از تراکنش VA41 در SAP آشنا می‌شوید.",
    views: 1245,
    likes: 128,
    dislikes: 12,
    date: "۱۵ دی ۱۴۰۳"
};

// بارگذاری ویدیوهای مرتبط
function loadRelatedVideos() {
    const container = document.getElementById('relatedVideosList');
    if (!container) return;

    container.innerHTML = '';
    relatedVideos.forEach(video => {
        const videoItem = document.createElement('div');
        videoItem.className = 'related-item';
        videoItem.onclick = () => playVideo(video);
        videoItem.innerHTML = `
            <div class="related-thumb">
                <img src="${video.thumbnail}" alt="${video.title}" onerror="this.src='https://placehold.co/120x68/1e293b/fbbf24?text=Video'">
            </div>
            <div class="related-info">
                <div class="related-title">${video.title}</div>
                <div class="related-duration"><i class="bi bi-clock"></i> ${video.duration}</div>
            </div>
        `;
        container.appendChild(videoItem);
    });
}

// پخش ویدیو
function playVideo(video) {
    const videoPlayer = document.getElementById('trainingVideo');
    const videoTitle = document.getElementById('videoTitle');
    const videoDesc = document.getElementById('videoDesc');

    if (videoPlayer && video.src) {
        videoPlayer.src = video.src;
        videoPlayer.load();
        videoPlayer.play();
    }

    if (videoTitle) videoTitle.textContent = video.title;
    if (videoDesc) videoDesc.textContent = video.description;

    // نمایش پیام
    showMessage(`در حال پخش: ${video.title}`);
}

// لایک/دیسلایک
function setupInteractions() {
    const likeBtn = document.getElementById('likeBtn');
    const dislikeBtn = document.getElementById('dislikeBtn');
    const likeCount = document.getElementById('likeCount');
    const dislikeCount = document.getElementById('dislikeCount');

    let liked = false;
    let disliked = false;

    if (likeBtn) {
        likeBtn.addEventListener('click', () => {
            if (liked) {
                liked = false;
                currentVideo.likes--;
                likeBtn.classList.remove('active');
            } else {
                liked = true;
                currentVideo.likes++;
                likeBtn.classList.add('active');
                if (disliked) {
                    disliked = false;
                    currentVideo.dislikes--;
                    dislikeBtn.classList.remove('active');
                }
            }
            if (likeCount) likeCount.textContent = currentVideo.likes;
            if (dislikeCount) dislikeCount.textContent = currentVideo.dislikes;
        });
    }

    if (dislikeBtn) {
        dislikeBtn.addEventListener('click', () => {
            if (disliked) {
                disliked = false;
                currentVideo.dislikes--;
                dislikeBtn.classList.remove('active');
            } else {
                disliked = true;
                currentVideo.dislikes++;
                dislikeBtn.classList.add('active');
                if (liked) {
                    liked = false;
                    currentVideo.likes--;
                    likeBtn.classList.remove('active');
                }
            }
            if (likeCount) likeCount.textContent = currentVideo.likes;
            if (dislikeCount) dislikeCount.textContent = currentVideo.dislikes;
        });
    }
}

// اشتراک‌گذاری
function setupShare() {
    const shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
        shareBtn.addEventListener('click', () => {
            const url = window.location.href;
            navigator.clipboard.writeText(url).then(() => {
                showMessage('✅ لینک ویدیو کپی شد!');
            });
        });
    }
}

// بارگذاری پیوست‌ها از XML
function loadAttachmentsFromXML() {
    const xmlString = document.getElementById('moduleXmlData').innerHTML;
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlString, 'text/xml');

    if (xmlDoc.querySelector('parsererror')) {
        console.error('خطا در parse XML برای پیوست‌ها');
        return;
    }

    const attachmentsContainer = document.getElementById('attachmentsContainer');
    if (!attachmentsContainer) return;

    const files = xmlDoc.querySelectorAll('attachments file');

    if (files.length === 0) {
        attachmentsContainer.innerHTML = '<p style="text-align:center; color:#94a3b8; padding:2rem;">هیچ پیوستی برای این مبحث وجود ندارد.</p>';
        return;
    }

    let html = '<div class="attachments-grid">';

    files.forEach(file => {
        const name = file.getAttribute('name') || 'بدون نام';
        const size = file.getAttribute('size') || 'نامشخص';
        const type = file.getAttribute('type') || 'file';
        const url = file.getAttribute('url') || '#';
        const icon = getFileIcon(type);

        html += `
            <div class="attachment-card">
                <i class="bi ${icon}"></i>
                <div class="attachment-info">
                    <div class="attachment-title">${escapeHtml(name)}</div>
                    <div class="attachment-size">${size}</div>
                </div>
                <a href="${url}" class="attachment-download" download target="_blank">
                    <i class="bi bi-download"></i>
                </a>
            </div>
        `;
    });

    html += '</div>';
    attachmentsContainer.innerHTML = html;
}

// دریافت آیکون مناسب بر اساس نوع فایل
function getFileIcon(type) {
    const icons = {
        'pdf': 'bi-filetype-pdf',
        'excel': 'bi-file-earmark-excel',
        'ppt': 'bi-filetype-ppt',
        'word': 'bi-file-earmark-word',
        'zip': 'bi-file-zip',
        'image': 'bi-file-image',
        'video': 'bi-file-play',
        'text': 'bi-file-text'
    };
    return icons[type] || 'bi-file-earmark';
}

// تابع escape برای امنیت
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function (m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}


// دانلود ویدیو
function setupDownload() {
    const downloadBtn = document.getElementById('downloadVideoBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            const videoSrc = document.getElementById('trainingVideo')?.querySelector('source')?.src;
            const a = document.createElement('a');
            a.href = videoSrc;
            a.download = videoSrc.split('/').pop();
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            showMessage('✅ دانلود ویدیو شروع شد');
        });
    }
}

// نمایش پیام
function showMessage(msg) {
    const div = document.createElement('div');
    div.className = 'success-msg';
    div.innerHTML = `<i class="bi bi-check-circle"></i> ${msg}`;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3000);
}

// ========== بارگذاری بخش جمع‌بندی از XML ==========
function loadOutroFromXML() {
    const xmlString = document.getElementById('moduleXmlData').innerHTML;
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlString, 'text/xml');

    if (xmlDoc.querySelector('parsererror')) {
        console.error('خطا در parse XML برای جمع‌بندی');
        return;
    }

    const outroContainer = document.getElementById('outro-section');
    if (!outroContainer) return;

    const title = xmlDoc.querySelector('outro title')?.textContent || '🏁 جمع‌بندی';
    const description = xmlDoc.querySelector('outro description')?.textContent || '';
    const successMessage = xmlDoc.querySelector('outro successMessage')?.textContent || 'تبریک! فرآیند را با موفقیت فرا گرفتید.';

    const html = `
        <h2>${escapeHtml(title)}</h2>
        <p>${escapeHtml(description)}</p>
        <div class="success-box">${escapeHtml(successMessage)}</div>
    `;

    outroContainer.innerHTML = html;
}

// مقداردهی اولیه
document.addEventListener('DOMContentLoaded', () => {
    loadRelatedVideos();
    setupInteractions();
    setupShare();
    setupDownload();

    // بارگذاری پیوست‌ها از XML
    setTimeout(function () {
        loadAttachmentsFromXML();  // بارگذاری پیوست‌ها
        loadOutroFromXML();        // بارگذاری جمع‌بندی
    }, 100);
});