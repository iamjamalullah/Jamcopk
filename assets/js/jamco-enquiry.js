function toggleCategoryMobileMenu() {
  const drawer = document.getElementById('mobile-drawer');
  if (!drawer) return;
  drawer.classList.toggle('open');
}

async function handleCategoryEnquirySubmit(event) {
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

  const payload = {
    full_name: fullName,
    company_name: company,
    email: email,
    phone: phone,
    service: service,
    quantity: quantity,
    city: city,
    notes: notes,
    company_website: ''
  };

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
  const mailUrl = `mailto:info@jamco.pk?subject=${encodeURIComponent('RFQ: ' + service + ' - ' + company)}&body=${encoded}`;

  let serverDelivered = false;
  try {
    const res = await fetch('/api/enquiry.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const json = await res.json();
      if (json && json.ok) {
        serverDelivered = true;
      }
    }
  } catch (_) {
    serverDelivered = false;
  }

  function fireLeadEvent(method) {
    if (typeof window.jamcoTrackEvent === 'function') {
      window.jamcoTrackEvent('generate_lead', {
        event_category: 'B2B Enquiry',
        method: method,
        event_label: service
      });
    } else if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        event_category: 'B2B Enquiry',
        method: method,
        event_label: service
      });
    }
  }

  if (statusEl) {
    statusEl.className = 'form-status success';
    if (serverDelivered) {
      fireLeadEvent('category_form_php');
      statusEl.innerHTML = `Thank you! Your enquiry for <strong>${company}</strong> has been submitted to <strong>info@jamco.pk</strong>. Need faster response? <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;color:#065F46;">Chat on WhatsApp</a>.`;
      form.reset();
    } else {
      statusEl.innerHTML = `Enquiry validated for <strong>${company}</strong>. <a id="eq-fallback-wa" href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;color:#065F46;">Click here to send via WhatsApp (+92 333 722 1552)</a> or <a id="eq-fallback-mail" href="${mailUrl}" style="text-decoration:underline;color:#065F46;">send via email (info@jamco.pk)</a>.`;
      const waEl = document.getElementById('eq-fallback-wa');
      const mailEl = document.getElementById('eq-fallback-mail');
      if (waEl) waEl.addEventListener('click', () => fireLeadEvent('category_form_whatsapp'), { once: true });
      if (mailEl) mailEl.addEventListener('click', () => fireLeadEvent('category_form_email'), { once: true });
    }
  }
}
