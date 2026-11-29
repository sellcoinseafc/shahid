if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

let installmentTotal=69;
function openInstallmentWhatsApp() {
    const phone = "966551040375";
    const prodName = 'اشتراك شاهد VIP (3 أشهر)';
    const part = installmentTotal / 4;
    const msg = encodeURIComponent(`مرحباً متجر Nexorasa 👋
أرغب بتقسيط منتج: ${prodName}
عبر خدمة التقسيط (تمارا / تابي)
إجمالي التقسيط: ${installmentTotal.toFixed(2)} ريال
عدد الدفعات: 4
قيمة كل دفعة: ${part.toFixed(2)} ريال

يرجى تزويدي برابط الدفع والتفعيل المباشر.`);
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank', 'noopener,noreferrer');
}

function animateOfferPrice(el, start, end) {
    const from = Number(start), to = Number(end);
    if (!el || !Number.isFinite(from) || !Number.isFinite(to)) { if(el) el.textContent=String(end); return; }
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent=to.toLocaleString('ar-SA'); return; }
    const duration=850, startTime=performance.now();
    function frame(now){
        const t=Math.min(1,(now-startTime)/duration);
        const eased=1-Math.pow(1-t,3);
        const value=Math.round(from+(to-from)*eased);
        el.textContent=value.toLocaleString('ar-SA');
        if(t<1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}

async function loadPublicPricing() {
    try {
        const r = await fetch('/api/content');
        if (!r.ok) return;
        const d = await r.json();
        const c = d.content || {};
        installmentTotal = Number(c.installmentTotal ?? c.price ?? 69);
        const price = Number(c.price ?? 69);
        const oldPrice = Number(c.oldPrice ?? 130);
        const totalText = installmentTotal.toLocaleString('ar-SA', {maximumFractionDigits:2});
        const partText = (installmentTotal/4).toLocaleString('ar-SA', {maximumFractionDigits:2});
        
        const mainPriceEl = document.querySelector('.pricing-purchase-box [data-price-main]');
        const stickyPriceEls = document.querySelectorAll('.mobile-sticky-footer [data-price-main]');
        if (mainPriceEl) animateOfferPrice(mainPriceEl, oldPrice, price);
        stickyPriceEls.forEach(el => el.textContent = price.toLocaleString('ar-SA'));
        document.querySelectorAll('[data-installment-total]').forEach(el => el.textContent = totalText);
        document.querySelectorAll('[data-installment-part]').forEach(el => el.textContent = partText);
        document.querySelectorAll('[data-old-price]').forEach(el => el.textContent = oldPrice.toLocaleString('ar-SA'));
    } catch (e) {}
}
function openDirectWhatsApp() {
    const phone = "966551040375";
    const msg = encodeURIComponent(`مرحباً متجر Nexorasa 👋\nأستفسر عن اشتراك شاهد VIP وأحتاج المساعدة.`);
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank', 'noopener,noreferrer');
}

function toggleFaq(element) {
    const item = element.parentElement;
    item.classList.toggle('active');
}

const masterReviewsList = [
    { name: "نورة العتيبي", comment: "التفعيل ما أخذ دقايق، يعطيهم العافية." },
    { name: "سارة القحطاني", comment: "خدمة ولا أروع، أنصح بالتعامل معه." },
    { name: "فاطمة العمري", comment: "تجربة سلسة وسريعة جداً." },
    { name: "منيرة السبيعي", comment: "تفعيل فوري وبدون أي تعقيد." },
    { name: "ريم المطيري", comment: "مصداقية عالية وسرعة في الرد." },
    { name: "أريج الغامدي", comment: "كل شي شغال تمام وزي العسل." },
    { name: "هتون الزهراني", comment: "متجر ثقة وصادق بتعاملهم." },
    { name: "سارة الدوسري", comment: "تجربة موفقة وراح أعتمد المتجر." },
    { name: "ابتسام الحربي", comment: "الله يرزقهم، سرعة وثقة." },
    { name: "وجدان الحارثي", comment: "تفعيل مباشر ومضمون 100%." },
    { name: "غادة الشمري", comment: "خدمة عملاء راقية ومحترفة." },
    { name: "لمياء التميمي", comment: "أسرع متجر تعاملت معه بحياتي." },
    { name: "ريماس الشهري", comment: "من أروع المتاجر اللي تعاملت معها." },
    { name: "منى المطيري", comment: "اشتراك شغال وبأفضل صورة." },
    { name: "روان البقمي", comment: "تعامل جداً راقي وسريع." },
    { name: "هيفاء العتيبي", comment: "تجربة ممتازة ومرضية جداً." },
    { name: "بشرى القحطاني", comment: "خدمة سريعة وموثوقة، شكراً لكم." },
    { name: "غلا السبيعي", comment: "جربت أكثر من مرة ودايم على العهد." },
    { name: "رهف الزهراني", comment: "كل شي واضح وبسيط." },
    { name: "يارا الغامدي", comment: "يعطيهم العافية على الإنجاز السريع." },
    { name: "عالية الحربي", comment: "خدمة احترافية بمعنى الكلمة." },
    { name: "جواهر الدوسري", comment: "ما قصروا معي أبداً، الله يسعدهم." },
    { name: "حنان الشمري", comment: "اشتراك نظيف وشغال بدون توقف." },
    { name: "هدى العتيبي", comment: "سهولة في الطلب وسرعة في التنفيذ." },
    { name: "ديمة التميمي", comment: "شكراً على الأمانة والسرعة." },
    { name: "مروج المطيري", comment: "أفضل سعر وأسرع تفعيل." },
    { name: "شروق القحطاني", comment: "تجربة مريحة وتستاهل كل ريال." },
    { name: "سماح الحربي", comment: "يعطيهم العافية، خدمة ولا أسهل." },
    { name: "رغد السبيعي", comment: "متجر متكامل وأمورهم تمام." },
    { name: "موضي الحارثي", comment: "التفعيل وصلني قبل ما أخلص تحويل." },
    { name: "أماني الزهراني", comment: "خدمة واضحة وبدون لف ودوران." },
    { name: "جنان الغامدي", comment: "تعامل احترافي وسريع للغاية." },
    { name: "ليان الشمري", comment: "كل شي تمام والاشتراك شغال 100%." },
    { name: "ندى الدوسري", comment: "شكراً لحسن التجاوب والسرعة." },
    { name: "ميادة العتيبي", comment: "متجر معتمد وصادق." },
    { name: "وسن المطيري", comment: "تجربة تستحق التكرار بالتأكيد." },
    { name: "رناد القحطاني", comment: "تفعيل فوري وما طول نهائياً." },
    { name: "رؤى الحربي", comment: "خدمة عملاء متجاوبة طوال الوقت." },
    { name: "حوراء السبيعي", comment: "الله يبيض وجيهكم على المصداقية." },
    { name: "بنان الحارثي", comment: "سرعة إنجاز غير معتادة، شكراً لكم." },
    { name: "ريان الزهراني", comment: "كل التقدير للقائمين على المتجر." },
    { name: "مزن الغامدي", comment: "اشتراك مضمون وخدمة سريعة." },
    { name: "سلطانة الشمري", comment: "ما واجهت أي مشكلة أبداً." },
    { name: "غزلان الدوسري", comment: "تعاملهم يخليك تطلب وأنت مغمض." },
    { name: "دانة العتيبي", comment: "شكراً لطاقم العمل على السرعة." },
    { name: "شموس المطيري", comment: "متجر يفرض احترامه بمصداقيته." },
    { name: "فوزية القحطاني", comment: "الخدمة وصلتني بأسرع وقت ممكن." },
    { name: "ميرال الحربي", comment: "تنظيم وترتيب وسرعة في التنفيذ." },
    { name: "سديم السبيعي", comment: "يعطيهم العافية على الشغل النظيف." },
    { name: "حور الحارثي", comment: "خدمة فوق الخيال وسرعة فائقة." },
    { name: "بثينة الزهراني", comment: "كل الاحترام لمتجركم الراقي." },
    { name: "نسرين الغامدي", comment: "تفعيل فوري وبدون أي مشاكل تقنية." },
    { name: "جود الشمري", comment: "تجربة شراء ناجحة بكل المقاييس." },
    { name: "آلاء الدوسري", comment: "سرعة، أمان، واحترافية عالية." },
    { name: "لميس العتيبي", comment: "شكراً من القلب على الخدمة السريعة." },
    { name: "سلاف المطيري", comment: "المتجر المفضل عندي للاشتراكات." },
    { name: "هيا القحطاني", comment: "اشتراك شغال وبجودة عالية جداً." },
    { name: "ريناد الحربي", comment: "تعامل راقي وسرعة في إنجاز الطلب." },
    { name: "ميساء السبيعي", comment: "كل شيء كان أسرع مما توقعت." },
    { name: "فجر الحارثي", comment: "يعطيهم العافية على الدعم السريع." },
    { name: "وتين الزهراني", comment: "ثقة وأمانة وسرعة في التنفيذ." },
    { name: "رشا الغامدي", comment: "تجربة رائعة ومفيدة جداً." },
    { name: "شهد الشمري", comment: "خدمة تبيض الوجه، شكراً لكم." },
    { name: "مريم الدوسري", comment: "اشتراك نظامي وما فيه أي ملاحظات." },
    { name: "فدوى العتيبي", comment: "شكراً لتواجدكم الدائم وسرعة ردكم." },
    { name: "ديما المطيري", comment: "متجر يستاهل كل دعم." },
    { name: "بيان القحطاني", comment: "تفعيل فوري وخدمة تفتح النفس." },
    { name: "وسام الحربي", comment: "تجربة راقية من متجر راقي." },
    { name: "وجد السبيعي", comment: "كل شي شغال زي ما تمنيت وأكثر." },
    { name: "لولوة الحارثي", comment: "يعطيهم العافية على المصداقية العالية." },
    { name: "عقيل الزهراني", comment: "خدمة سريعة والناس هذي أمينة." },
    { name: "غيداء الغامدي", comment: "شكراً على الاحترافية في التعامل." },
    { name: "عهد الشمري", comment: "تفعيل سريع وما احتاج أي انتظار." },
    { name: "راكان الدوسري", comment: "تجربة ولا أسهل ولا أسرع." },
    { name: "أثير العتيبي", comment: "متجر يحل لك الأمور بثواني." },
    { name: "وليد المطيري", comment: "كل الشكر والتقدير لخدمة العملاء." },
    { name: "لينا القحطاني", comment: "اشتراك شغال بدون أي تقطيع." },
    { name: "فراس الحربي", comment: "تعاملهم قمة في الأخلاق والسرعة." },
    { name: "حلا السبيعي", comment: "تجربة ممتعة وسهلة للغاية." },
    { name: "تركي الحارثي", comment: "يعطيهم العافية على الوضوح والسرعة." },
    { name: "شروق الزهراني", comment: "خدمة فاعلة وسريعة الاستجابة." },
    { name: "معاذ الغامدي", comment: "شكراً على الالتزام بالمواعيد." },
    { name: "بسيل الشمري", comment: "متجر يغنيك عن باقي المتاجر." },
    { name: "مهند الدوسري", comment: "تفعيل فوري وبدون أي تعقيدات." },
    { name: "رنيم العتيبي", comment: "تجربة تشرح الصدر، شكراً لكم." },
    { name: "فيصل المطيري", comment: "كل الاحترام لسرعة إنجازكم." },
    { name: "سديم القحطاني", comment: "اشتراك شغال والوضع في السليم." },
    { name: "عاصم الحربي", comment: "تعامل سريع وراقي جداً." },
    { name: "أفنان السبيعي", comment: "شكراً على ثقتكم وحسن خدمتكم." },
    { name: "ريهام الحارثي", comment: "متجر محترف بكل ما تحمله الكلمة من معنى." },
    { name: "يزيد الزهراني", comment: "خدمة تخدمك بكل صراحة وبدون تعقيد." },
    { name: "خالد الغامدي", comment: "تفعيل وصلني بالوقت المحدد تماماً." },
    { name: "مشعل الشمري", comment: "تجربة شراء ولا أروع." },
    { name: "سامي الدوسري", comment: "يعطيهم العافية على المتابعة والحرص." },
    { name: "فهد العتيبي", comment: "خدمة سريعة ومريحة للآخر." },
    { name: "عادل المطيري", comment: "شكراً على جودة الخدمة المقدمة." },
    { name: "سارة الشمري", comment: "متجر يستحق النشر والترشيح." }
];

let reviewPointer = 0;
function rotateSingleReview() {
    const card = document.getElementById('reviewBarCard');
    const textEl = document.getElementById('reviewBarText');
    const authorEl = document.getElementById('reviewBarAuthor');

    if (!card || !textEl || !authorEl) return;
    card.style.opacity = '0';

    setTimeout(() => {
        const currentItem = masterReviewsList[reviewPointer];
        textEl.innerText = currentItem.comment;
        authorEl.replaceChildren();
        const nameSpan = document.createElement('span');
        nameSpan.textContent = currentItem.name;
        const verifiedSpan = document.createElement('span');
        verifiedSpan.className = 'verified-label-dark';
        verifiedSpan.textContent = '(عميل موثق ✔️)';
        authorEl.append(nameSpan, document.createTextNode(' — '), verifiedSpan);
        card.style.opacity = '1';
        reviewPointer = (reviewPointer + 1) % masterReviewsList.length;
    }, 400);
}

document.addEventListener('DOMContentLoaded', function() {
    rotateSingleReview();
    setInterval(rotateSingleReview, 4500);

    const wishlistBtn = document.getElementById('wishlistToggleBtn');
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', () => {
            const icon = wishlistBtn.querySelector('svg');
            if (wishlistBtn.classList.toggle('active')) {
                wishlistBtn.style.background = 'rgba(244, 63, 94, 0.15)';
                if(icon) icon.style.fill = '#f43f5e';
            } else {
                wishlistBtn.style.background = 'transparent';
                if(icon) icon.style.fill = 'none';
            }
        });
    }
});

const policyContents = {
 trusted:{title:"متجر موثوق",content:"<p>متجر مسجل بوثيقة العمل الحر في المملكة العربية السعودية.</p>"},
 hours:{title:"ساعات العمل",content:"<p>ساعات عمل المتجر من <strong>12:00 ظهرًا إلى 2:00 فجراً</strong>، بتوقيت مكة المكرمة، المملكة العربية السعودية.</p>"},
 customer:{title:"خدمة العملاء",content:"<p>يمكنك التواصل مع خدمة العملاء مباشرة عبر واتساب على الرقم:</p><p dir=\"ltr\" style=\"text-align:center;font-size:1.15rem;font-weight:900\">+966 55 104 0375</p><p style=\"text-align:center\"><a href=\"https://wa.me/966551040375\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"display:inline-block;background:#075e35;color:#fff;padding:10px 18px;border-radius:12px;text-decoration:none;font-weight:800\">تواصل عبر واتساب</a></p>"},
 privacy:{title:"سياسة الخصوصية – Nexorasa",content:`<h3>1. مقدمة</h3><p>نحترم خصوصية العملاء ونعمل على حماية المعلومات التي يقدمونها عند استخدام المتجر أو طلب الخدمات.</p><h3>2. المعلومات التي قد نجمعها</h3><p>قد تشمل المعلومات المقدمة من العميل، بيانات الطلب والتواصل، وما يلزم لتنفيذ الخدمة. وتعالج بيانات الدفع عبر مزودي الدفع بحسب آلياتهم.</p><h3>3. استخدام المعلومات</h3><p>نستخدم المعلومات لتنفيذ الطلبات والتواصل والدعم الفني ومعالجة المشكلات وتحسين الخدمة والامتثال للمتطلبات النظامية.</p><h3>4. حماية المعلومات</h3><p>نتخذ تدابير مناسبة لحماية المعلومات من الوصول أو الاستخدام أو الإفصاح أو التعديل غير المصرح به أو الفقد.</p><h3>5. بيانات حسابات الاشتراكات</h3><p>تستخدم البيانات اللازمة لتفعيل الاشتراك في حدود تنفيذ الخدمة، ولا تحتفظ بها بعد انتهاء الحاجة التشغيلية إلا عند وجود مسوغ نظامي.</p><h3>6. مشاركة المعلومات</h3><p>لا نبيع بيانات العملاء، وقد نشارك الحد الأدنى اللازم مع مزودي الخدمة أو الدفع أو عند طلب الجهات المختصة وفق الأنظمة.</p><h3>7. ملفات الارتباط</h3><p>قد يستخدم الموقع ملفات ارتباط أو تقنيات مماثلة لتشغيل وظائف الموقع وتحسين الأداء بحسب التقنيات المستخدمة.</p><h3>8. حقوق العميل</h3><p>يمكن للعميل طلب الوصول إلى بياناته أو تصحيحها أو حذفها حيثما يسمح النظام، عبر قنوات التواصل المتاحة.</p><h3>9. تحديث السياسة</h3><p>قد يتم تحديث السياسة عند الحاجة ونشر النسخة المحدثة على الموقع.</p><h3>10. التواصل</h3><p>يمكن التواصل مع المتجر عبر قنوات التواصل المعلنة.</p>`},
 refund:{title:"سياسة الاسترجاع والاستبدال – Nexorasa",content:`<h3>1. طبيعة المنتجات</h3><p>المنتجات المقدمة رقمية ويتم تنفيذها أو تفعيلها إلكترونيًا.</p><h3>2. بعد تنفيذ التفعيل</h3><p>بعد تفعيل المنتج أو تنفيذ الخدمة بنجاح، لا يمكن إلغاء الطلب أو استرداد قيمته لمجرد تغيير الرأي أو عدم الرغبة في الاستمرار، مع مراعاة الحالات والحقوق التي تقررها الأنظمة.</p><h3>3. قبل التنفيذ</h3><p>يمكن للعميل التواصل لطلب الإلغاء قبل بدء التنفيذ، ويخضع ذلك لحالة الطلب وإمكانية إيقاف التنفيذ.</p><h3>4. تعذر التنفيذ أو وجود خلل</h3><p>إذا لم يتم تسليم الخدمة أو ظهر خلل أو عدم مطابقة، فعلى العميل التواصل مع المتجر لمعالجة الحالة أو إعادة التنفيذ أو تقديم الحل المناسب بحسب الحالة.</p><h3>5. الاستبدال</h3><p>لا يجرى الاستبدال بعد تنفيذ الخدمة بنجاح إلا عند وجود خلل أو عدم مطابقة تستوجب المعالجة.</p><h3>6. التواصل</h3><p>يرجى تقديم بيانات الطلب عبر قنوات التواصل المعتمدة لمتابعة الحالة.</p>`},
 terms:{title:"الشروط والأحكام – Nexorasa",content:`<h3>1. مقدمة</h3><p>باستخدام المتجر أو إتمام الطلب، يوافق العميل على الشروط والأحكام بعد الاطلاع عليها.</p><h3>2. طبيعة المنتجات</h3><p>يقدم المتجر منتجات وخدمات رقمية، وتخضع آلية تنفيذها لوصف المنتج.</p><h3>3. مسؤولية العميل قبل الشراء</h3><p>يتأكد العميل من ملاءمة المنتج وقراءة وصفه وسعره وتفاصيله قبل إتمام الشراء.</p><h3>4. صحة المعلومات</h3><p>يلتزم العميل بتقديم معلومات صحيحة ودقيقة، ويتحمل آثار المعلومات غير الصحيحة أو الناقصة التي تؤثر على التنفيذ.</p><h3>5. الدفع وتنفيذ الطلب</h3><p>يبدأ تنفيذ الطلب بعد تأكيد الدفع أو العملية وفق وسيلة الدفع. وقد يتوقف التنفيذ مؤقتًا عند وجود مشكلة أو حاجة للتحقق.</p><h3>6. المنتجات الرقمية</h3><p>قد يتم تنفيذ أو تفعيل المنتجات الرقمية مباشرة أو وفق آلية المنتج. ولا يلغى الطلب بعد التنفيذ لمجرد تغيير الرأي، مع مراعاة الحقوق النظامية.</p><h3>7. بيانات الحساب</h3><p>إذا تطلب التنفيذ بيانات الحساب، يلتزم العميل بتوفير البيانات اللازمة، ويقتصر استخدام المتجر عليها بما يلزم لتنفيذ الخدمة وفق سياسة الخصوصية.</p><h3>8. مسؤولية العميل عن الحساب</h3><p>يتحمل العميل مسؤولية المحافظة على حسابه واستخدامه بعد التنفيذ، ولا يسري ذلك على الحالات الناتجة عن تقصير المتجر أو المسؤوليات النظامية.</p><h3>9. حدود المسؤولية</h3><p>لا يتحمل المتجر الأعطال أو الانقطاعات أو التغييرات لدى المنصات الخارجية الخارجة عن سيطرته، دون الإخلال بمسؤولياته عن الخدمة المقدمة.</p><h3>10. إساءة الاستخدام</h3><p>يجوز رفض أو تعليق الطلبات المرتبطة بالاحتيال أو إساءة الاستخدام أو مخالفة الشروط، مع مراعاة حقوق العميل والأنظمة.</p><h3>11. الأسعار والعروض</h3><p>يجوز تحديث الأسعار والعروض للطلبات المستقبلية. وتتعامل الحالات المرتبطة بالأخطاء الواضحة وفق الأنظمة.</p><h3>12. التواصل</h3><p>يتواصل العميل عبر القنوات المعتمدة، وقد يطلب المتجر معلومات لازمة للتحقق أو معالجة المشكلة.</p><h3>13. التعديلات</h3><p>يجوز تحديث الشروط ونشر النسخة المحدثة للمستقبل وفق الأنظمة.</p><h3>14. الالتزام بالأنظمة</h3><p>تخضع تعاملات المتجر للأنظمة المعمول بها في المملكة العربية السعودية، ولا يسقط أي بند حقًا نظاميًا للعميل.</p><h3>15. الموافقة</h3><p>إتمام الطلب يعني الاطلاع على وصف المنتج والسياسات والشروط ذات الصلة والموافقة عليها.</p>`},
 activation:{title:"سياسة تفعيل الاشتراك – Nexorasa",content:`<h3>1. طرق التفعيل</h3><p>يوفر المتجر خيارين: تسليم العميل حسابًا جديدًا من المتجر مع الاشتراك، أو تفعيل الاشتراك على حساب العميل الشخصي باستخدام بيانات لازمة قد تشمل البريد الإلكتروني وكلمة المرور، وفق اختيار العميل والاتفاق على الطلب.</p><h3>2. قيود منصة شاهد</h3><p>تخضع الاشتراكات لسياسات وشروط منصة شاهد، بما في ذلك قيود المشاهدة والأجهزة ومواقع الاستخدام وأي تحديثات تطرأ على المنصة.</p><h3>3. مسؤولية العميل عن الاستخدام</h3><p>يلتزم العميل باستخدام الاشتراك وفق شروط المنصة، وقد تفرض المنصة قيودًا أو إجراءات عند الاستخدام المخالف. ولا يتحمل المتجر مسؤولية المشكلات الناشئة عن استخدام مخالف لقيود المنصة، مع مراعاة مسؤولية المتجر عن تنفيذ الخدمة.</p><h3>4. الحسابات المقدمة من المتجر</h3><p>يتحمل العميل مسؤولية المحافظة على بيانات الحساب واستخدامه بعد تسليمه، مع استمرار التزامات المتجر المتعلقة بالخدمة والمدة المتفق عليها.</p><h3>5. التفعيل على حساب العميل</h3><p>يلتزم العميل بتقديم بيانات صحيحة والتأكد من قابلية حسابه للتفعيل. وقد يتأخر التنفيذ أو يتعذر بسبب قيود أو عوائق لدى المنصة أو الحساب، ويتواصل المتجر لمعالجة الحالة أو الاتفاق على بديل مناسب.</p><h3>6. مدة الاشتراك</h3><p>تبدأ المدة وفق تاريخ التفعيل الفعلي أو التفاصيل المعلنة للمنتج. ولا يعفي نجاح التفعيل المتجر من التزاماته المتعلقة بالمدة أو ضماناته المعلنة.</p><h3>7. التغييرات الخارجية</h3><p>قد تؤثر تحديثات المنصة على الخدمة، وتعالج الحالات المتأثرة وفق طبيعة المشكلة والالتزامات والأنظمة.</p><h3>8. الدعم الفني</h3><p>يقدم المتجر الدعم للمشكلات المتعلقة بالتفعيل أو الخدمة المباعة، ولا يضمن تجاوز القيود أو الإمكانيات التي تحددها المنصة.</p><h3>9. الموافقة</h3><p>إتمام الطلب يعني موافقة العميل على طريقة التفعيل المختارة وقيود المنصة والسياسة، دون الإخلال بحقوقه النظامية.</p>`}
};;
function showInfo(type){openPolicyModal(policyContents[type]);}
function showPolicy(type){openPolicyModal(policyContents[type]);}
let lastModalTrigger=null;
function openPolicyModal(item){
    const modal=document.getElementById('infoPolicyModal');
    const title=document.getElementById('infoPolicyTitle');
    const content=document.getElementById('infoPolicyContent');
    const closeBtn=modal?.querySelector('.info-policy-close');
    if(!modal||!title||!content||!item)return;
    lastModalTrigger=document.activeElement;
    title.textContent=item.title;
    content.innerHTML=item.content;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
    document.body.classList.add('modal-open');
    closeBtn?.focus();
}
function closeInfoModal(){
    const modal=document.getElementById('infoPolicyModal');
    if(!modal)return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
    document.body.classList.remove('modal-open');
    if(lastModalTrigger&&typeof lastModalTrigger.focus==='function')lastModalTrigger.focus();
    lastModalTrigger=null;
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeInfoModal();});
