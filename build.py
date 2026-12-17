# index.html + numbers.js + numbers-template.json 을 HTML 파일 하나로 합친다
from pathlib import Path
d=Path(__file__).parent
h=(d/'index.html').read_text()
assert h.count('<!--NUMBERS-->')==1
h=h.replace('<!--NUMBERS-->','<script type="application/json" id="tpl">'+(d/'numbers-template.json').read_text()+'</script>\n<script>\n'+(d/'numbers.js').read_text()+'</script>')
(d/'풋볼킷츠 판매글 도우미.html').write_text(h)
