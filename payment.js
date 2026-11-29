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
   details.innerHTML='<h3>'+(m==='bank'?'بيانات التحويل البنكي':'بيانات التحويل عبر برق')+'</h3><p>سيتم عرض بيانات التحويل الخاصة بالمتجر هنا بعد إعدادها.</p><p class="detail-warning"></p><hr><h3>حساب شاهد</h3><label class="account-choice"><input type="radio" name="shahid-account" value="new" checked><span>تسجيل حساب جديد في شاهد</span></label><p class="account-help">سيقوم المتجر بإنشاء الحساب وإرسال بياناته بعد التنفيذ.</p><label class="account-choice"><input type="radio" name="shahid-account" value="existing"><span>لدي حساب بالفعل</span></label><div class="existing-fields" id="existing-fields" hidden><label>الإيميل<input type="email" autocomplete="off" placeholder="أدخل إيميل شاهد" disabled></label><label>كلمة المرور<input type="password" autocomplete="off" placeholder="أدخل كلمة مرور شاهد" disabled></label></div>';
   details.querySelectorAll('input[name="shahid-account"]').forEach(r=>r.addEventListener('change',()=>{const box=details.querySelector('#existing-fields');const show=r.value==='existing'&&r.checked;box.hidden=!show;box.querySelectorAll('input').forEach(field=>{field.required=show;field.disabled=!show;});}));
   actions.hidden=false;actions.innerHTML='<button type="button" disabled>إتمام الطلب</button>';
  }
 }));
});
