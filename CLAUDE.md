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
tools/preview.py      pwa/index.html → dist/preview.html (머지 전 확인용 아티팩트 파일)
tools/ids-snapshot.json  마지막으로 반영된 문제 id 목록 (check.js --save 로 갱신)
자료/                 사용자가 준 원본 자료 넣는 곳 → 처리 후 자료/반영완료/ 로 이동
.claude/commands/update.md   /update 명령 = 아래 "자료 반영 절차"
wrangler.toml         Cloudflare Workers 설정 (정적 자산 폴더 = pwa)
```

## 빌드 & 배포

```bash
python3 tools/build.py      # pwa/index.html 생성 + sw.js 캐시 버전 자동 +1
```

- 배포: **Cloudflare Workers (정적 자산)**, Worker 이름 `pt-bank`. 주소: https://pt-bank.sonstar03.workers.dev
  - 자동 배포: Cloudflare 대시보드의 Git 연결(Workers Builds)이 GitHub `main` 을 감시 → 머지되면 `npx wrangler deploy` (빌드 명령 없음, 루트 `/`). 커밋한 `pwa/` 가 그대로 올라가므로 **커밋 전에 반드시 build.py 실행**. (거북목 앱 fhp-app 과 같은 방식)
  - "Git 계정에서 연결이 끊어졌습니다"가 뜨면 GitHub → Settings → Applications → Installed GitHub Apps → Cloudflare Workers and Pages → Repository access 에 `pt_bank` 가 빠진 것.
  - **작업 흐름(거북목 앱과 동일)**: 변경은 `claude/...` 브랜치에 커밋 → PR 생성 → 사용자가 **"머지해줘"**(또는 `+`)라고 하면 그때 main 에 머지 → 자동 배포. main 에 바로 push 하지 않는다.
  - **PR을 올릴 때마다 미리보기 아티팩트를 항상 띄운다 (사용자 요청).** `python3 tools/preview.py "PR #N · 한 줄 요약"` → `dist/preview.html` 을 claude.ai 아티팩트 **"피티뱅크 미리보기"** (slug `5b75622e-f0b0-4afa-a4da-069fea7e63d8`, https://claude.ai/artifact/CJ2yGkf5n3QXDiy5jfY3vP) 에 `publish_files`로 다시 올린다(`as: index.html`, slug + get_artifact로 받은 base_version, label에 PR 번호). 새 아티팩트를 만들지 않는다. 보고할 때 PR 링크와 미리보기 링크를 같이 준다. 사용자는 미리보기로 확인하고 "머지해줘"라고 한다.
  - `wrangler.toml` 의 `name` 은 대시보드 Worker 이름(`pt-bank`)과 같아야 한다. Pages 전용 설정(`pages_build_output_dir`)을 넣으면 빌드가 실패한다(실제로 있었던 일).
  - 배포 결과는 대시보드 → Workers 및 Pages → pt-bank → 배포 탭에서 확인.
- `pwa/_headers` 는 빌드가 건드리지 않는 파일이니 지우지 않는다. 앱 경로가 `/manifest.json` 처럼 루트 기준이라 반드시 도메인 루트(예: pt-bank.xxx.workers.dev)에 배포한다.
- build.py가 PWA 태그(manifest·아이콘·서비스워커 등록)를 자동으로 넣는다. **이 단계가 빠지면 휴대폰에서 설치가 안 된다** (과거에 실제로 있었던 버그).
- sw.js 캐시 버전(`ptbank-vN`)은 build.py가 올린다. sw.js는 화면(HTML)을 **네트워크 우선**으로 받고(오프라인이면 캐시), 새 서비스워커가 켜지면 build.py가 넣은 스크립트가 화면을 한 번 자동 새로고침한다. 그래서 배포 후 앱을 열면 바로 새 버전이 보인다. 예전(캐시 우선) sw.js를 쓰던 기기는 이 버전으로 넘어올 때 한 번만 두 번 열어야 했다.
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
5. **마무리**: `node tools/check.js --save` 로 스냅샷 갱신 → 처리한 자료를 `자료/반영완료/`로 이동 → 브랜치에 커밋·push → PR 생성 → **미리보기 아티팩트 갱신**(위 "빌드 & 배포" 참고). 사용자가 "머지해줘" 하면 머지(→ 자동 배포).
6. **보고**: 과목·강의별로 몇 문제 추가됐는지 쉽게 요약 + **PR 링크 + 미리보기 아티팩트 링크** + "확인하고 머지해줘라고 하시면 배포돼요".

## 검증

수정 후에는 빌드하고 브라우저(Playwright 등)로 열어서 콘솔 에러가 없는지, 바뀐 화면이 의도대로 동작하는지 확인한다. 설치 가능 여부는 로컬 서버(`python3 -m http.server`로 pwa/ 서빙)에서 Chrome CDP `Page.getInstallabilityErrors`가 빈 배열이고 manifest URL이 잡히는지 본다.

## 문제 데이터 작성법

**2026-12-08: 예전 문제(PDF 기반 강의·족보·사진·레슨) 전부 삭제하고 새로 시작.** 과목(`SUBJ`)과 앱 기능만 남아 있고 `SOURCES`·데이터 파일은 비어 있다.
앱에 `S.dataGen=2` 마이그레이션이 있어서, 휴대폰에 남은 예전 풀이 기록·오답·북마크·카드 기록은 한 번 초기화된다. 다음에 또 전체 교체하면 이 숫자를 3으로 올린다.

새 자료를 받으면 과목별로 data 파일을 만든다(예: `data-neuro.js`, `data-ms.js`, `data-cardio.js`, `data-patho.js`, 족보는 `data-jokbo.js`, 레슨은 `data-lessons.js`). `build.py`의 `DATA_FILES`에 등록(`data-zshuffle.js` 앞), `SOURCES`에 자료 항목 추가.

데이터 파일 틀:

```js
/* ===== 자료 이름 — 과목 ===== */
(function(){
const SJ="근골격계 물리치료", n={};          // SUBJ 의 full 이름 그대로
const id=(s,t)=>{const k=s+t;n[k]=(n[k]||0)+1;return s+"-"+t+"-"+n[k]};
const M=(src,unit,q,opts,ans,exp)=>QUESTIONS.push({id:id(src,"m"),subj:SJ,src,unit,q,opts,ans,exp});
const C=(src,unit,q,opts,ans,exp)=>QUESTIONS.push({id:id(src,"c"),subj:SJ,src,unit,type:"case",q,opts,ans,exp});
const O=(src,unit,q,ans,exp)=>OX.push({id:id(src,"o"),subj:SJ,src,unit,q,ans,exp,type:"ox",opts:["O","X"]});
const K=(src,unit,term,def)=>KEYWORDS.push({id:id(src,"k"),subj:SJ,src,unit,term,def});
const E=(src,unit,q,keys,model)=>QUESTIONS.push({id:id(src,"e"),subj:SJ,src,unit,type:"essay",q,opts:[],keys,model,exp:""});

/* ---------- 강의 이름 객관식 ---------- */
M("src","단원","문제?",["①","②","③","④","⑤"],0,"해설");
})();
```

- `ans`는 **0부터 시작하는 인덱스** (①=0 … ⑤=4). 보기는 5개.
- `src`는 `SOURCES`의 id. SOURCES 항목: `{id:"hip",name:"Hip · 엉덩관절",sub:"근골격계 물리치료 · 09/14 강의"}`.
- 족보: src id를 `jb-`로 시작(족보 화면에 모임), 문제에 `jno:시험번호`. 사진 문제: `img:"img/파일.jpg"` + 이미지를 `pwa/img/`에 넣는다. 레슨: `LESSONS.push({id,subj,week,no,title,src,unit,items:[[소제목,내용]]})`.
- id는 헬퍼가 자동 생성(`src-종류-번호`)하므로 기존 문제 순서를 바꾸거나 중간에 지우면 id가 밀려 오답노트·북마크가 어긋난다. **새 문제는 해당 섹션 끝에 추가**.
- 단답형은 type:"short"(`model` = 정답 텍스트).
- 문제는 사용자가 준 강의자료·필기·족보에 근거해서 만든다. 자료에 없는 내용을 지어내지 않는다.
- 보기 순서: `data-zshuffle.js`가 id 기반 고정 순서로 보기를 섞는다(객관식 m·케이스 c·사진 p·족보 x). 그래서 작성할 때는 **정답을 아무 자리(보통 첫 번째)에 두고 `ans`를 그 인덱스로** 쓰면 되고, "모두 해당" 같은 위치 의존 보기는 쓰지 않는다.
- 현재 규모는 `node tools/check.js` 출력으로 확인.
- 반영 이력: 2026-12-08 병리학 원포인트 레슨 기말(9~13주차, `data-patho.js`, src pa9 종양·pa12 심장혈관·pa17 신경계) — 단답형 55, 서술형 12, 카드 25, 레슨 10.
- **병리학은 단답형(주관식, type "short")·서술형(type "essay")에 더해, 2026-12-12부터 객관식(`M`)도 만든다 (사용자 요청: "객관식 따로 볼 수 있게, 주관식은 그대로"). 객관식은 별도 파일 `data-patho-mc.js`에 같은 src id로 넣고, 과목 화면의 "객관식만 풀기"로 따로 푼다. 기존 단답·서술 파일은 건드리지 않는다. OX는 만들지 않음.** 헬퍼 `S(src,unit,q,정답후보[],해설,모범답안표시)`, `E(src,unit,q,키워드[],모범답안)`. 단답 정답 후보는 "1기~4기"/"1~4기"처럼 학생이 쓸 만한 표기를 여러 개 넣고, 쉼표로 나눈 후보는 모든 항목이 들어가야 정답이다. 2글자 이하 후보는 완전히 같아야 정답 처리된다.
- 반영 이력: 2026-12-10 병리학 핸드아웃(`data-patho2.js`) — src pa8h 8장 대사이상 단답 48·서술 9, pa9h 9장 종양 핸드아웃(필기 포함) 단답 61·서술 12. 핸드아웃의 빈칸은 PDF 필기(손글씨)를 보고 채움.
- 반영 이력: 2026-12-08 근골격계 물리치료 기말(`data-ms.js`) — src msop 원포인트 레슨 7~12주차 → 서술형 23, mscx 목뼈(Cervical Spine1) 케이스 32, msth 등뼈(thoracic) 케이스 19, mslx 허리뼈(Lumbar Spine) 케이스 32.
- **근골격계: 원포(원포인트 레슨) 자료는 서술형(type "essay")만, 교재 자료는 환자 사례 케이스 객관식(type "case")만 만든다 (사용자 요청).** 헬퍼 `C(src,unit,"[케이스] 환자 설명\n질문",[정답,오답×4],해설)` — 정답을 첫 번째에 쓰고 ans:0, 보기는 zshuffle이 섞는다. 보기 5개는 서로 달라야 한다.
- 반영 이력: 2026-12-10 심폐 물리치료(`data-cardio.js`) — 사용자 요청으로 초기화 후 필기본 3개 파일 전체(페이지 구분 없이)로 다시 만듦. src cp8a 8장 검사와 평가 Ⅰ OX 63·객관식 45, cp8b 8장 Ⅱ OX 73·객관식 53, cp9 9장 물리치료중재 OX 58·객관식 40 (모두 필기 포함).
- **심폐 물리치료는 OX(`O`)와 객관식(`M`)만 만든다 (사용자 요청).** OX의 ans는 0=O, 1=X.
- 반영 이력: 2026-12-10 신경계 물리치료 유인물(`data-neuro.js`, 필기 포함 153쪽 전체) — src nr1 질환(소뇌·척수·운동신경원·치매, 1~62쪽) 객관식 98·단답 27·서술 13, nr2 운동조절이론(63~98쪽) 객관식 48·단답 17·서술 7, nr3 PNF·루드·브룬스트롬·보바스(99~151쪽) 객관식 73·단답 24·서술 10.
- 반영 이력: 2026-12-11 병리학 핸드아웃(`data-patho3.js`, 필기 포함) — src pa11h 11장 노화 단답 27·서술 5, pa12h 12장 심혈관계통 단답 59·서술 8, pa17h 17장 뇌·신경계통 단답 81·서술 9, pa18h 18장 근골격계 질환 단답 98·서술 12. 필기가 없는 빈칸(샤르코 3징후 등)은 문제로 만들지 않음.
- 반영 이력: 2026-12-12 병리학 객관식(`data-patho-mc.js`) — pa9 19, pa12 12, pa17 19, pa8h 38, pa9h 43, pa11h 20, pa12h 48, pa17h 53, pa18h 62 (총 314). 과목 허브에 "객관식만 풀기" 줄 추가(케이스가 없고 단답·서술과 객관식이 섞인 과목에 표시 — 신경계도 해당).
- 반영 이력: 2026-12-14 전체 자료 빈틈 채우기 — 근골 mscx 케이스 39·msth 16·mslx 51, 심폐 cp8a 객관식 15·OX 13, cp8b 객관식 16·OX 9, cp9 객관식 15·OX 9, 신경계 nr1 10·nr2 8·nr3 5 (각 섹션 끝에 추가). 병리학은 이미 촘촘해서 추가 없음.
- 반영 이력: 2026-12-17 신경계 족보(`data-jokbo.js`, src `jb-nr` "신경계 기말 족보") — 족보 PDF 3종(2024-2 기말 박 교수님 23문항, 2024 신경2 기말 9문항, 선배 신경2 기말 4문항 = 36). 족보는 문제 목록만 있어서 항목마다 유인물 내용으로 문제를 만들고 족보 필기 답을 해설에 넣음. 처음엔 줄 그은 항목을 뺐으나 사용자가 "다 넣어줘" → 33문항 추가(박 교수님 5, 신경2 2, 선배 26; 총 69). 유인물에 없는 내용(TBI·파킨슨·SCI·신경분절 등)은 족보 답 + "일반 교과서 기준" 해설, 족보 답에 ?가 있던 건 "확실하지 않음" 표시. 족보 객관식은 id 종류 "x"(헬퍼 `X`, 정답 첫 번째).
- **신경계 물리치료는 객관식(`M`)·단답형(`S`, type "short")·서술형(`E`, type "essay")으로 만든다 (사용자 요청).** OX는 만들지 않음.
- 원본 강의 PDF는 저장소가 public 이라 커밋하지 않는다.

## 앱 동작 / 지금까지 정한 것

- 과목: 신경계·근골격계·심폐 물리치료, 병리학 (+ 해부학·생리학·운동학은 목록에 있으나 홈 바로가기 기본값에서는 제외).
- 홈 바로가기 기본값 `DEFAULT_SC`: 신경계, 근골격계, 심폐, 병리학, 족보, 오답, 카드, OX. 기존 사용자 설정은 `S.scClean1` 마이그레이션 플래그로 정리.
- **문제 풀이 방식(사용자 확정)**: 보기를 누르면 **즉시** 정답/오답 색 + 해설 표시. "선택 후 정답 확인 버튼" 방식은 사용자가 원하지 않아 되돌렸다.
- **문제 밑 버튼(2026-12-08 사용자 요청, 모든 과목·유형)**: 항상 `[‹ 이전 문제] [정답 확인] [다음 문제 ›]` 한 줄(`.qnav`). 정답 확인 = 객관식·OX는 안 풀고 정답·해설 보기(오답 기록), 단답형은 채점, 서술형은 모범답안 보기. 안 풀고 다음으로 건너뛸 수 있고, 이전으로 돌아가면 푼 답·해설이 그대로 보인다(문제별 상태 `st[i]`). 마지막 문제의 다음 버튼은 "결과 보기". 모의고사 화면은 별도(원래 이전/다음 있음).
- **챕터별 풀기(2026-12-13 사용자 요청)**: 과목 화면(`subjHub`)에 "챕터별 풀기" 목록(자료=SOURCES 단위, 이름에 "N장"이 있으면 장 번호순) → `chapHub` 화면: 이 챕터 전부 풀기(OX 포함, 안 푼 것부터)·이 챕터 오답·유형별(객관식/케이스/주관식/서술형/OX)·단원별.
- 저장: localStorage 키 `ptbank-v1` (이 기기에만 저장). 키 이름을 바꾸면 사용자 기록이 사라지니 바꾸지 않는다.
- 반응형: 기본 휴대폰, 768px+ 태블릿, 1024px+ 큰 화면 미디어쿼리. 사용 기기: 갤럭시 Z 폴드7, 갤럭시 탭 S10+.
- 아이콘: 곤색 배경 + 은행 건물 + 해골 (사용자가 준 이미지 그대로, 글자 없음). `pwa/icons/`에 192·512·180(apple) 크기.
- 테마색 `#33508f`, 폰트 Noto Sans KR.

## 관련 앱 (같은 UI 계열)

- 손해사정사 기출 앱 — 피티뱅크 UI의 원형
- 교양뱅크 — 피티뱅크를 복사·초기화해서 만든 교양 강의용 문제 은행 (별도 앱)
