type Path = `/${string}`;

/** '/en/contact' and '/contact' both give '/contact'. */
export function frenchPath(path: string): Path {
  return (path.replace(/^\/en(?=[/?#]|$)/, '') || '/') as Path;
}

/** '/contact' gives '/en/contact'. */
export function englishPath(path: string): Path {
  const french = frenchPath(path);
  return french === '/' ? '/en' : `/en${french}`;
}

export function isEnglishPath(path: string) {
  return frenchPath(path) !== path;
}
