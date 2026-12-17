#!/usr/bin/env python3
"""피티뱅크 빌드: src/ 의 원본 + 데이터 파일 -> pwa/index.html (설치 가능한 앱)
사용법: python3 tools/build.py          (저장소 폴더에서 실행)
        python3 tools/build.py --zip    (+ dist/ptbank-pwa.zip 생성: Cloudflare 직접 업로드 용)
"""
import os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
OUT = os.path.join(ROOT, 'pwa', 'index.html')

# 순서 중요: data-zshuffle.js 는 반드시 마지막
DATA_FILES = ['data-patho.js', 'data-patho2.js', 'data-patho3.js', 'data-patho-mc.js', 'data-ms.js', 'data-cardio.js', 'data-neuro.js', 'data-jokbo.js', 'data-zshuffle.js']

PWA_TAGS = '''<link rel="manifest" href="/manifest.json">
<link rel="icon" type="image/png" href="/icons/icon-192.png">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="피티뱅크">
<meta name="theme-color" content="#33508f">'''
# 서비스워커 등록 + 새 버전이 설치되면 화면을 한 번 자동 새로고침 (예전 화면이 남지 않게)
SW = ("<script>if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;let done=false;"
      "navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!done){done=true;location.reload()}});"
      "window.addEventListener('load',()=>{navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(r=>r.update()).catch(()=>{});});}</script>")

src = open(os.path.join(SRC, 'pt-quiz.src.html'), encoding='utf-8').read()
assert src.count('/*@@DATA@@*/') == 1, 'placeholder /*@@DATA@@*/ missing'
assert '<title>피티뱅크</title>' in src, '<title> missing'

parts = []
for f in DATA_FILES:
    parts.append(f'\n// === {f} ===\n' + open(os.path.join(SRC, f), encoding='utf-8').read())
html = src.replace('/*@@DATA@@*/', ''.join(parts), 1)
html = html.replace('<title>피티뱅크</title>', '<title>피티뱅크</title>\n' + PWA_TAGS, 1)
html = html.rstrip() + '\n' + SW + '\n'
open(OUT, 'w', encoding='utf-8').write(html)

# 캐시 버전 올리기 (휴대폰에 설치된 앱이 새 버전을 받도록)
sw_path = os.path.join(ROOT, 'pwa', 'sw.js')
sw = open(sw_path, encoding='utf-8').read()
sw = re.sub(r"ptbank-v(\d+)", lambda m: f"ptbank-v{int(m.group(1))+1}", sw, count=1)
open(sw_path, 'w', encoding='utf-8').write(sw)
print(f'Built {OUT} ({len(html.encode()):,} bytes); {re.search(r"ptbank-v\d+", sw).group(0)}')

if '--zip' in sys.argv:
    import zipfile
    os.makedirs(os.path.join(ROOT, 'dist'), exist_ok=True)
    zp = os.path.join(ROOT, 'dist', 'ptbank-pwa.zip')
    pwa = os.path.join(ROOT, 'pwa')
    with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
        for d, _, fs in os.walk(pwa):
            for f in fs:
                full = os.path.join(d, f)
                z.write(full, os.path.relpath(full, pwa))
    print(f'Zipped {zp}')
