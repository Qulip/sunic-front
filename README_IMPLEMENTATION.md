# SUNIC - 지식 공유 플랫폼

SUNIC은 직무 지식 관련 컨텐츠를 통한 학습과 커뮤니티 기반 지식 공유를 위한 React 웹 애플리케이션입니다.

## 🚀 주요 기능

### 필수 기능 (12가지)
1. **랜딩 페이지**: 로그인/회원가입 통합 페이지
2. **인증 가드**: 비회원 접근 차단 및 자동 랜딩 페이지 리다이렉트
3. **메인 화면**: 컨텐츠 페이지와 GNB를 통한 네비게이션
4. **컨텐츠 리스트**: 전체 컨텐츠 목록 및 필터링
5. **커뮤니티 리스트**: 전체 커뮤니티 목록 및 타입별 분류
6. **Admin 권한 관리**: 관리자 권한 기반 생성 버튼 표시
7. **커뮤니티 상세**: 커뮤니티 정보 및 가입/탈퇴 기능
8. **게시물 목록**: 커뮤니티별 게시물 리스트
9. **게시물 상세**: 게시물 내용 및 상호작용
10. **댓글 시스템**: 댓글 작성/삭제 기능
11. **컨텐츠 상세**: 컨텐츠 뷰어 및 메타데이터
12. **컨텐츠 정보**: 강의 연결 및 학습 상태

### 추가 기능
- **사용자 프로필**: 개인 정보 및 학업 정보 관리
- **학습 관리**: 강의 수강 및 진도 관리
- **검색 및 필터링**: 고급 검색 및 카테고리 필터
- **반응형 디자인**: 모바일 및 태블릿 지원

## 🛠️ 기술 스택

### 필수 기술
- **React** 19.1.1 - Frontend Framework
- **Jotai** 2.6.0 - 상태 관리
- **Axios** 1.6.2 - HTTP 클라이언트

### 추가 라이브러리
- **React Router** 6.20.1 - 라우팅
- **Material-UI** 5.14.20 - UI 컴포넌트
- **React Hook Form** 7.48.2 - 폼 관리
- **TanStack Query** 5.8.4 - 서버 상태 관리
- **Emotion** 11.11.0 - 스타일링

## 📁 프로젝트 구조

```
src/
├── components/           # 재사용 컴포넌트
│   ├── auth/            # 인증 관련 컴포넌트
│   ├── common/          # 공통 컴포넌트
│   └── layout/          # 레이아웃 컴포넌트
├── pages/               # 페이지 컴포넌트
├── services/            # API 서비스
├── store/               # Jotai atoms
├── hooks/               # 커스텀 훅
├── constants/           # 상수 정의
└── utils/               # 유틸리티 함수
```

## 🔧 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm start
```

애플리케이션이 [http://localhost:3000](http://localhost:3000)에서 실행됩니다.

### 3. 빌드
```bash
npm run build
```

## 🌐 API 연동

이 프로젝트는 다음 3개의 마이크로서비스와 연동됩니다:

1. **User Service** (Port: 8080)
   - 사용자 인증 및 관리
   - 워크스페이스 관리

2. **Content Service** (Port: 8080)
   - 컨텐츠 및 강의 관리
   - 카테고리 관리
   - 학습 진도 관리

3. **Community Service** (Port: 8080)
   - 커뮤니티 관리
   - 게시물 및 댓글 관리

## 📱 주요 페이지

### 🏠 랜딩 페이지 (`/`)
- 로그인/회원가입 통합 인터페이스
- 탭 전환을 통한 편리한 UX

### 📚 컨텐츠 페이지 (`/content`)
- 전체 컨텐츠 리스트
- 카테고리 및 난이도별 필터링
- 검색 기능
- 관리자 컨텐츠 생성 버튼

### 🏛️ 커뮤니티 페이지 (`/community`)
- 전체 커뮤니티 리스트
- 공개/비공개/비밀 커뮤니티 분류
- 가입/탈퇴 기능
- 관리자 커뮤니티 생성 버튼

### 👤 프로필 페이지 (`/profile`)
- 사용자 기본 정보
- 학업 정보 관리

## 🔐 인증 시스템

- **JWT 기반 인증**: localStorage를 통한 토큰 관리
- **보호된 라우트**: 인증되지 않은 사용자 접근 차단
- **관리자 권한**: 역할 기반 접근 제어
- **자동 로그아웃**: 토큰 만료 시 자동 처리

## 🎨 디자인 시스템

- **Material-UI**: 일관된 디자인 시스템
- **반응형 디자인**: 모든 디바이스 지원
- **다크/라이트 테마**: 사용자 선호도 반영
- **접근성**: ARIA 라벨 및 키보드 네비게이션

## 🔍 상태 관리

### Jotai Atoms
- **userAtom**: 사용자 정보
- **isAuthenticatedAtom**: 인증 상태
- **isAdminAtom**: 관리자 권한 상태
- **contentsAtom**: 컨텐츠 목록
- **communitiesAtom**: 커뮤니티 목록
- **UI 상태**: 로딩, 에러, 모달 상태

## 🚦 라우팅

### 공개 라우트
- `/` - 랜딩 페이지

### 보호된 라우트
- `/content` - 컨텐츠 리스트
- `/content/:id` - 컨텐츠 상세
- `/community` - 커뮤니티 리스트
- `/community/:id` - 커뮤니티 상세
- `/community/:communityId/post/:postId` - 게시물 상세
- `/profile` - 사용자 프로필

## 🧪 테스트

```bash
npm test
```

## 📈 성능 최적화

- **코드 스플리팅**: 라우트 기반 lazy loading
- **메모이제이션**: React.memo, useMemo 활용
- **이미지 최적화**: lazy loading 및 최적화된 포맷
- **번들 최적화**: webpack 최적화

## 🔒 보안

- **XSS 방지**: 입력 값 검증 및 escape
- **CSRF 방지**: 토큰 기반 인증
- **API 보안**: 인증 토큰 자동 첨부
- **입력 검증**: 클라이언트/서버 양쪽 검증

## 📋 개발 가이드라인

### 코드 스타일
- ESLint 및 Prettier 사용
- 함수형 컴포넌트 및 Hooks 활용
- TypeScript 점진적 도입 권장

### 컴포넌트 설계
- 재사용 가능한 컴포넌트 작성
- Props 타입 검증
- 접근성 고려한 마크업

### 상태 관리
- Jotai atoms를 통한 전역 상태 관리
- 로컬 상태는 useState 활용
- 부작용은 useEffect로 처리

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 📞 지원

문제가 발생하거나 질문이 있으시면 이슈를 생성해 주세요.

---

**SUNIC** - 지식을 공유하고 함께 성장하는 플랫폼 🚀