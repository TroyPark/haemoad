# 해모애드 웹사이트

인쇄물 제작 및 인쇄 서비스를 제공하는 해모애드의 공식 웹사이트입니다.

## 기능

### 주요 기능
- 반응형 디자인 (모바일, 태블릿, 데스크톱 지원)
- 고객 연락처 수집 폼
- 인쇄물 포트폴리오 갤러리
- 서비스 소개 섹션
- 스무스 스크롤 네비게이션

### 연락처 폼 수집 정보
- 이름 (필수)
- 회사/단체명 (선택)
- 연락처 (필수)
- 이메일 (선택)
- 인쇄물 종류
- 인쇄 요청 내용 (필수)

## 파일 구조

```
haemoad/
├── index.html      # 메인 HTML 파일
├── styles.css      # CSS 스타일시트
├── script.js       # JavaScript 기능
└── README.md       # 이 파일
```

## 설치 및 실행

1. 프로젝트 폴더를 원하는 위치에 복사합니다.

2. `index.html` 파일을 브라우저로 열면 바로 실행됩니다.

3. 라이브 서버 사용 (권장):
   - VS Code의 Live Server 확장 프로그램 사용
   - 또는 Python 간단한 서버:
     ```bash
     python -m http.server 8000
     ```
   - 브라우저에서 `http://localhost:8000` 접속

## 이미지 교체 방법

현재 포트폴리오 섹션에는 placeholder 이미지가 사용되고 있습니다.

### 실제 인쇄물 이미지로 교체하기:

1. `images` 폴더를 생성하고 인쇄물 사진을 저장합니다.

2. `index.html` 파일에서 해당 부분을 찾아 수정:
   ```html
   <!-- 기존 -->
   <img src="https://placehold.co/400x300/4A90E2/FFF?text=명함+샘플" alt="명함 인쇄 샘플">

   <!-- 수정 후 -->
   <img src="images/business-card.jpg" alt="명함 인쇄 샘플">
   ```

3. 권장 이미지 사양:
   - 크기: 400x300px 이상
   - 형식: JPG, PNG
   - 최적화된 파일 크기 (웹 성능을 위해)

## 연락처 데이터 확인

현재는 백엔드 서버가 없으므로, 제출된 연락처는 브라우저의 로컬 스토리지에 저장됩니다.

### 저장된 데이터 확인 방법:

1. 브라우저에서 F12를 눌러 개발자 도구를 엽니다.
2. Console 탭으로 이동합니다.
3. 다음 명령어를 입력:
   ```javascript
   getStoredContacts()
   ```

## 백엔드 연동

실제 운영 환경에서는 백엔드 서버와 연동해야 합니다.

### script.js 파일 수정 예시:

```javascript
// 폼 제출 시 서버로 전송
fetch('/api/contact', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData)
})
.then(response => response.json())
.then(data => {
    showMessage('견적 요청이 성공적으로 전송되었습니다!', 'success');
})
.catch(error => {
    showMessage('전송 중 오류가 발생했습니다.', 'error');
});
```

## 커스터마이징

### 색상 변경
`styles.css` 파일 상단의 CSS 변수를 수정:
```css
:root {
    --primary-color: #2C3E50;      /* 기본 색상 */
    --secondary-color: #3498db;    /* 강조 색상 */
    --accent-color: #e74c3c;       /* 버튼 색상 */
}
```

### 회사 정보 수정
`index.html` 파일의 푸터 섹션에서 연락처 정보를 수정:
```html
<p>📞 전화: 02-0000-0000</p>
<p>📧 이메일: info@haemoad.com</p>
<p>🏢 주소: 서울시 강남구</p>
```

## 배포

### GitHub Pages
1. GitHub 저장소 생성
2. 파일 업로드
3. Settings > Pages에서 배포 설정

### 일반 웹 호스팅
- FTP로 파일 업로드
- index.html이 루트 디렉토리에 위치하도록 설정

## 브라우저 지원

- Chrome (최신)
- Firefox (최신)
- Safari (최신)
- Edge (최신)
- 모바일 브라우저 (iOS Safari, Chrome Mobile)

## 라이선스

이 프로젝트는 해모애드의 소유입니다.

## 문의

웹사이트 관련 문의: info@haemoad.com
