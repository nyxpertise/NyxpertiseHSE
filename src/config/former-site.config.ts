// Shop addresses left in search engines by the former site, never by this one:
//   /shop/<word>/<word><digits>, /list/<digits>, /contents/<word>
//   and the same after "/index.php?" or "/?".
const formerFolder = /^\/(shop|list|contents)(\/|$)/;
const formerQuery = /^\?+(shop|list|contents)(\/|%2F)/i;

/** True for an address that belonged to the former site and has no equivalent. */
export function isFormerShop(pathname: string, search: string): boolean {
  return (
    formerFolder.test(pathname) ||
    ((pathname === '/' || pathname === '/index.php') &&
      formerQuery.test(search))
  );
}
