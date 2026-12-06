if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

function openInstallmentWhatsApp() { window.openNexoraCheckout("tabby"); }
function loadPublicPricing() {
 const c=window.NEXORA_CONFIG;
 document.querySelectorAll('[data-price-main]').forEach(el=>el.textContent=c.online);
 document.querySelectorAll('[data-old-price]').forEach(el=>el.textContent=c.oldPrice);
 document.querySelectorAll('[data-installment-total]').forEach(el=>el.textContent=c.tabby);
 document.querySelectorAll('[data-discount]').forEach(el=>el.textContent=Math.round((1-c.online/c.oldPrice)*100)+"%");
 document.querySelectorAll('.promo-old').forEach(el=>el.textContent=c.oldPrice+" ريال");
 document.querySelectorAll('.price-promo-copy strong').forEach(el=>el.textContent=c.online+" ريال فقط!");
}
document.addEventListener("DOMContentLoaded",loadPublicPricing);
function openDirectWhatsApp() {
    const phone = window.NEXORA_CONFIG.whatsapp;
    const msg = encodeURIComponent(`مرحباً متجر Nexorasa 👋\nأستفسر عن اشتراك شاهد VIP وأحتاج المساعدة.`);
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank', 'noopener,noreferrer');
}

function toggleFaq(element) {
    const item = element.parentElement;
    item.classList.toggle('active');
}

const masterReviewsList = window.NEXORA_REVIEWS || [];

let reviewPointer = 0;
function rotateSingleReview() {
    const card = document.getElementById('reviewBarCard');
    const textEl = document.getElementById('reviewBarText');
    const authorEl = document.getElementById('reviewBarAuthor');

    if (!card || !textEl || !authorEl || !masterReviewsList.length) return;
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
function showInfo(type){if(Object.hasOwn(policyContents,type))openPolicyModal(policyContents[type]);}
function showPolicy(type){showInfo(type);}
let lastModalTrigger=null;
function openPolicyModal(item){
    const modal=document.getElementById('infoPolicyModal');
    const title=document.getElementById('infoPolicyTitle');
    const content=document.getElementById('infoPolicyContent');
    const closeBtn=modal?.querySelector('.info-policy-close');
    if(!modal||!title||!content||!item)return;
    lastModalTrigger=document.activeElement;
    title.textContent=item.title;
    content.replaceChildren();
    const parsed=new DOMParser().parseFromString(item.content,'text/html');
    function copySafe(node,parent){
      if(node.nodeType===3){parent.append(document.createTextNode(node.textContent));return;}
      if(node.nodeType!==1)return;
      const tag=node.tagName.toLowerCase();
      if(!['p','h3','strong','a'].includes(tag))return;
      const el=document.createElement(tag);
      if(tag==='a'){
        const href=node.getAttribute('href');
        if(href!=='https://wa.me/966551040375')return;
        el.href=href;el.target='_blank';el.rel='noopener noreferrer';el.className='policy-whatsapp-link';
      }
      if(node.getAttribute('dir')==='ltr'){el.dir='ltr';el.className='policy-phone';}
      for(const child of node.childNodes)copySafe(child,el);
      parent.append(el);
    }
    for(const child of parsed.body.childNodes)copySafe(child,content);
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

document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('[data-policy]').forEach(el=>el.addEventListener('click',()=>showPolicy(el.dataset.policy)));document.querySelectorAll('[data-action]').forEach(el=>el.addEventListener('click',()=>{switch(el.dataset.action){case 'whatsapp':openDirectWhatsApp();break;case 'faq':toggleFaq(el);break;case 'close-policy':closeInfoModal();break;}}));});
