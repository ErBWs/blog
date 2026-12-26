export function middleware(context) {
  const { request, next, redirect } = context;
  const url = new URL(request.url);

  if (url.hostname === 'erbws.cn' || url.hostname === 'www.erbws.cn') {
    return redirect(`https://blogs.erbws.cn${url.pathname}${url.search}`, 301);
  }

  return next();
}