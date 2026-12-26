'use client';
import { useRef, useState } from 'react';
import { loadInquirySchema } from '@/lib/validations/load-inquiry';
type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export function useFormValidation({ scrollToError = true } = {}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const checking = useRef(false);
  function clearError(name: string) {
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }
  async function validate(form: HTMLFormElement) {
    // A double click must not count twice while the rules are loading.
    if (checking.current) return false;
    checking.current = true;
    const schema = await loadInquirySchema();
    checking.current = false;
    const next: Record<string, string> = {};
    let first: Field | undefined;
    for (const field of form.querySelectorAll<Field>(
      'input, select, textarea',
    )) {
      if (
        !field.name ||
        field.disabled ||
        (field instanceof HTMLInputElement && field.type === 'hidden')
      )
        continue;
      const value = field.value.trim();
      const state = field.validity;
      let error = '';
      if (
        state.valueMissing ||
        (field.required && field.type !== 'checkbox' && !value)
      )
        error =
          field.type === 'checkbox'
            ? 'Votre accord est nécessaire pour traiter la demande.'
            : 'Veuillez renseigner ce champ.';
      else if (
        state.typeMismatch ||
        (field.name === 'email' &&
          schema?.shape.email.safeParse(value).success === false)
      )
        error = 'Indiquez une adresse e-mail valide.';
      else if (
        field instanceof HTMLInputElement ||
        field instanceof HTMLTextAreaElement
      ) {
        if (value && field.minLength > 0 && value.length < field.minLength)
          error = `Saisissez au moins ${field.minLength} caractères.`;
        else if (
          field.name === 'phone' &&
          value &&
          schema?.shape.phone.safeParse(value).success === false
        )
          error = 'Indiquez un numéro comportant 7 à 15 chiffres.';
        else if (!state.valid) error = 'Vérifiez la valeur saisie.';
      } else if (!state.valid) error = 'Vérifiez la valeur saisie.';
      if (error) {
        next[field.name] = error;
        first ??= field;
      }
    }
    setErrors(next);
    if (first)
      requestAnimationFrame(() => {
        first.focus({ preventScroll: true });
        if (scrollToError)
          first.scrollIntoView({
            block: 'center',
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
              ? 'instant'
              : 'smooth',
          });
      });
    return !first;
  }
  return { errors, validate, clearError, clearErrors: () => setErrors({}) };
}
