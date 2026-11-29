# -*- mode: python ; coding: utf-8 -*-
# EasyBloc Galaxia : exe Windows fabrique par PyInstaller (python -m PyInstaller --noconfirm app.spec).
# Mode dossier ("onedir", comme EasyBloc micro:bit) : dist/EasyBlocGalaxia_V0.9/ contient l'exe et _internal/.
# Un exe unique ("onefile") se decompresse dans un dossier temporaire a chaque lancement : Defender le classait
# comme dangereux. Distribuer le dossier entier (zip), jamais l'exe seul.
# outils/ (fabrication des fiches et des exercices) n'est pas livre.


a = Analysis(
    ['app.py'],
    pathex=[],
    binaries=[],
    datas=[('index.html', '.'), ('multi.html', '.'), ('exercices.json', '.'), ('icone.png', '.'), ('icone.ico', '.'),
           ('logo_ts.png', '.'), ('readme.txt', '.'), ('js', 'js'), ('css', 'css'), ('lib', 'lib'), ('aide', 'aide')],
    hiddenimports=[],
    hookspath=[],
    hooksconfig={},
    runtime_hooks=[],
    excludes=['tkinter', 'unittest', 'pydoc', 'test'],
    noarchive=False,
    optimize=0,
)
pyz = PYZ(a.pure)

exe = EXE(
    pyz,
    a.scripts,
    [],
    exclude_binaries=True,
    name='EasyBlocGalaxia_V0.9',
    version='version_info.txt',
    icon='icone.ico',   # carte Galaxia et blocs sur fond violet (maquette C, 29/11/2026)
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=False,
    console=False,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
)

coll = COLLECT(
    exe,
    a.binaries,
    a.datas,
    strip=False,
    upx=False,
    upx_exclude=[],
    name='EasyBlocGalaxia_V0.9',
)
