function toggleCategoryMobileMenu() {
  const drawer = document.getElementById('mobile-drawer');
  if (!drawer) return;
  drawer.classList.toggle('open');
}

function handleCategoryEnquirySubmit(event) {
  event.preventDefault();
  const form = event.target;
  const statusEl = document.getElementById('enquiry-status');
  const honeypot = form.querySelector('input[name="company_website"]');

  if (honeypot && honeypot.value.trim() !== '') {
    return;
  }

  const fullName = form.querySelector('#eq-name').value.trim();
  const company = form.querySelector('#eq-company').value.trim();
  const email = form.querySelector('#eq-email').value.trim();
  const phone = form.querySelector('#eq-phone').value.trim();
  const service = form.querySelector('#eq-service').value.trim();
  const quantity = form.querySelector('#eq-quantity').value.trim();
  const city = form.querySelector('#eq-city').value.trim();
  const notes = form.querySelector('#eq-notes').value.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const digitsOnly = phone.replace(/\D/g, '');

  if (!fullName || !company || !emailRegex.test(email) || digitsOnly.length < 10 || !service || !quantity || !city) {
    if (statusEl) {
      statusEl.className = 'form-status error';
      statusEl.textContent = 'Please complete all required fields with a valid email address and phone/WhatsApp number.';
    }
    return;
  }

  const messageLines = [
    'Hello JAMCO Sales Desk,',
    `Name: ${fullName}`,
    `Company: ${company}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone}`,
    `Required Category: ${service}`,
    `Estimated Quantity: ${quantity}`,
    `City: ${city}`
  ];
  if (notes) {
    messageLines.push(`Requirements: ${notes}`);
  }

  const encoded = encodeURIComponent(messageLines.join('\n'));
  const waUrl = `https://wa.me/923337221552?text=${encoded}`;

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', {
      event_category: 'B2B Enquiry',
      event_label: service
    });
  }

  if (statusEl) {
    statusEl.className = 'form-status success';
    statusEl.innerHTML = `Enquiry validated for <strong>${company}</strong>. Opening WhatsApp sales desk (+92 333 722 1552). You can also <a href="mailto:info@jamco.pk?subject=${encodeURIComponent('RFQ: ' + service + ' - ' + company)}&body=${encoded}" style="text-decoration:underline;color:#065F46;">send via email (info@jamco.pk)</a>.`;
  }

  window.open(waUrl, '_blank', 'noopener,noreferrer');
}
