// Program cards, shown on the Home and Programs pages.
// Images go in public/images/programs/ (3:2 ratio works best).
export const programs = [
  {
    id: 'education',
    title: {
      en: 'Education',
      zh: '教育',
    },
    description: {
      en: '[Placeholder: short description of Education.]',
      zh: '[占位文字：教育项目简介。]',
    },
    image: '/images/programs/education.svg',
    alt: {
      en: '[Placeholder: Education image description]',
      zh: '[占位文字：教育项目图片说明]',
    },
    path: '/education',
  },
  {
    id: 'research',
    title: {
      en: 'Research',
      zh: '研究',
    },
    description: {
      en: '[Placeholder: short description of Research.]',
      zh: '[占位文字：研究项目简介。]',
    },
    image: '/images/programs/research.svg',
    alt: {
      en: '[Placeholder: Research image description]',
      zh: '[占位文字：研究项目图片说明]',
    },
    path: '/research',
  },
  {
    id: 'community-service',
    title: {
      en: 'Community Service',
      zh: '社区服务',
    },
    description: {
      en: '[Placeholder: short description of Community Service.]',
      zh: '[占位文字：社区服务项目简介。]',
    },
    image: '/images/programs/community-service.svg',
    alt: {
      en: '[Placeholder: Community Service image description]',
      zh: '[占位文字：社区服务项目图片说明]',
    },
    path: '/community-service',
  },
]
