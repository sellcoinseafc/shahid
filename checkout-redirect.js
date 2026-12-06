document.addEventListener("DOMContentLoaded",()=>{
 const c=window.NEXORA_CONFIG, dialog=document.getElementById("nexora-checkout");
 const methods=["online","bank","tabby"];
 const link=(message)=>"https://wa.me/"+c.whatsapp+"?text="+encodeURIComponent(message);
 const select=(method)=>{
  methods.forEach(m=>{document.getElementById("nexora-"+m).hidden=m!==method;});
  dialog.querySelectorAll("[data-nexora-method]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.nexoraMethod===method)));
 };
 window.openNexoraCheckout=(method)=>{select(method);if(!dialog.open)dialog.showModal();};
 dialog.querySelectorAll("[data-nexora-method]").forEach(b=>b.addEventListener("click",()=>select(b.dataset.nexoraMethod)));
 document.querySelectorAll(".checkout-redirect").forEach(b=>b.addEventListener("click",()=>window.openNexoraCheckout()));
 document.getElementById("nexora-close").addEventListener("click",()=>dialog.close());
 dialog.querySelectorAll("[data-nexora-price]").forEach(el=>el.textContent=c[el.dataset.nexoraPrice]);
 document.getElementById("nexora-paid-contact").href=link("مرحباً، أرجو التحقق من دفع طلب "+c.product+" عبر رمز وإكمال التفعيل. رقم الطلب: ");
 document.getElementById("nexora-bank-contact").href=link("أرغب بشراء "+c.product+" بالتحويل البنكي مقابل "+c.bank+" ريال. أرجو بيانات الحساب.");
 document.getElementById("nexora-tabby-contact").href=link("أرغب بشراء "+c.product+" عبر تابي بإجمالي "+c.tabby+" ريال. أرجو رابط الدفع وتفاصيل الدفعات.");
});