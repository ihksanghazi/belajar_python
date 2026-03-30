# belajar_python

Starter project modul Python + dokumentasi Docusaurus + deploy otomatis ke GitHub Pages.

## Struktur

- `src/belajar_python/` → source modul Python
- `tests/` → unit test
- `docs/` → project Docusaurus
- `.github/workflows/docs.yml` → workflow deploy GitHub Pages

## Jalankan modul Python (lokal)

```bash
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -e .
python -c "from belajar_python import sapa; print(sapa('Sandy'))"
```

## Jalankan test

```bash
pip install pytest
pytest -q
```

## Jalankan docs Docusaurus (lokal)

```bash
cd docs
npm install
npm run start
```

## Deploy ke GitHub Pages

1. Push semua file ke branch `main`
2. Di GitHub repo: **Settings → Pages**
3. Pada bagian **Build and deployment**, pilih **Source: GitHub Actions**
4. Workflow `Deploy Docusaurus to GitHub Pages` akan otomatis jalan saat push ke `main`

URL hasil deploy:

`https://ihksanghazi.github.io/belajar_python/`

## Catatan

- Nama package Python diset sebagai `belajar_python` (format valid untuk package).
- Jika ingin pakai nama lain, ubah di:
  - `pyproject.toml`
  - folder `src/<nama_package>/`
  - import di `tests/` dan `docs/`
