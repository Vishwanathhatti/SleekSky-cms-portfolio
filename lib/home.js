export function extractHomeSections(content) {
  const home = content?.pages?.find(
    (page) => page._path === '/'
  );

  if (!home) return null;

  return {
    hero: home.sitecontent.find(b => b._block === 'hero'),
    about: home.sitecontent.find(b => b._block === 'about'),
    experience: home.sitecontent.filter(b => b._block === 'experience'),
    skills: home.sitecontent.filter(b => b._block === 'skills'),
  };
}
