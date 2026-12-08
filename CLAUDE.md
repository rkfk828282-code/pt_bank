# 피티뱅크 (PT Bank) — 물리치료학과 공부 앱

부산가톨릭대 물리치료학과 3학년 학생(손정현)이 쓰는 시험공부 앱이다. 강의자료·족보로 만든 문제 은행이며 휴대폰 홈화면에 설치해서 쓴다(PWA, Cloudflare Workers 배포).
사용자와는 **한국어**로 대화한다. 사용자는 개발자가 아니므로 설명은 쉽게, 결과물은 바로 배포 가능한 형태로 준다.

## 폴더 구조

```
src/                  ← 여기만 수정한다
  pt-quiz.src.html    앱 본체(HTML+CSS+JS). /*@@DATA@@*/ 자리에 데이터 파일이 들어간다
  data-*.js           문제 데이터 (과목·강의별)
pwa/                  ← 빌드 결과물 = Cloudflare에 그대로 올리는 폴더
  _headers            Cloudflare 캐시 헤더 (sw.js·index.html 은 no-cache → 업데이트 바로 반영)
  index.html          빌드로 생성됨 (직접 수정 금지)
  manifest.json, sw.js, icons/
tools/build.py        src → pwa/index.html 빌드 (--zip: dist/ptbank-pwa.zip 도 생성)
tools/check.js        데이터 검사 + 기존 문제 id 보존 확인 (머지 안전장치)
tools/ids-snapshot.json  마지막으로 반영된 문제 id 목록 (check.js --save 로 갱신)
자료/                 사용자가 준 원본 자료 넣는 곳 → 처리 후 자료/반영완료/ 로 이동
.claude/commands/update.md   /update 명령 = 아래 "자료 반영 절차"
wrangler.toml         Cloudflare Workers 설정 (정적 자산 폴더 = pwa)
```

## 빌드 & 배포

```bash
python3 tools/build.py      # pwa/index.html 생성 + sw.js 캐시 버전 자동 +1
```

- 배포: **Cloudflare Workers (정적 자산)**, Worker 이름 `pt-bank`, GitHub `main` 에 연결됨. 주소: https://pt-bank.sonstar03.workers.dev
  - push 하면 Cloudflare가 `npx wrangler deploy` 를 실행 → `wrangler.toml` 의 `[assets] directory = "./pwa"` 를 배포. 커밋한 `pwa/` 가 그대로 올라가므로 **push 전에 반드시 build.py 실행**.
  - `wrangler.toml` 의 `name` 은 대시보드 Worker 이름(`pt-bank`)과 같아야 한다. Pages 전용 설정(`pages_build_output_dir`)을 넣으면 빌드가 실패한다(실제로 있었던 일).
  - 배포 결과는 대시보드 → Workers 및 Pages → pt-bank → 배포 탭에서 확인.
- `pwa/_headers` 는 빌드가 건드리지 않는 파일이니 지우지 않는다. 앱 경로가 `/manifest.json` 처럼 루트 기준이라 반드시 도메인 루트(예: pt-bank.xxx.workers.dev)에 배포한다.
- build.py가 PWA 태그(manifest·아이콘·서비스워커 등록)를 자동으로 넣는다. **이 단계가 빠지면 휴대폰에서 설치가 안 된다** (과거에 실제로 있었던 버그).
- sw.js 캐시 버전(`ptbank-vN`)이 올라가야 설치된 앱이 새 버전을 받는다. build.py가 처리한다.
- 데이터 파일 순서는 build.py의 `DATA_FILES`에 정의. `data-zshuffle.js`는 반드시 마지막(보기 섞기 후처리).
- 새 data 파일을 추가하면 `DATA_FILES`에도 추가해야 한다.

## 자료 반영(머지) 절차 — 사용자가 자료를 주면 항상 이렇게

사용자는 강의자료(PDF·PPT·사진)·필기·족보를 대화에 첨부하거나 `자료/` 폴더에 넣고 "반영해줘"/`/update` 라고 한다.

1. **파악**: 받은 자료가 어느 과목·강의인지, 기존 `SOURCES` 중 어디에 해당하는지 판단. 애매하면 한 번만 물어본다.
2. **머지**
   - 새 강의자료 → `SOURCES`에 항목 추가(새 id) + 과목에 맞는 data 파일(또는 새 `data-*.js` + `DATA_FILES` 등록)에 문제·OX·카드 추가.
   - 이미 있는 강의의 추가분/필기 → 해당 src 섹션 **끝에** 추가 (중간 삽입·삭제·순서 변경 금지 = id 밀림).
   - 족보 → `data-jokbo.js` 해당 과목 끝에 추가.
   - 기존 문제 오류 수정은 **같은 자리에서 내용만** 고친다(지우지 않는다).
   - 다른 곳(claude.ai 채팅 등)에서 만든 피티뱅크 zip을 받으면: 임시 폴더에 풀고 `src/` 파일별로 diff → 이쪽에 없는 추가분만 섹션 끝에 합친다. 통째로 덮어쓰지 않는다.
   - 기존 문제와 중복되는 내용은 만들지 않는다.
3. **검사**: `node tools/check.js` — 오류 0이어야 한다. "기존 id 사라짐/바뀜"이 나오면 머지가 잘못된 것이니 고친다.
4. **빌드**: `python3 tools/build.py --zip` → 아래 "검증"대로 브라우저 확인.
5. **마무리**: `node tools/check.js --save` 로 스냅샷 갱신 → 처리한 자료를 `자료/반영완료/`로 이동 → 커밋(+가능하면 push).
6. **보고**: 과목·강의별로 몇 문제(객관식/케이스/OX/카드) 추가됐는지 쉽게 요약 + 배포 방법(자동 배포 or `dist/ptbank-pwa.zip` drag & drop).

## 검증

수정 후에는 빌드하고 브라우저(Playwright 등)로 열어서 콘솔 에러가 없는지, 바뀐 화면이 의도대로 동작하는지 확인한다. 설치 가능 여부는 로컬 서버(`python3 -m http.server`로 pwa/ 서빙)에서 Chrome CDP `Page.getInstallabilityErrors`가 빈 배열이고 manifest URL이 잡히는지 본다.

## 문제 데이터 작성법

각 data 파일은 IIFE 안에서 헬퍼로 전역 배열(`QUESTIONS`, `OX`, `KEYWORDS`, `LESSONS`)에 push 한다. 예 (`data-hipknee.js`):

```js
const SJ="근골격계 물리치료";             // 과목 이름 (SUBJ 목록에 있는 이름)
M(src, unit, q, opts[5], ans, exp)      // 일반 객관식
C(src, unit, q, opts[5], ans, exp)      // 케이스(임상 시나리오) 객관식, type:"case"
O(src, unit, q, ans, exp)               // OX (ans: 0=O, 1=X)
K(src, unit, term, def)                 // 키워드 카드
E(src, unit, q, keys[], model)          // 서술형 (type:"essay", 키워드로 자가채점)
```

- `ans`는 **0부터 시작하는 인덱스** (①=0 … ⑤=4). 보기는 5개.
- `src`는 `pt-quiz.src.html`의 `SOURCES` 목록 id여야 한다(hip, knee, cv1, cv2, cv3, cpop, ns1, pa2, pa4, pa5x, pa5, pa7b, pa7, jb-cv, jb-ns 등). 새 강의자료면 SOURCES에 항목을 추가한다.
- 문제 id는 헬퍼가 자동 생성(`src-종류-번호`). 기존 문제 순서를 바꾸거나 중간에 지우면 id가 밀려서 사용자 오답노트·북마크가 어긋나니, **새 문제는 해당 섹션 끝에 추가**한다.
- 단답형은 type:"short"(`model` = 정답 텍스트).
- 문제는 사용자가 준 강의자료·필기·족보에 근거해서 만든다. 자료에 없는 내용을 지어내지 않는다.
- 현재 규모는 `node tools/check.js` 출력으로 확인 (2026-12 기준 객관식 등 906, OX 194, 카드 215, 레슨 39).
- 알려진 문제: 사진 문제 이미지(`img/...jpg`) 102개가 저장소 `pwa/`에 없다. 사용자가 이미지를 주면 `pwa/img/`에 넣는다.

## 앱 동작 / 지금까지 정한 것

- 과목: 신경계·근골격계·심폐 물리치료, 병리학 (+ 해부학·생리학·운동학은 목록에 있으나 홈 바로가기 기본값에서는 제외).
- 홈 바로가기 기본값 `DEFAULT_SC`: 신경계, 근골격계, 심폐, 병리학, 족보, 오답, 카드, OX. 기존 사용자 설정은 `S.scClean1` 마이그레이션 플래그로 정리.
- **문제 풀이 방식(사용자 확정)**: 보기를 누르면 **즉시** 정답/오답 색 + 해설 표시. 보기 아래 **"정답 바로 보기"** 버튼 → 안 풀고 정답·해설만 보기(오답으로 기록됨). "선택 후 정답 확인 버튼" 방식은 사용자가 원하지 않아 되돌렸다.
- 저장: localStorage 키 `ptbank-v1` (이 기기에만 저장). 키 이름을 바꾸면 사용자 기록이 사라지니 바꾸지 않는다.
- 반응형: 기본 휴대폰, 768px+ 태블릿, 1024px+ 큰 화면 미디어쿼리. 사용 기기: 갤럭시 Z 폴드7, 갤럭시 탭 S10+.
- 아이콘: 곤색 배경 + 은행 건물 + 해골 (사용자가 준 이미지 그대로, 글자 없음). `pwa/icons/`에 192·512·180(apple) 크기.
- 테마색 `#33508f`, 폰트 Noto Sans KR.

## 관련 앱 (같은 UI 계열)

- 손해사정사 기출 앱 — 피티뱅크 UI의 원형
- 교양뱅크 — 피티뱅크를 복사·초기화해서 만든 교양 강의용 문제 은행 (별도 앱)
