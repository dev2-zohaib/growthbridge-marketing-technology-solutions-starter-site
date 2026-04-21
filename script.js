const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
}

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

const validators = {
  name: (value) => value.trim().length >= 2 ? '' : 'Please enter your full name.',
  company: (value) => value.trim().length >= 2 ? '' : 'Please enter your company name.',
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Please enter a valid email address.',
  service: (value) => value.trim() ? '' : 'Please select a service.',
  message: (value) => value.trim().length >= 20 ? '' : 'Please share at least 20 characters about your needs.'
};

function setStatus(message, type) {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.className = `form-status is-visible is-${type}`;
}

function clearStatus() {
  if (!formStatus) return;
  formStatus.textContent = '';
  formStatus.className = 'form-status';
}

function setFieldError(field, message) {
  const helper = field.parentElement.querySelector('.field-error');
  if (helper) {
    helper.textContent = message;
  }
  field.classList.toggle('input-error', Boolean(message));
  field.setAttribute('aria-invalid', message ? 'true' : 'false');
}

function validateField(field) {
  const validator = validators[field.name];
  if (!validator) {
    setFieldError(field, '');
    return true;
  }

  const message = validator(field.value);
  setFieldError(field, message);
  return !message;
}

async function handleFormSubmit(event) {
  event.preventDefault();
  clearStatus();

  const fields = Array.from(contactForm.querySelectorAll('input, select, textarea'));
  const requiredFields = fields.filter((field) => validators[field.name]);
  const firstInvalid = requiredFields.find((field) => !validateField(field));

  if (firstInvalid) {
    firstInvalid.focus();
    setStatus('Please review the highlighted fields and try again.', 'error');
    return;
  }

  const action = contactForm.getAttribute('action') || '';
  const formData = new FormData(contactForm);
  const isConfiguredFormspree = contactForm.dataset.formspree === 'true' && !action.includes('your-form-id');

  if (isConfiguredFormspree) {
    try {
      const response = await fetch(action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData
      });

      if (!response.ok) {
        throw new Error('Unable to submit the form right now.');
      }

      contactForm.reset();
      setStatus('Thank you. Your inquiry has been sent successfully.', 'success');
    } catch (error) {
      setStatus('There was a problem sending your inquiry. Please try again or use the email fallback documented in the README.', 'error');
    }

    return;
  }

  const params = new URLSearchParams();
  for (const [key, value] of formData.entries()) {
    if (value) {
      params.append(key, value.toString());
    }
  }

  const subject = encodeURIComponent('GrowthBridge consultation request');
  const body = encodeURIComponent(
    `Name: ${formData.get('name') || ''}\n` +
    `Company: ${formData.get('company') || ''}\n` +
    `Email: ${formData.get('email') || ''}\n` +
    `Phone: ${formData.get('phone') || ''}\n` +
    `Service: ${formData.get('service') || ''}\n` +
    `Budget: ${formData.get('budget') || ''}\n\n` +
    `Message:\n${formData.get('message') || ''}`
  );

  window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
  setStatus('Your email client should open with a pre-filled inquiry. Update the placeholder recipient address before launch.', 'success');
}

if (contactForm) {
  contactForm.addEventListener('submit', handleFormSubmit);

  contactForm.querySelectorAll('input, select, textarea').forEach((field) => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('input-error')) {
        validateField(field);
      }
    });
  });
}
