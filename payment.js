// RMZ Embed retained; client-side selection does not indicate a verified payment.
document.addEventListener('DOMContentLoaded',()=>{
 const buttons=[...document.querySelectorAll('.payment-method')], details=document.getElementById('payment-details'),rmz=document.getElementById('rmz-area'),actions=document.getElementById('payment-action-area');
 const hideAll=()=>{details.hidden=true;rmz.hidden=true;actions.hidden=true;details.innerHTML='';actions.innerHTML='';};
 buttons.forEach(btn=>btn.addEventListener('click',()=>{
  buttons.forEach(b=>b.setAttribute('aria-pressed','false'));btn.setAttribute('aria-pressed','true');hideAll();
  const m=btn.dataset.method;
  if(m==='online'){rmz.hidden=false;return;}
  if(m==='tabby'){details.hidden=false;details.innerHTML='<h3>التقسيط عبر تابي</h3><p>سيتم توجيهك إلى منصة التقسيط لإكمال العملية عند تفعيل الربط.</p><p class="detail-warning">ربط تابي لم يتم تفعيله بعد.</p>';return;}
  if(m==='bank'||m==='barq'){
   details.hidden=false;
   details.innerHTML='<h3>'+(m==='bank'?'بيانات التحويل البنكي':'بيانات التحويل عبر برق')+'</h3><p>سيتم عرض بيانات التحويل الخاصة بالمتجر هنا بعد إعدادها.</p><p class="detail-warning">بيانات الدفع والإنشاء الآلي للطلب غير مفعّلة في هذه النسخة التجريبية.</p><hr><h3>حساب شاهد</h3><label><input type="radio" name="shahid-account" value="new" checked> أريد إنشاء حساب جديد</label><br><p>سيقوم المتجر بإنشاء الحساب وإرسال بياناته بعد التنفيذ.</p><label><input type="radio" name="shahid-account" value="existing"> لدي حساب بالفعل</label><div id="existing-fields" hidden><label>إيميل شاهد<input type="email" autocomplete="off" placeholder="إيميل حساب شاهد"></label><label>كلمة المرور<input type="password" autocomplete="off" placeholder="كلمة المرور"></label></div>';
   details.querySelectorAll('input[name="shahid-account"]').forEach(r=>r.addEventListener('change',()=>{const box=details.querySelector('#existing-fields');box.hidden=r.value!=='existing'||!r.checked;}));
   actions.hidden=false;actions.innerHTML='<button type="button" disabled>إتمام الطلب — الربط بالسيرفر قيد الإعداد</button>';
  }
 }));
});
