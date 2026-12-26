/**
 * The rules of the forms, loaded when a visitor starts to fill one in: pages
 * open faster. Without them (connection lost), the server still checks.
 */
export const loadInquirySchema = () =>
  import('@/lib/validations/inquiry').then(
    (module) => module.inquirySchema,
    () => null,
  );
