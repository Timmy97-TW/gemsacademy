#!/usr/bin/env python3
"""Hubot Sans（iGEM 的字體）給 igem 頁用的精簡版：src/brand/igem/hubot-sans.ttf -> hubot-sans.woff2

頁面只用字重 600、700，寬度 100%，正體（pages.css 的 .ig-*）。這支把 wdth 固定在 100、ital 固定在 0
（字重軸 200–900 整條留著，原因見下），字元只留基本拉丁、Latin-1 與常用標點，再壓成 woff2。原本的 ttf 留在 src 當來源，不複製到 dist。
頁面要用別的字重或寬度時，改下面的範圍重跑，並同步 pages.css 的 @font-face。

要 fonttools 與 brotli（這台在 /Library/Frameworks/Python.framework/Versions/3.13/bin/python3）：
  python3 tools/hubot.py
"""
import os
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src', 'brand', 'igem')
font = TTFont(os.path.join(HERE, 'hubot-sans.ttf'))
# wght 整條軸留著：只留 600–700 的話預設值會從 200 搬到 600，字寬在那裡被取整數，和原本內插出來的差不到千分之一 em，
# 但 390 寬的獎名會因此多折一行（2026-12-18 試過）。wdth、ital 固定在原本的預設值，不影響任何數字。
font = instancer.instantiateVariableFont(font, {'wdth': 100, 'ital': 0})
opts = subset.Options()
opts.flavor = 'woff2'
opts.layout_features = ['*']
opts.name_IDs = ['*']
opts.notdef_outline = True
# 子集預設會丟掉舊式 cmap、非 Unicode 平台的 name 紀錄、glyph 名稱並重算 OS/2 的字元範圍。丟了之後 macOS 的 Chrome
# 在 1 倍螢幕把 13–14px 的字畫得比原本細一點（3 倍螢幕與大字沒差；2026-12-18 逐項試出來）。全部留著，多 2 KB。
opts.glyph_names = True
opts.legacy_cmap = True
opts.symbol_cmap = True
opts.prune_unicode_ranges = False
opts.name_legacy = True
opts.name_languages = ['*']
opts.drop_tables = []
opts.notdef_glyph = True
opts.recommended_glyphs = True
opts.unicodes = (list(range(0x20, 0x7F)) + list(range(0xA0, 0x100)) +
                 [0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x2032, 0x2033, 0x20AC, 0x2122, 0x2212])
s = subset.Subsetter(opts)
s.populate(unicodes=opts.unicodes)
s.subset(font)
out = os.path.join(HERE, 'hubot-sans.woff2')
font.flavor = 'woff2'
font.save(out)
print(out, os.path.getsize(out), 'bytes;', len(font.getGlyphOrder()), 'glyphs;', [(a.axisTag, a.minValue, a.maxValue) for a in font['fvar'].axes])
