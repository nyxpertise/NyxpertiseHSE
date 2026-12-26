export function FieldError({ error, id }: { error?: string; id: string }) {
  return error ? (
    <p className="form-error" id={id}>
      {error}
    </p>
  ) : null;
}
