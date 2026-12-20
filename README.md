# 풋볼킷츠 판매글 도우미

유니폼 정보를 입력하면 풋볼킷츠, 인스타그램, 번개장터, 이베이, 레사모 판매글을 만들어 주는 HTML 파일 하나짜리 도구입니다.

## 쓰는 법

바로 쓰기: https://rokmcbum.github.io/Footballkits_lister/

또는 `풋볼킷츠 판매글 도우미.html`을 내려받아 Chrome이나 Edge로 엽니다. 설치, 로그인, 인터넷 연결이 필요 없습니다.

"폴더에 저장하기"를 누르고 폴더를 고르면 상품이 그 폴더의 `판매글 데이터.json`에 쌓입니다. 이 파일에는 상품과 가격이 들어 있으므로 레포에 올리지 않습니다(`.gitignore`).

## 고치는 법

| 파일 | 내용 |
|---|---|
| `index.html` | 화면과 글 만들기 |
| `numbers.js` | Numbers 파일 내보내기 |
| `numbers-template.json` | Numbers 파일 틀 |
| `build.py` | 위 파일을 합쳐 완성 HTML을 만듦 |

고친 뒤 `python3 build.py`를 실행하면 `풋볼킷츠 판매글 도우미.html`과 배포용 `docs/index.html`이 새로 만들어집니다. GitHub Pages는 `main` 브랜치의 `/docs` 폴더를 배포합니다.
