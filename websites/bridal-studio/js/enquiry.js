/* ==========================================================================
   MIKKUS | Enquiry & WhatsApp Preparation Handler
   Prepares structured WhatsApp / email enquiries without faking backend submission.
   ========================================================================== */

window.MIKKUS = window.MIKKUS || {};

window.MIKKUS.initEnquiryForms = function () {
  const forms = document.querySelectorAll('[data-enquiry-form]');
  if (!forms.length) return;

  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const requiredFields = form.querySelectorAll('[data-required="true"]');
      requiredFields.forEach((field) => {
        const group = field.closest('.form-group');
        const val = field.value.trim();
        let fieldOk = val.length > 0;

        if (field.type === 'email' && val) {
          fieldOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        }
        if (field.type === 'tel' && val) {
          fieldOk = val.replace(/\D/g, '').length >= 8;
        }

        if (group) group.classList.toggle('has-error', !fieldOk);
        if (!fieldOk) isValid = false;
      });

      const statusBox = form.querySelector('[data-form-status]');
      if (!isValid) {
        if (statusBox) {
          statusBox.textContent = 'Please complete all highlighted fields before preparing your enquiry.';
          statusBox.className = 'form-status is-visible is-error';
        }
        return;
      }

      const formType = form.getAttribute('data-enquiry-type') || 'General Enquiry';
      const data = new FormData(form);
      const lines = [`*MIKKUS ${formType}*`];
      data.forEach((value, key) => {
        if (String(value).trim()) {
          lines.push(`• ${key}: ${String(value).trim()}`);
        }
      });

      const message = lines.join('\n');
      const waUrl = window.MIKKUS.buildWhatsAppUrl(message);

      try {
        sessionStorage.setItem(
          window.MIKKUS_CONFIG.storageKeys.lastEnquiry,
          JSON.stringify({
            type: formType,
            message,
            waUrl,
            preparedAt: new Date().toLocaleString()
          })
        );
      } catch {
        // Ignore session storage errors
      }

      if (statusBox) {
        statusBox.innerHTML = `
          <strong>Enquiry prepared!</strong> Because this static site has no live booking backend, your details are ready to send via WhatsApp or review on our confirmation page.
          <div style="margin-top:0.75rem;display:flex;gap:0.75rem;flex-wrap:wrap;">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm">Open in WhatsApp</a>
            <a href="${window.MIKKUS.resolvePath('pages/enquiry-confirmation.html')}" class="btn btn--secondary btn--sm">View Summary</a>
          </div>
        `;
        statusBox.className = 'form-status is-visible';
      }
    });
  });
};

window.MIKKUS.renderConfirmationPage = function () {
  const container = document.getElementById('enquirySummaryBox');
  const waBtn = document.getElementById('confirmWhatsAppBtn');
  if (!container) return;

  try {
    const raw = sessionStorage.getItem(window.MIKKUS_CONFIG.storageKeys.lastEnquiry);
    if (!raw) return;
    const data = JSON.parse(raw);

    container.innerHTML = `
      <p class="eyebrow" style="margin-bottom:0.75rem;">Prepared ${data.type}</p>
      <pre style="white-space:pre-wrap;font-family:var(--font-sans);font-size:var(--text-sm);background:var(--color-white);padding:1.25rem;border:1px solid var(--border-gold);line-height:1.7;">${data.message}</pre>
      <p class="muted-text" style="margin-top:0.75rem;">Prepared on ${data.preparedAt}</p>
    `;

    if (waBtn && data.waUrl) {
      waBtn.href = data.waUrl;
    }
  } catch {
    // Keep default fallback content
  }
};
