/**
 * Vishwas Realty - Compact & High-Converting Script
 * Routes leads directly to Mangesh (+91 9270432746) via WhatsApp or Form Modal.
 */

document.addEventListener('DOMContentLoaded', () => {
  const AGENT_PHONE = '919270432746';
  const AGENT_NAME = 'Mangesh';

  const enquiryForm = document.getElementById('leadEnquiryForm');
  const directWhatsAppBtn = document.getElementById('directWhatsAppBtn');
  const modalOverlay = document.getElementById('submissionModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalLeadSummary = document.getElementById('modalLeadSummary');
  const modalDirectWhatsApp = document.getElementById('modalDirectWhatsApp');

  function getFormData() {
    return {
      name: document.getElementById('clientName')?.value.trim() || '',
      phone: document.getElementById('clientPhone')?.value.trim() || '',
      intent: document.getElementById('clientIntent')?.value || 'Buy',
      category: document.getElementById('clientCategory')?.value || '2 BHK Flat',
      budget: document.getElementById('clientBudget')?.value.trim() || 'Open / Flexible',
      location: document.getElementById('clientLocation')?.value.trim() || 'Pune',
      message: document.getElementById('clientMessage')?.value.trim() || ''
    };
  }

  function formatWhatsAppText(data) {
    let text = `Hello ${AGENT_NAME} (Vishwas Realty),\n`;
    text += `I would like to enquire about properties.\n\n`;
    text += `*Name:* ${data.name}\n`;
    if (data.phone) text += `*Mobile:* ${data.phone}\n`;
    text += `*Looking To:* ${data.intent}\n`;
    text += `*Property Type:* ${data.category}\n`;
    text += `*Budget:* ${data.budget}\n`;
    text += `*Preferred Area:* ${data.location || 'Pune'}\n`;
    if (data.message) {
      text += `*Requirement Details:* ${data.message}\n`;
    }
    text += `\nPlease connect with me for available verified options.`;
    return encodeURIComponent(text);
  }

  function openModal(data) {
    if (!modalOverlay) return;

    if (modalLeadSummary) {
      modalLeadSummary.innerHTML = `
        <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
        <p><strong>Requirement:</strong> ${escapeHtml(data.intent)} - ${escapeHtml(data.category)}</p>
        <p><strong>Budget:</strong> ${escapeHtml(data.budget)}</p>
        <p><strong>Location:</strong> ${escapeHtml(data.location || 'Pune')}</p>
      `;
    }

    if (modalDirectWhatsApp) {
      const waText = formatWhatsAppText(data);
      modalDirectWhatsApp.href = `https://wa.me/${AGENT_PHONE}?text=${waText}`;
    }

    modalOverlay.classList.add('active');
  }

  function closeModal() {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // Handle Form Submission
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = getFormData();

      if (!data.name || !data.phone) {
        alert('Please provide both your Name and Mobile Number.');
        return;
      }

      if (data.phone.replace(/\D/g, '').length < 10) {
        alert('Please enter a valid 10-digit mobile number.');
        return;
      }

      openModal(data);
      enquiryForm.reset();
    });
  }

  // Handle Direct WhatsApp Button in Form
  if (directWhatsAppBtn) {
    directWhatsAppBtn.addEventListener('click', () => {
      const data = getFormData();
      const waText = formatWhatsAppText(data);
      window.open(`https://wa.me/${AGENT_PHONE}?text=${waText}`, '_blank');
    });
  }

  // Escape HTML helper
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Dynamic Year in Footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
