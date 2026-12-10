from base64 import b64encode
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]


def data_url(path, content_type):
    return f'data:{content_type};base64,{b64encode(path.read_bytes()).decode("ascii")}'


def build():
    page = (ROOT / 'index.html').read_text(encoding='utf-8')
    css = (ROOT / 'site/styles.css').read_text(encoding='utf-8')
    js = (ROOT / 'site/preview.js').read_text(encoding='utf-8')
    license_text = (ROOT / 'site/assets/ofl-vazirmatn.txt').read_text(encoding='utf-8')
    css = re.sub(
        r"url\('(assets/[a-z-]+\.woff)'\)",
        lambda match: f"url('{data_url(ROOT / 'site' / match[1], 'font/woff')}')",
        css,
    )
    assert '</script' not in js.lower() and '</style' not in css.lower()
    page = page.replace('outputs/radio-raaz-logo.svg', data_url(ROOT / 'outputs/radio-raaz-logo.svg', 'image/svg+xml'))
    page = page.replace('<link rel="stylesheet" href="site/styles.css">', f'<style>\n{css}</style>')
    page = page.replace('  <script src="site/preview.js" defer></script>\n', '')
    page = page.replace('</body>', f'<script>\n{js}</script>\n</body>')
    page = page.replace('</html>', f'<!-- Vazirmatn font license\n{license_text.replace("--", "–")}\n-->\n</html>')
    return page


if __name__ == '__main__':
    (ROOT / 'outputs/radio-raaz-site.html').write_text(build(), encoding='utf-8')
