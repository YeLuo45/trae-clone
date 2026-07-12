#!/usr/bin/env python3
"""Download TRAE page assets from lf-cdn.trae.com.cn."""
import re
import subprocess
import json
from pathlib import Path

# Asset URLs (extracted from recon)
ASSETS = [
    # value-0X screenshots (mobile + 2 features)
    ('value-01.2d9f646e.png', 'https://lf-cdn.trae.com.cn/obj/trae-com-cn/trae_website_prod_cn/static/image/value-01.2d9f646e.png'),
    ('value-02.72fc3e63.png', 'https://lf-cdn.trae.com.cn/obj/trae-com-cn/trae_website_prod_cn/static/image/value-02.72fc3e63.png'),
    ('value-03.404b68ec.png', 'https://lf-cdn.trae.com.cn/obj/trae-com-cn/trae_website_prod_cn/static/image/value-03.404b68ec.png'),
    ('value-04.a861e282.png', 'https://lf-cdn.trae.com.cn/obj/trae-com-cn/trae_website_prod_cn/static/image/value-04.a861e282.png'),
    # IDE features (1-Agent, 2-MCP, 3-Context, 4-Autocomplete)
    ('1-Agent.c0fc9e40.png', 'https://lf-cdn.trae.com.cn/obj/trae-com-cn/trae_website_prod_cn/static/image/1-Agent.c0fc9e40.png'),
    ('2-MCP.0260b037.png', 'https://lf-cdn.trae.com.cn/obj/trae-com-cn/trae_website_prod_cn/static/image/2-MCP.0260b037.png'),
    ('3-Context.2161c792.png', 'https://lf-cdn.trae.com.cn/obj/trae-com-cn/trae_website_prod_cn/static/image/3-Context.2161c792.png'),
    ('4-Autocomplete.d52abb7a.png', 'https://lf-cdn.trae.com.cn/obj/trae-com-cn/trae_website_prod_cn/static/image/4-Autocomplete.d52abb7a.png'),
]

# Simple semantic mapping
NAMES = {
    'value-01.2d9f646e': 'value-01',
    'value-02.72fc3e63': 'value-02',
    'value-03.404b68ec': 'value-03',
    'value-04.a861e282': 'value-04',
    '1-Agent.c0fc9e40': '1-Agent',
    '2-MCP.0260b037': '2-MCP',
    '3-Context.2161c792': '3-Context',
    '4-Autocomplete.d52abb7a': '4-Autocomplete',
}

OUT = Path('/home/hermes/projects/trae-clone/web/public/assets')
OUT.mkdir(parents=True, exist_ok=True)

downloaded = 0
for filename, url in ASSETS:
    name = NAMES.get(filename.rsplit('.', 1)[0], filename.rsplit('.', 1)[0])
    ext = '.' + url.rsplit('.', 1)[-1].lower().split('?')[0]
    if not ext.startswith('.png'):
        ext = '.png'
    outpath = OUT / f"{name}{ext}"
    if outpath.exists() and outpath.stat().st_size > 1000:
        print(f'  ✓ {name}{ext} (cached, {outpath.stat().st_size//1024}KB)')
        continue
    try:
        result = subprocess.run(
            ['curl', '-sSL', '--max-time', '30',
             '-A', 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
             '-H', 'Referer: https://www.trae.cn/',
             '-o', str(outpath), url],
            capture_output=True, timeout=40
        )
        if outpath.exists() and outpath.stat().st_size > 1000:
            downloaded += 1
            print(f'  ✓ {name}{ext} ({outpath.stat().st_size//1024}KB)')
        else:
            if outpath.exists():
                outpath.unlink()
            print(f'  ✗ {name} (empty)')
    except Exception as e:
        print(f'  ✗ {name}: {e}')

# Also try favicon
favicon_url = 'https://www.trae.cn/favicon.ico'
favpath = OUT / 'favicon.ico'
if not favpath.exists():
    subprocess.run(
        ['curl', '-sSL', '--max-time', '15',
         '-A', 'Mozilla/5.0', '-o', str(favpath), favicon_url],
        capture_output=True, timeout=20
    )

# Try to find a logo PNG (TRAE logo) - use a "TRAE" text icon as fallback if no logo found
# The page has SVG logos but for now we'll use a simple icon

print(f'\nDone: {downloaded} new, {len(list(OUT.iterdir()))} total')