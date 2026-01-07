export function extractAbout(content) {
  const homePage = content?.pages?.find(
    (page) => page._path === '/'
  );

  if (!homePage) return null;

  return homePage.sitecontent?.find(
    (block) => block._block === 'about'
  );
}
