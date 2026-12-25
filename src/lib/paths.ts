const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function sitePath(path: string) {
  return `${base}${path}`;
}

export function canonicalPath(pathname: string) {
  return pathname.slice(base.length) || '/';
}
