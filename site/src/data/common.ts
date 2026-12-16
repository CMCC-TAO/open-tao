export const assetUrl = (path: string) =>
  /^[a-z][a-z\d+.-]*:/i.test(path) ? path : `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

export const navigation: [string, string][] = [
  ['overview', 'Overview'],
  ['skills', 'Home Skills'],
  ['model', 'Model'],
  ['training', 'Training'],
  ['applications', 'Applications'],
  ['papers', 'Papers'],
  ['resources', 'Resources'],
];

export const organization =
  'China Mobile Embodied Intelligence Industry Innovation Center';

export const team = {
  name: 'Embodied Model Team (TAO Team)',
  homepage: 'https://cmcc-tao.github.io/',
  rail: 'https://cmcc-tao.github.io/open-rail/',
};

export const contact = {
  email: 'zhaoyongsheng@cmhi.chinamobile.com',
  description:
    'Partnership inquiries · technical proposals · community contribution portal',
};
