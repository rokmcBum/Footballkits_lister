# index.html + numbers.js + numbers-template.json 을 HTML 파일 하나로 합친다
# 풋볼킷츠 판매글 도우미.html: 내려받아 쓰는 파일, docs/index.html: GitHub Pages 배포용
from pathlib import Path
d=Path(__file__).parent
h=(d/'index.html').read_text()
assert h.count('<!--NUMBERS-->')==1
h=h.replace('<!--NUMBERS-->','<script type="application/json" id="tpl">'+(d/'numbers-template.json').read_text()+'</script>\n<script>\n'+(d/'numbers.js').read_text()+'</script>')
(d/'풋볼킷츠 판매글 도우미.html').write_text(h)
# 검색에 잡히지 않게 한다
assert h.count('<meta charset="utf-8">')==1
(d/'docs').mkdir(exist_ok=True)
(d/'docs/index.html').write_text(h.replace('<meta charset="utf-8">','<meta charset="utf-8"><meta name="robots" content="noindex,nofollow">'))
(d/'docs/.nojekyll').write_text('')
