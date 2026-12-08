---
description: 자료/ 폴더(또는 대화에 첨부된) 강의자료·족보·zip을 피티뱅크에 머지하고 빌드
---
피티뱅크에 새 자료를 반영한다. CLAUDE.md의 "자료 반영(머지) 절차"를 그대로 따른다.

추가 요청: $ARGUMENTS

1. `자료/` 폴더(반영완료/ 제외)와 이번 대화에 첨부된 파일을 확인하고, 무엇을 받았는지 사용자에게 한 줄로 알려준다.
2. 자료 종류에 맞게 머지한다 (새 강의 → 새 src + 문제, 기존 강의 추가분 → 해당 섹션 끝에 추가, 족보 → data-jokbo.js, 피티뱅크 zip → src 비교 후 머지).
3. `node tools/check.js` 통과 → `python3 tools/build.py` → 브라우저로 콘솔 에러 확인.
4. `node tools/check.js --save` 로 스냅샷 갱신, 처리한 자료는 `자료/반영완료/`로 옮기고 커밋.
5. 사용자에게 무엇이 몇 개 추가됐는지(과목·강의별) 쉽게 요약하고, 배포 방법(Cloudflare Pages: push 자동 배포 또는 dist/ptbank-pwa.zip 업로드)을 알려준다.
