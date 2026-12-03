import type { ContactFormErrors, ContactFormValues } from '@/types/forms';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_LIKE_PATTERN = /^[+\d][\d\s().-]{6,20}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const trimmedName = values.name.trim();
  if (trimmedName.length < 2) {
    errors.name = 'Ingresa tu nombre para poder dirigirnos a ti.';
  } else if (trimmedName.length > 100) {
    errors.name = 'El nombre no debe superar los 100 caracteres.';
  }

  if (values.organization.trim().length > 120) {
    errors.organization = 'El nombre de empresa o proyecto es demasiado largo.';
  }

  const trimmedContact = values.contact.trim();
  if (!trimmedContact) {
    errors.contact = 'Indica un correo electrónico o un medio de contacto válido.';
  } else if (!EMAIL_PATTERN.test(trimmedContact) && !PHONE_LIKE_PATTERN.test(trimmedContact)) {
    errors.contact = 'Usa un correo válido (ejemplo@empresa.com) o un número telefónico con código.';
  }

  if (!values.interest.trim()) {
    errors.interest = 'Selecciona el área principal que deseas conversar.';
  }

  const trimmedChallenge = values.challenge.trim();
  if (trimmedChallenge.length < 15) {
    errors.challenge = 'Cuéntanos brevemente tu reto o idea (al menos 15 caracteres).';
  } else if (trimmedChallenge.length > 2000) {
    errors.challenge = 'Resume tu consulta en menos de 2000 caracteres.';
  }

  if (!values.consent) {
    errors.consent = 'Necesitamos tu confirmación para registrar esta solicitud cuando se habilite el envío.';
  }

  return errors;
}

export function isBotHoneypotTriggered(values: ContactFormValues): boolean {
  return values.website.trim().length > 0;
}
