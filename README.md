# 피티뱅크 (PT Bank)

물리치료학과 시험공부 앱 (PWA). 자세한 구조·규칙은 `CLAUDE.md`.

## 자료 반영하는 법 (Claude Code)

1. 강의자료·필기·족보 사진을 대화에 첨부하거나 `자료/` 폴더에 넣는다.
2. "자료 반영해줘" 또는 `/update` 라고 한다.
3. Claude가 문제를 만들어 머지 → 검사(`tools/check.js`) → 빌드 → 커밋까지 한다.
4. 배포(Cloudflare Pages): 이 GitHub 저장소에 Pages를 연결해 두면 push 때 자동 배포 (빌드 명령 없음, 출력 폴더 `pwa`). 아니면 `dist/ptbank-pwa.zip`을 Pages 대시보드에 업로드.
