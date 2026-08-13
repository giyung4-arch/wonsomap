# 원소지도 (Wonso Map)

한국어로 주기율표와 화학 개념을 연결하는 정적 학습 사이트입니다. 회원가입, 서버 데이터베이스, 빌드 도구 없이 HTML·CSS·JavaScript만으로 동작하도록 만들었습니다.

## 핵심 기능

- 118개 원소의 원자 번호·기호·한글/영문 이름·위치 탐색
- 한글 이름, 영어 이름, 기호, 원자 번호, 검색 별칭 검색
- 클릭형 화학 개념 사전과 ‘다음에 볼 개념’ 연결
- 중등·고등 화학에서 이어지는 학습 가이드
- 출처·검증 기준, 개인정보처리방침, 이용 안내, 문의 페이지

## 로컬에서 열기

`index.html`을 브라우저로 열면 됩니다. 외부 라이브러리나 설치 과정이 필요하지 않습니다.

## Cloudflare Pages 배포

1. 이 폴더의 **내용 전체**를 GitHub 저장소 최상단에 올립니다.
2. Cloudflare Pages에서 해당 GitHub 저장소를 연결합니다.
3. 프레임워크 사전 설정은 `None`으로 둡니다.
4. 빌드 명령은 비워 둡니다.
5. 빌드 출력 디렉터리는 저장소 최상단을 뜻하는 `.`로 설정합니다. (Cloudflare 화면에서 앞에 `/`가 고정으로 보이면 입력칸에 `.`을 넣습니다.)
6. 프로젝트 이름을 `wonsomap`으로 만들면 기본 URL은 `https://wonsomap.pages.dev/`가 됩니다.

프로젝트 이름을 다르게 정하면 아래 파일의 `wonsomap.pages.dev`를 실제 주소로 한 번에 바꾸세요.

- `assets/js/site-config.js`
- 모든 HTML 페이지의 canonical·Open Graph URL
- `robots.txt`
- `sitemap.xml`

## 유지보수 구조

```text
assets/
  css/site.css                 전체 화면 스타일
  js/site-config.js            도메인·문의 주소·검토일 설정
  js/periodic-data.js          118개 원소의 검증된 기본 데이터
  js/glossary-data.js          개념 정의·학습 연결 데이터
  js/relationship-data.js      검토한 원소 관계·헷갈림 짝 데이터
  js/app.js                    검색·표·개념 사전 상호작용
  og-card.png                  검색·공유 카드 이미지
index.html                     주기율표·개념 사전·학습 입구
learn.html                     학습 가이드
features.html                  기능 소개
about.html                     사이트 소개
sources.html                   출처·검증 기준
privacy.html                   개인정보처리방침
terms.html                     이용 안내
contact.html                   문의·오류 제보
scripts/verify-site-data.js    데이터·관계 탐색실 자동 점검
```

## 데이터 검증 원칙

| 항목 | 기준 |
| --- | --- |
| 원자 번호·기호·영문명 | IUPAC periodic table |
| 축약 표준 원자량 | CIAAW Abridged Standard Atomic Weights 2024 |
| 우리말 원소명·별칭 | 대한화학회 명명법 |
| 심화 원자 데이터 확장 | NIST 평가 데이터 |
| 학습 경로 | 국가교육과정 자료를 참고한 안내 |

원소 카드에서 대괄호로 보이는 값은 표준 원자량이 아닐 수 있습니다. `mass.kind`가 `mass-number`인 값은 반드시 **대표 질량수**로 표시해야 합니다.

### 데이터 변경 전 체크

- 원자 번호가 1부터 118까지 빠짐없이 한 번씩 있는가?
- 기호·한글 이름에 중복이나 공란이 없는가?
- CIAAW가 표준 원자량을 제공하지 않는 원소를 원자량으로 표기하지 않았는가?
- 원자 반지름·전자 배치·이온화 에너지처럼 정의·조건이 필요한 값은 출처와 라벨을 함께 넣었는가?
- 교과과정/수능 범위를 보장하는 표현을 쓰지 않았는가?

변경 뒤에는 Node.js가 설치된 환경에서 아래 명령으로 기본 점검을 실행합니다.

```bash
node scripts/verify-site-data.js
```

이 점검은 118개 원소 식별값, 1~108번 전자배치의 전자 수 합계, 검색 별칭, 란타넘족·악티늄족 수, 관계 탐색실의 검토 카드·용어 연결, 109~118번 자료 제한 처리를 확인합니다.

## AdSense 준비 메모

현재는 광고 태그를 넣지 않았습니다. 광고를 도입하기 전에 실제 광고·쿠키·CMP 설정과 일치하도록 `privacy.html`을 업데이트하고, EEA·영국·스위스 트래픽에 필요한 동의 관리 요구 사항을 확인하세요. 개인 정보, 로그인, 미성년자 개인화 기능을 불필요하게 추가하지 않는 것이 원칙입니다.

## 생성 이미지

`assets/og-card.png`은 OpenAI built-in image generation으로 만든 추상적인 과학 학습용 소셜 카드입니다. 원소 데이터·라벨·과학적 도식은 생성 이미지에 의존하지 않습니다.
