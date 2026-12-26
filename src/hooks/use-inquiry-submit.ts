'use client';

import { useRef, useState } from 'react';
import { company } from '@/content/company';
import type { InquiryDetail } from '@/lib/validations/inquiry';
import { loadInquirySchema } from '@/lib/validations/load-inquiry';

export function useInquirySubmit(mode: 'contact' | 'devis' | 'demande-demo') {
  const inFlight = useRef(false);
  const prepared = useRef(false);
  const [status, setStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle');
  const [message, setMessage] = useState('');

  function clearFeedback() {
    setStatus('idle');
    setMessage('');
  }

  /** Wakes the server while the visitor is typing, so that sending is quick. */
  function prepare() {
    if (prepared.current) return;
    prepared.current = true;
    void loadInquirySchema();
    void fetch(`/api/${mode}`, { method: 'OPTIONS' }).catch(() => {});
  }

  async function send(
    data: FormData,
    serviceAnswers: InquiryDetail[] = [],
  ): Promise<boolean> {
    if (inFlight.current) return false;
    inFlight.current = true;
    setStatus('sending');
    setMessage('');
    try {
      const payload = {
        ...Object.fromEntries(data),
        details: serviceAnswers,
        consent: data.get('consent') === 'on',
      };
      const schema = await loadInquirySchema();
      if (schema?.safeParse(payload).success === false) {
        setStatus('error');
        setMessage(
          'Veuillez vérifier les champs obligatoires, l’adresse e-mail et le numéro de téléphone (7 à 15 chiffres). Le message doit contenir au moins 20 caractères.',
        );
        return false;
      }
      const response = await fetch(`/api/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result: unknown = await response.json();
      if (
        !response.ok ||
        !result ||
        typeof result !== 'object' ||
        !('ok' in result) ||
        result.ok !== true
      ) {
        setStatus('error');
        setMessage(
          response.status === 429
            ? 'Vous avez effectué plusieurs demandes. Merci de patienter quelques minutes avant de réessayer.'
            : response.status === 400
              ? 'Veuillez vérifier vos informations. Le message doit contenir au moins 20 caractères.'
              : `L’envoi est momentanément indisponible. Contactez-nous directement à ${company.email} ou par téléphone.`,
        );
        return false;
      }
      setStatus('success');
      setMessage(
        'Merci pour votre message. Votre demande a bien été transmise à notre équipe.',
      );
      return true;
    } catch {
      setStatus('error');
      setMessage(
        'La connexion a été interrompue. Vérifiez votre connexion ou contactez-nous directement par e-mail.',
      );
      return false;
    } finally {
      inFlight.current = false;
    }
  }

  return { status, message, prepare, send, clearFeedback };
}
