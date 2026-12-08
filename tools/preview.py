#!/usr/bin/env python3
"""머지 전 확인용 미리보기: pwa/index.html -> dist/preview.html (claude.ai 아티팩트로 올리는 파일)
사용법: python3 tools/preview.py "PR #3 · 병리학 단답형·서술형"   (build.py 다음에 실행)
- 설치(PWA) 태그와 서비스워커 등록은 뺀다 (아티팩트에서는 동작하지 않음)
- 화면 맨 위에 '미리보기' 띠를 붙인다. 여기서 푼 기록은 미리보기에만 저장되고 실제 앱과 섞이지 않는다.
"""
import os, re, sys, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, 'pwa', 'index.html'), encoding='utf-8').read()
label = html.escape(sys.argv[1] if len(sys.argv) > 1 else '머지 전 확인용')

# PWA 태그·서비스워커 제거
src = re.sub(r'<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n?', '', src)
src = re.sub(r'<meta name="(apple-mobile-web-app-[a-z-]+|mobile-web-app-capable)"[^>]*>\n?', '', src)
src = re.sub(r"<script>if\('serviceWorker' in navigator\).*?</script>\n?", '', src, flags=re.S)
assert 'serviceWorker' not in src, 'service worker script not removed'

SEARCH = ('<meta name="claude:search" content="물리치료학과 시험공부 문제은행 앱의 미리보기. '
          '과목별 객관식·단답형·서술형 문제를 풀고, 키워드 카드와 원포인트 레슨으로 복습하고, 오답노트와 모의고사를 쓴다. '
          '휴대폰 앱 모양의 곤색 퀴즈 화면.">')
src = src.replace('<title>피티뱅크</title>', '<title>피티뱅크</title>\n' + SEARCH, 1)

BAR = (f'<div style="position:sticky;top:0;z-index:999;background:#33508f;color:#fff;'
       f'font:600 13px/1.4 \'Noto Sans KR\',sans-serif;padding:8px 14px;text-align:center">'
       f'미리보기 · {label} — 머지 전 확인용, 여기서 푼 기록은 실제 앱에 저장되지 않아요</div>')
src = re.sub(r'(<body[^>]*>)', lambda m: m.group(1) + '\n' + BAR, src, count=1)

os.makedirs(os.path.join(ROOT, 'dist'), exist_ok=True)
out = os.path.join(ROOT, 'dist', 'preview.html')
open(out, 'w', encoding='utf-8').write(src)
print(f'Preview {out} ({len(src.encode()):,} bytes)')
