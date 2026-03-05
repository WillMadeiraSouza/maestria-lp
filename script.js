/* ============================================
   MAESTRIA EMPRESARIAL — LANDING PAGE
   Script Principal
   ============================================ */

// ============================
// CONFIGURAÇÕES — ALTERE AQUI
// ============================
const CHECKOUT_URL = "https://SEU-CHECKOUT-AQUI";
const N8N_WEBHOOK_URL = "https://SEU-WEBHOOK-N8N-AQUI";
const PRIVACY_URL = "/privacidade";
const DEBUG = false;

// ============================
// UTILITÁRIOS
// ============================

/**
 * Captura parâmetros UTM da URL atual
 */
function getUTMs() {
  const params = new URLSearchParams(window.location.search);
  const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id'];
  const utms = {};
  utmKeys.forEach(key => {
    const val = params.get(key);
    if (val) utms[key] = val;
  });
  return utms;
}

/**
 * Constrói URL de checkout com UTMs preservados
 */
function buildCheckoutURL() {
  const utms = getUTMs();
  const url = new URL(CHECKOUT_URL);
  Object.entries(utms).forEach(([key, val]) => {
    url.searchParams.set(key, val);
  });
  return url.toString();
}

/**
 * Log condicional para debug
 */
function debugLog(...args) {
  if (DEBUG) console.log('[Maestria LP]', ...args);
}

/**
 * Salva payload no localStorage para retry futuro
 */
function savePayloadForRetry(payload) {
  try {
    localStorage.setItem('maestria_lead_payload', JSON.stringify(payload));
    localStorage.setItem('maestria_lead_timestamp', new Date().toISOString());
    debugLog('Payload salvo para retry:', payload);
  } catch (e) {
    debugLog('Erro ao salvar payload:', e);
  }
}

/**
 * Recupera payload salvo do localStorage
 */
function getSavedPayload() {
  try {
    const payload = localStorage.getItem('maestria_lead_payload');
    return payload ? JSON.parse(payload) : null;
  } catch (e) {
    return null;
  }
}

/**
 * Limpa payload salvo
 */
function clearSavedPayload() {
  localStorage.removeItem('maestria_lead_payload');
  localStorage.removeItem('maestria_lead_timestamp');
}

// ============================
// MODAL
// ============================
const modal = document.getElementById('lead-modal');
const modalOverlay = modal.querySelector('.modal-overlay');
const modalClose = modal.querySelector('.modal-close');
const openModalBtns = document.querySelectorAll('.open-modal');
const leadForm = document.getElementById('lead-form');
const formErrorMessage = document.getElementById('form-error-message');
const submitBtn = document.getElementById('form-submit-btn');
const retryBtn = document.getElementById('retry-btn');
const continueBtn = document.getElementById('continue-btn');

let lastPayload = null;

function openModal() {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  // Reset form state
  formErrorMessage.hidden = true;
  leadForm.style.display = '';
  submitBtn.querySelector('.btn-text').hidden = false;
  submitBtn.querySelector('.btn-loading').hidden = true;
  submitBtn.disabled = false;
  // Focus first input
  setTimeout(() => {
    document.getElementById('lead-name').focus();
  }, 100);
  debugLog('Modal aberto');
}

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
  debugLog('Modal fechado');
}

openModalBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  });
});

modalOverlay.addEventListener('click', closeModal);
modalClose.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // Close modal if open
    if (modal.classList.contains('active')) {
      closeModal();
    }
    // Close lightbox if open
    if (lightbox.classList.contains('active')) {
      closeLightbox();
    }
  }
});

// ============================
// VALIDAÇÃO DO FORMULÁRIO
// ============================
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePhone(phone) {
  // Remove tudo que não é número
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 11;
}

function formatPhone(value) {
  const digits = value.replace(/\D/g, '');
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0,2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0,2)}) ${digits.slice(2,6)}-${digits.slice(6)}`;
  return `(${digits.slice(0,2)}) ${digits.slice(2,7)}-${digits.slice(7,11)}`;
}

// Máscara de telefone
const phoneInput = document.getElementById('lead-phone');
phoneInput.addEventListener('input', (e) => {
  const cursorPos = e.target.selectionStart;
  const oldLength = e.target.value.length;
  e.target.value = formatPhone(e.target.value);
  const newLength = e.target.value.length;
  const newPos = cursorPos + (newLength - oldLength);
  e.target.setSelectionRange(newPos, newPos);
});

function clearErrors() {
  document.querySelectorAll('.form-error').forEach(el => el.textContent = '');
  document.querySelectorAll('.form-group input').forEach(el => el.classList.remove('error'));
}

function showError(fieldId, message) {
  const errorEl = document.getElementById(`error-${fieldId}`);
  const inputEl = document.getElementById(`lead-${fieldId}`);
  if (errorEl) errorEl.textContent = message;
  if (inputEl) inputEl.classList.add('error');
}

function validateForm() {
  clearErrors();
  let valid = true;

  const name = document.getElementById('lead-name').value.trim();
  const email = document.getElementById('lead-email').value.trim();
  const phone = document.getElementById('lead-phone').value.trim();
  const lgpd = document.getElementById('lead-lgpd').checked;

  if (!name || name.length < 3) {
    showError('name', 'Por favor, informe seu nome completo.');
    valid = false;
  }

  if (!email || !validateEmail(email)) {
    showError('email', 'Por favor, informe um e-mail válido.');
    valid = false;
  }

  if (!phone || !validatePhone(phone)) {
    showError('phone', 'Por favor, informe um telefone válido.');
    valid = false;
  }

  if (!lgpd) {
    showError('lgpd', 'Você precisa concordar com a Política de Privacidade.');
    valid = false;
  }

  return valid;
}

// ============================
// ENVIO DO FORMULÁRIO
// ============================
async function submitForm(payload) {
  debugLog('Enviando payload:', payload);

  const response = await fetch(N8N_WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  return response;
}

leadForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  const name = document.getElementById('lead-name').value.trim();
  const email = document.getElementById('lead-email').value.trim();
  const phone = document.getElementById('lead-phone').value.trim();
  const utms = getUTMs();

  const payload = {
    name,
    email,
    phone,
    lgpd_consent: true,
    lgpd_consent_date: new Date().toISOString(),
    page_url: window.location.href,
    referrer: document.referrer || '',
    user_agent: navigator.userAgent,
    ...utms,
    submitted_at: new Date().toISOString(),
  };

  lastPayload = payload;

  // UI: loading state
  submitBtn.querySelector('.btn-text').hidden = true;
  submitBtn.querySelector('.btn-loading').hidden = false;
  submitBtn.disabled = true;
  formErrorMessage.hidden = true;

  try {
    await submitForm(payload);
    clearSavedPayload();
    debugLog('Envio bem-sucedido. Redirecionando...');
    window.location.href = buildCheckoutURL();
  } catch (error) {
    debugLog('Erro no envio:', error);
    savePayloadForRetry(payload);
    // Show error UI
    submitBtn.querySelector('.btn-text').hidden = false;
    submitBtn.querySelector('.btn-loading').hidden = true;
    submitBtn.disabled = false;
    leadForm.style.display = 'none';
    formErrorMessage.hidden = false;
  }
});

// Retry button
retryBtn.addEventListener('click', async () => {
  const payload = lastPayload || getSavedPayload();
  if (!payload) {
    // Reshow form
    leadForm.style.display = '';
    formErrorMessage.hidden = true;
    return;
  }

  retryBtn.textContent = 'Enviando...';
  retryBtn.disabled = true;

  try {
    await submitForm(payload);
    clearSavedPayload();
    debugLog('Retry bem-sucedido. Redirecionando...');
    window.location.href = buildCheckoutURL();
  } catch (error) {
    debugLog('Retry falhou:', error);
    retryBtn.textContent = 'Tentar novamente';
    retryBtn.disabled = false;
  }
});

// Continue anyway button
continueBtn.addEventListener('click', () => {
  debugLog('Usuário optou por continuar mesmo assim.');
  window.location.href = buildCheckoutURL();
});

// ============================
// FAQ ACCORDION
// ============================
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(button => {
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    const answerId = button.getAttribute('aria-controls');
    const answer = document.getElementById(answerId);

    // Close all others
    faqQuestions.forEach(otherBtn => {
      if (otherBtn !== button) {
        otherBtn.setAttribute('aria-expanded', 'false');
        const otherAnswerId = otherBtn.getAttribute('aria-controls');
        const otherAnswer = document.getElementById(otherAnswerId);
        if (otherAnswer) otherAnswer.hidden = true;
      }
    });

    // Toggle current
    button.setAttribute('aria-expanded', !expanded);
    answer.hidden = expanded;
  });
});

// ============================
// GALERIA LIGHTBOX
// ============================
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('.lightbox-img');
const lightboxClose = lightbox.querySelector('.lightbox-close');
const lightboxPrev = lightbox.querySelector('.lightbox-prev');
const lightboxNext = lightbox.querySelector('.lightbox-next');
const galleryItems = document.querySelectorAll('.gallery-item');
let currentGalleryIndex = 0;

function openLightbox(index) {
  currentGalleryIndex = index;
  const img = galleryItems[index].querySelector('img');
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
  debugLog('Lightbox aberto, índice:', index);
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
  lightboxImg.src = '';
}

function prevImage() {
  currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
  const img = galleryItems[currentGalleryIndex].querySelector('img');
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
}

function nextImage() {
  currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
  const img = galleryItems[currentGalleryIndex].querySelector('img');
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
}

galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => openLightbox(index));
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', prevImage);
lightboxNext.addEventListener('click', nextImage);

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'ArrowLeft') prevImage();
  if (e.key === 'ArrowRight') nextImage();
});

// ============================
// STICKY CTA MOBILE
// ============================
const stickyCta = document.getElementById('sticky-cta');
const heroSection = document.getElementById('dobra-1');

function handleStickyCta() {
  if (window.innerWidth > 768) {
    stickyCta.hidden = true;
    return;
  }

  const heroRect = heroSection.getBoundingClientRect();
  const heroBottom = heroRect.bottom;

  if (heroBottom < 0) {
    stickyCta.hidden = false;
  } else {
    stickyCta.hidden = true;
  }
}

window.addEventListener('scroll', handleStickyCta, { passive: true });
window.addEventListener('resize', handleStickyCta, { passive: true });

// Initial check
handleStickyCta();

// ============================
// RETRY PENDENTE (ao carregar)
// ============================
(function checkPendingRetry() {
  const saved = getSavedPayload();
  if (saved) {
    debugLog('Payload pendente encontrado no localStorage:', saved);
    // Tenta enviar silenciosamente
    submitForm(saved)
      .then(() => {
        clearSavedPayload();
        debugLog('Retry automático bem-sucedido.');
      })
      .catch(() => {
        debugLog('Retry automático falhou. Payload permanece salvo.');
      });
  }
})();

// ============================
// SMOOTH SCROLL PARA LINKS INTERNOS
// ============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

debugLog('Landing page inicializada com sucesso.');
debugLog('Checkout URL:', CHECKOUT_URL);
debugLog('Webhook URL:', N8N_WEBHOOK_URL);
debugLog('UTMs capturados:', getUTMs());
