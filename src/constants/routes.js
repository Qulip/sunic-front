export const ROUTES = {
  LANDING: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  CONTENT: '/content',
  CONTENT_DETAIL: '/content/:id',
  COMMUNITY: '/community',
  COMMUNITY_DETAIL: '/community/:id',
  POST_DETAIL: '/community/:communityId/post/:postId',
  PROFILE: '/profile',
  ADMIN: '/admin',
};

export const PUBLIC_ROUTES = [
  ROUTES.LANDING,
  ROUTES.LOGIN,
  ROUTES.REGISTER,
];

export const PROTECTED_ROUTES = [
  ROUTES.CONTENT,
  ROUTES.CONTENT_DETAIL,
  ROUTES.COMMUNITY,
  ROUTES.COMMUNITY_DETAIL,
  ROUTES.POST_DETAIL,
  ROUTES.PROFILE,
];

export const ADMIN_ROUTES = [
  ROUTES.ADMIN,
];