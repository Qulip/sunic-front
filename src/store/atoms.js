import { atom } from 'jotai';

// Authentication atoms
export const userAtom = atom(
  JSON.parse(localStorage.getItem('user')) || null
);

export const isAuthenticatedAtom = atom(
  (get) => get(userAtom) !== null
);

export const isAdminAtom = atom(
  (get) => {
    const user = get(userAtom);
    return user?.role === 'ADMIN';
  }
);

export const tokenAtom = atom(
  localStorage.getItem('token') || null
);

// Content atoms
export const contentsAtom = atom([]);
export const lecturesAtom = atom([]);
export const categoriesAtom = atom([]);
export const selectedContentAtom = atom(null);
export const selectedLectureAtom = atom(null);

// Community atoms
export const communitiesAtom = atom([]);
export const selectedCommunityAtom = atom(null);
export const postsAtom = atom([]);
export const selectedPostAtom = atom(null);
export const commentsAtom = atom([]);

// UI state atoms
export const loadingAtom = atom(false);
export const errorAtom = atom(null);
export const successMessageAtom = atom(null);

// Search and filter atoms
export const searchTermAtom = atom('');
export const selectedCategoryAtom = atom(null);
export const difficultyFilterAtom = atom(null);
export const learningTypeFilterAtom = atom(null);

// Modal and dialog atoms
export const isLoginModalOpenAtom = atom(false);
export const isRegisterModalOpenAtom = atom(false);
export const isCreateContentModalOpenAtom = atom(false);
export const isCreateCommunityModalOpenAtom = atom(false);
export const isCreatePostModalOpenAtom = atom(false);

// User interactions
export const userProgressAtom = atom({});
export const userCommunitiesAtom = atom([]);
export const userEnrolledLecturesAtom = atom([]);