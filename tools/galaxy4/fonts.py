# The two typefaces of the open galaxy (Brian's choice, 2026-12-30: "Nature film"), made from the test's files: python3 tools/galaxy4/fonts.py (needs fonttools and brotli).
# Names: Newsreader, only the weights used. Text: Source Sans 3. In both the typewriter apostrophe draws the proper curly one, so no word of the game has to change.
# Changed files may not keep a reserved name (Source), so both carry their own. The licence texts ship beside them.
import shutil
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
SRC, OUT = 'public/type-look/fonts/', 'public/galaxy4/fonts/'
for src, out, name, licence, axes in (('newsreader', 'names', 'Open Galaxy Names', 'newsreader', {'wght': (500, 600), 'opsz': (16, 72)}), ('sourcesans', 'text', 'Open Galaxy Text', 'source-sans-3', {'wght': (400, 800)})):
    t = instancer.instantiateVariableFont(TTFont(SRC + src + '.woff2'), axes)
    for c in t['cmap'].tables:
        if 0x27 in c.cmap and 0x2019 in c.cmap: c.cmap[0x27] = c.cmap[0x2019]
    for r in t['name'].names:
        if r.nameID in (1, 4, 16, 18, 21): r.string = name
        if r.nameID in (3, 6, 25): r.string = name.replace(' ', '')
    t.flavor = 'woff2'; t.save(OUT + out + '.woff2'); shutil.copy(SRC + 'licences/' + licence + '.txt', OUT + licence + '-licence.txt')
