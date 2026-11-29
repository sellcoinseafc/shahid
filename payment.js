// صفحة دفع ثابتة: لا تجمع بيانات شخصية ولا تخزن بيانات العميل.
document.addEventListener('DOMContentLoaded', () => {
  const buttons = [...document.querySelectorAll('.payment-method')];
  const details = document.getElementById('payment-details');
  const rmz = document.getElementById('rmz-area');
  const actions = document.getElementById('payment-action-area');
  const whatsappNumber = '966551040375';
  const product = 'اشتراك شاهد VIP لمدة 3 أشهر';
  const price = '69 ريال';

  function clearPanels() {
    details.hidden = true;
    rmz.hidden = true;
    actions.hidden = true;
    details.replaceChildren();
    actions.replaceChildren();
  }

  function openWhatsApp(method, request) {
    const message = [
      'مرحباً، أرغب بالشراء.',
      '',
      'الاشتراك: ' + product,
      'السعر: ' + price,
      'طريقة الدفع: ' + method,
      '',
      request
    ].join('\n');
    const url = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(item => item.setAttribute('aria-pressed', 'false'));
    button.setAttribute('aria-pressed', 'true');
    clearPanels();

    const method = button.dataset.method;
    if (method === 'online') {
      rmz.hidden = false;
      return;
    }

    details.hidden = false;
    actions.hidden = false;

    const title = document.createElement('h3');
    const description = document.createElement('p');
    title.textContent = method === 'bank' ? 'التحويل البنكي' : method === 'barq' ? 'برق' : 'التقسيط';
    description.textContent = method === 'bank'
      ? 'سيتم تجهيز رسالة لطلب رقم الحساب البنكي.'
      : method === 'barq'
        ? 'سيتم تجهيز رسالة لطلب رقم الجوال للتحويل عبر برق.'
        : 'سيتم تجهيز رسالة لطلب رابط الدفع بالتقسيط.';
    details.append(title, description);

    const cta = document.createElement('button');
    cta.type = 'button';
    cta.textContent = 'إرسال الطلب عبر واتساب';
    cta.addEventListener('click', () => {
      const paymentMethod = method === 'bank' ? 'تحويل بنكي' : method === 'barq' ? 'برق' : 'تقسيط';
      const request = method === 'bank'
        ? 'رجاءً تزويدي برقم الحساب لإتمام عملية الدفع.'
        : method === 'barq'
          ? 'رجاءً تزويدي برقم الجوال للتحويل عبر برق.'
          : 'رجاءً تزويدي برابط الدفع لإتمام عملية التقسيط.';
      openWhatsApp(paymentMethod, request);
    });
    actions.append(cta);
  }));
});
