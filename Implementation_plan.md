# SUNIC Knowledge Sharing Platform Implementation Plan

📋 Project Overview

- Project Name: SUNIC (Knowledge Sharing Platform)
- Purpose: Learning job-related knowledge content and community-based knowledge sharing
- Tech Stack: React, Jotai, Axios + Additional libraries

🏗️ Technical Architecture & Project Structure

Required Tech Stack

- Frontend Framework: React 18+
- State Management: Jotai (atomic state management)
- HTTP Client: Axios
- Additional Recommended Libraries:
  - React Router v6 (Routing)
  - Material-UI or Chakra UI (UI Components)
  - React Hook Form (Form Management)
  - React Query/TanStack Query (Server State Management)
  - Styled-components or Emotion (Styling)

Project Folder Structure

src/
├── components/ # Reusable components
│ ├── common/ # Common components
│ ├── auth/ # Authentication related
│ ├── content/ # Content related
│ └── community/ # Community related
├── pages/ # Page components
│ ├── Landing.jsx
│ ├── Login.jsx
│ ├── Register.jsx
│ ├── Content/
│ └── Community/
├── hooks/ # Custom hooks
├── store/ # Jotai atoms
├── services/ # API services
├── utils/ # Utility functions
├── constants/ # Constant definitions
└── styles/ # Global styles

🎯 Core Feature Implementation Plan (12 Features)

1. Landing Page - Login/Registration

Implementation Details:

- Page: / (Landing Page)
- Components: LandingPage, LoginForm, RegisterForm
- API Integration:
  - POST /user/ (Login)
  - POST /user/register (Registration)
- Features:
  - Login/Registration forms
  - Input validation
  - Token-based authentication handling

2. Authentication Guard System

Implementation Details:

- Components: ProtectedRoute, AuthGuard
- State Management: Authentication state management with Jotai atoms
- Features:
  - Block unauthorized user access
  - Automatic landing page redirect
  - Token expiration handling

3. Main Screen - Content Page & GNB

Implementation Details:

- Page: /content (Default main page)
- Components: MainLayout, GlobalNavigation, ContentListPage
- Features:
  - Global navigation bar
  - Navigation to content/community pages
  - User information display

4. Content List Page

Implementation Details:

- Page: /content
- API Integration: GET /api/v1/contents, GET /api/v1/lectures/
- Components: ContentList, ContentCard, LectureList
- Features:
  - Display all content list
  - Content categorization by lectures
  - Category filtering
  - Search functionality

5. Community List Page

Implementation Details:

- Page: /community
- API Integration: GET /api/v1/communities
- Components: CommunityList, CommunityCard
- Features:
  - All community list
  - Classification by community type (OPEN/CLOSE/SECRET)
  - Display member count and manager information

6. Admin Permission-Based Create Button

Implementation Details:

- API Integration: GET /userClient/checkAdmin/{id}
- Components: AdminCreateButton, AdminGuard
- Features:
  - Admin permission verification
  - Conditional create button rendering
  - Separate creation permissions for content/community

7. Community Detail Page

Implementation Details:

- Page: /community/:id
- API Integration:
  - GET /api/v1/communities/{id}
  - GET /api/v1/posts?communityId={id}
- Components: CommunityDetail, PostList
- Features:
  - Display community information
  - List all posts in the community
  - Check membership status

8. Community Post List

Implementation Details:

- Components: PostList, PostCard
- Features:
  - Distinguish by post type (POST/NOTIFICATION)
  - Author and creation date information
  - Display comment count

9. Post Detail Page

Implementation Details:

- Page: /community/:communityId/post/:postId
- API Integration:
  - GET /api/v1/posts/{id}
  - GET /api/v1/posts/{id}/comments
- Components: PostDetail, CommentList
- Features:
  - Display full post content
  - Comment list and creation functionality

10. Comment System

Implementation Details:

- API Integration:
  - POST /api/v1/posts/{id}/comments (Create comment)
  - DELETE /api/v1/posts/comments/{commentId} (Delete comment)
- Components: CommentList, CommentForm, CommentItem
- Features:
  - Comment creation/deletion
  - Real-time comment updates

11. Content Detail Page

Implementation Details:

- Page: /content/:id
- API Integration: GET /api/v1/contents/{id}
- Components: ContentDetail, ContentPlayer
- Features:
  - Display content metadata
  - Media type-specific players (VIDEO/DOCUMENT/IMAGE/AUDIO)
  - Learning progress display

12. Detailed Content Information

Implementation Details:

- Features:
  - Content title, description, URL
  - Related lecture information
  - Learning status and progress
  - Appropriate viewer for each content type

🚀 Additional Feature Proposals (API-Based Analysis)

1. Workspace Management System

API Based: User API workspace-related endpoints

- Workspace creation/modification/deletion
- Workspace participation functionality
- User permission management per workspace

2. Learning Management System (LMS)

API Based: Content API student-related endpoints

- Lecture enrollment (POST /api/v1/students/lecture-students)
- Learning progress management (PUT /api/v1/students/content-students)
- Personal learning dashboard
- Learning statistics and reports

3. Advanced Search & Filtering

API Based: Content API search endpoints

- Lecture search (POST /api/v1/lectures/search)
- Category-based filtering
- Classification by difficulty and learning type
- Keyword-based search

4. Community Membership Management

API Based: Community API members endpoints

- Community join/leave
- Membership status verification
- Secret community access management
- Community manager functionality

5. User Profile & Settings

API Based: User API profile-related schemas

- User profile management
- University and major information management
- Profile image upload
- Account activation/deactivation

📊 State Management Design (Jotai)

Core Atoms

// Authentication related
export const userAtom = atom(null)
export const isAuthenticatedAtom = atom(false)
export const isAdminAtom = atom(false)

// Content related
export const contentsAtom = atom([])
export const lecturesAtom = atom([])
export const categoriesAtom = atom([])
export const selectedContentAtom = atom(null)

// Community related
export const communitiesAtom = atom([])
export const selectedCommunityAtom = atom(null)
export const postsAtom = atom([])
export const selectedPostAtom = atom(null)

// UI state
export const loadingAtom = atom(false)
export const errorAtom = atom(null)

🛠️ Phase-by-Phase Implementation Plan

Phase 1: Project Setup & Basic Structure (1 week)

1. React project initialization
2. Install and configure essential libraries
3. Create folder structure
4. Set up basic routing
5. Build API service layer

Phase 2: Authentication System Implementation (1 week)

1. Implement landing page
2. Login/registration forms
3. Authentication guard system
4. JWT token management
5. User state management

Phase 3: Content System Implementation (2 weeks)

1. Content list page
2. Content detail page
3. Lecture management system
4. Category filtering
5. Search functionality
6. Admin permission-based CRUD

Phase 4: Community System Implementation (2 weeks)

1. Community list page
2. Community detail page
3. Post CRUD system
4. Comment system
5. Membership management
6. Admin permission-based community creation

Phase 5: Advanced Features & Optimization (1 week)

1. Learning management system
2. Workspace management
3. User profile
4. Performance optimization
5. Enhanced error handling
6. Test implementation

🔧 Technical Considerations

API Communication

- Automatic authentication token attachment via Axios interceptor
- Unified API response error handling
- Automated loading state management

Security

- JWT token storage (localStorage vs httpOnly cookie)
- XSS, CSRF attack protection
- API endpoint security verification

Performance Optimization

- Utilize React.memo, useMemo, useCallback
- Image lazy loading
- Code splitting
- Caching strategy

Accessibility

- ARIA labeling
- Keyboard navigation
- Screen reader support

📋 Development Checklist

Core Features Checklist

- Landing page (Login/Registration)
- Unauthorized access blocking system
- Main screen and GNB
- Content list page
- Community list page
- Admin permission-based create button
- Community detail page
- Community post list
- Post detail page
- Comment system
- Content detail page
- Detailed content information display

Additional Features Checklist

- Workspace management
- Learning Management System (LMS)
- Advanced search and filtering
- Community membership management
- User profile management

Technical Requirements Checklist

- React 18+ setup
- Jotai state management implementation
- Axios HTTP client setup
- Routing system construction
- Authentication system implementation
- Error handling system
- Loading state management
- Responsive design
- Accessibility compliance

🎯 Success Metrics

1. Functional Completeness: All core features implemented according to requirements
2. User Experience: Intuitive and smooth user interface
3. Performance: Fast loading times and smooth interactions
4. Security: Secure authentication and data protection
5. Scalability: Structure that facilitates additional feature implementation

This plan provides a detailed roadmap for the complete implementation of the SUNIC knowledge sharing platform. By proceeding systematically through each phase, we can develop a high-quality web application that meets all requirements.
