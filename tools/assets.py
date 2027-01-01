"""Genera las imágenes de la web a partir de los originales de D:\\Alter Ego.

Los originales NO entran en el repo: aquí solo se leen. Lo que sale va a
src/static/assets/ y se publica. Todo se guarda sin metadatos (sin EXIF ni GPS)
y los certificados se rasterizan: se publica la imagen, nunca el PDF, para que
no quede nada debajo de los recuadros que tapan el DNI.

Uso:  python tools/assets.py
"""
import io
import os
import sys
import urllib.request

import pymupdf
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src", "static", "assets")
D = "D:/Alter Ego"
JORNADAS = f"{D}/Pictures/1 - Fotos/Fotos 2025/Editados"
CERTS = f"{D}/Documentos/4 - Titulos y certificados/1 - Cursos y certificados"

# nombre de salida -> número de la foto de las Jornadas (Mª Teresa Ivars)
PHOTOS = {
    "talk-agenda": 1,      # delante del índice de la charla (la de LinkedIn)
    "talk-closeup": 2,
    "talk-degree": 6,      # señalando el grado en la pantalla
    "talk-stage-bw": 8,    # plano general, blanco y negro
    "talk-prototypes": 13,
    "portrait-bw": 14,     # retrato, blanco y negro
    "talk-gesture": 15,
    "talk-hall": 16,       # la sala desde el fondo
}
WIDTHS = [640, 1100, 1800]

# Fotos de otras charlas (2019 y 2020). Son pequeñas: se guardan a su tamaño.
FOTOS_2019 = f"{D}/Pictures/1 - Fotos/Fotos 2019"
EXTRA = {
    "talk-roundtable": f"{FOTOS_2019}/FOTO_PATROCINIO_OPENDAYS_SANTIAGO_BERNABEU-131.jpg",  # mesa redonda, Open Days UE, 7 mar 2019
    "talk-panel": f"{FOTOS_2019}/FOTO_PATROCINIO_OPENDAYS_SANTIAGO_BERNABEU-128.jpg",       # la mesa entera
}
INTERVIEW = (f"{D}/Videos/3 - Recuerdos/Uni/Entrevista en IFEMA ( Aula ) GacelaRT.mp4", 55)  # fotograma, segundo 55


def widths_for(w):
    return [x for x in WIDTHS if x <= w * 0.9] + [min(w, 1800)]

VIDEOS = [
    "FixtZEOz024",  # Histera - Official Announcement Trailer (canal Histera)
    "0L5vFNC0l8M",  # Ancient Cities official release trailer (Uncasual Games)
    "pkxwL8zD2CU",  # Reel of Games And Projects 2022
    "D3DRjt30_e0",  # Boost-Up trailer
    "GSZrtl54-lY",  # Boost-Up gameplay
    "KS9cFwMeLAI",  # Mind Blood
    "hK1_HNOlW34",  # Tank Of Desert
    "m7g5bXhtHHw",  # Serious Game TFGS
    "FvWn9m0ifqA",  # Trade Degree reel
    "VBgTMoosUn0",  # Trade Degree arts
]

# salida -> (pdf, página)
CERT_FILES = {
    "scrum-master": ("1 - Agilidad y Scrum/Certificado Scrum Master (EN, 18-11-2023).pdf", 0),
    "product-owner": ("1 - Agilidad y Scrum/Certificado Product Owner (EN, 16-12-2023).pdf", 0),
    "kanban-essentials": ("1 - Agilidad y Scrum/Certificado Kanban Essentials (EN, 23-09-2023).pdf", 0),
    "scrum-level": ("1 - Agilidad y Scrum/Diploma asistencia Scrum Level (03-12-2023).pdf", 0),
    "agile-project-management": ("1 - Agilidad y Scrum/Certificado Agile Project Management (90 h, 2024, sin DNI).pdf", 0),
    "intro-cybersecurity": ("2 - Ciberseguridad/Insignia Introduction to Cybersecurity (26-11-2024).pdf", 0),
    "generacion-digital": ("3 - Cursos y talleres/Certificado MOOC Generacion Digital (EOI, 28-10-2024, sin DNI).pdf", 0),
    "activate-emprendimiento": ("3 - Cursos y talleres/Certificado Curso de emprendimiento (Activate, 11-2016).pdf", 0),
    "activate-estrategia-digital": ("3 - Cursos y talleres/Certificado Taller de estrategia digital (Activate Google, 11-2016).pdf", 0),
    "challenge-ue": ("4 - Challenged/Challenged (Certificado Finalizacion, sin DNI).pdf", 0),
}


# Capturas oficiales de Histera (ficha pública de Steam, app 1674590). Posición en la ficha -> nombre.
STEAM_APP = 1674590
STEAM_SHOTS = {1: "histera-1", 10: "histera-2", 16: "histera-3", 2: "histera-4", 12: "histera-5"}


# Capturas oficiales de Ancient Cities, el juego que salió de The Evolution of Time (ficha de Steam, app 667610)
CITIES_APP = 667610
CITIES_SHOTS = {1: "cities-1", 2: "cities-2", 17: "cities-3", 5: "cities-4", 23: "cities-5", 21: "cities-6"}


def steam(app=STEAM_APP, wanted=STEAM_SHOTS):
    import json
    with urllib.request.urlopen(urllib.request.Request(f"https://store.steampowered.com/api/appdetails?appids={app}&l=english", headers={"User-Agent": "Mozilla/5.0"}), timeout=30) as r:
        shots = json.load(r)[str(app)]["data"]["screenshots"]
    for pos, name in wanted.items():
        with urllib.request.urlopen(shots[pos]["path_full"], timeout=30) as r:
            im = Image.open(io.BytesIO(r.read())).convert("RGB")
        for w in widths_for(im.width):
            c = im.copy()
            c.thumbnail((w, w * 3))
            save_webp(c, os.path.join(OUT, "photos", f"{name}-{w}.webp"), 76)
        print("steam", name, im.size, widths_for(im.width))


# Fotogramas de los vídeos de sus prototipos (su canal de YouTube): nombre -> (vídeo, fotograma)
STILLS = {
    "early-1": ("D3DRjt30_e0", 3), "early-2": ("GSZrtl54-lY", 3), "early-3": ("hK1_HNOlW34", 3), "early-4": ("KS9cFwMeLAI", 1),
    "early-5": ("m7g5bXhtHHw", 2), "early-6": ("VBgTMoosUn0", 2), "early-7": ("VBgTMoosUn0", 1), "early-8": ("FvWn9m0ifqA", 2),
}


def stills():
    for name, (vid, k) in STILLS.items():
        with urllib.request.urlopen(f"https://i.ytimg.com/vi/{vid}/maxres{k}.jpg", timeout=30) as r:
            im = Image.open(io.BytesIO(r.read())).convert("RGB")
        for w in widths_for(im.width):
            c = im.copy()
            c.thumbnail((w, w * 3))
            save_webp(c, os.path.join(OUT, "photos", f"{name}-{w}.webp"), 78)
        print("still", name, im.size, widths_for(im.width))


def save_webp(im, path, quality=78):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    clean = Image.new(im.mode, im.size)
    clean.paste(im)  # copia sin metadatos
    clean.save(path, "WEBP", quality=quality, method=6)


def photos():
    for name, n in PHOTOS.items():
        src = os.path.join(JORNADAS, f"MªTeresa Ivars_Jornadas ({n}).jpg")
        im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
        for w in WIDTHS:
            r = im.copy()
            r.thumbnail((w, w * 3))
            save_webp(r, os.path.join(OUT, "photos", f"{name}-{w}.webp"))
        print("foto", name, im.size)
    import subprocess, tempfile
    extra = dict(EXTRA)
    tmp = os.path.join(tempfile.gettempdir(), "talk-interview.png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(INTERVIEW[1]), "-i", INTERVIEW[0], "-frames:v", "1", tmp], check=True)
    extra["talk-interview"] = tmp
    for name, src in extra.items():
        im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
        for w in widths_for(im.width):
            r = im.copy()
            r.thumbnail((w, w * 3))
            save_webp(r, os.path.join(OUT, "photos", f"{name}-{w}.webp"))
        print("foto", name, im.size, widths_for(im.width))
    # imagen para compartir (1200x630) a partir de la del índice
    im = ImageOps.exif_transpose(Image.open(os.path.join(JORNADAS, "MªTeresa Ivars_Jornadas (1).jpg"))).convert("RGB")
    og = ImageOps.fit(im, (1200, 630), centering=(0.5, 0.42))
    clean = Image.new("RGB", og.size)
    clean.paste(og)
    clean.save(os.path.join(OUT, "og.jpg"), "JPEG", quality=84, optimize=True)


def videos():
    for vid in VIDEOS:
        data = None
        for kind in ("maxresdefault", "sddefault", "hqdefault"):
            try:
                with urllib.request.urlopen(f"https://i.ytimg.com/vi/{vid}/{kind}.jpg", timeout=20) as r:
                    data = r.read()
                if len(data) > 5000:
                    break
            except Exception:
                data = None
        if not data:
            print("SIN MINIATURA", vid)
            continue
        im = Image.open(io.BytesIO(data)).convert("RGB")
        w, h = im.size
        if abs(w / h - 16 / 9) > 0.02:  # sddefault y hqdefault vienen en 4:3 con bandas
            nh = int(w * 9 / 16)
            top = (h - nh) // 2
            im = im.crop((0, top, w, top + nh))
        im.thumbnail((960, 960))
        save_webp(im, os.path.join(OUT, "video", f"{vid}.webp"), 74)
        print("video", vid, kind, im.size)


def certs():
    for name, (rel, page) in CERT_FILES.items():
        doc = pymupdf.open(os.path.join(CERTS, rel))
        p = doc[page]
        zoom = 1800 / max(p.rect.width, p.rect.height)
        pm = p.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
        im = Image.frombytes("RGB", (pm.width, pm.height), pm.samples)
        if name == "challenge-ue":  # escaneo en A4 con media hoja en blanco
            bbox = ImageOps.invert(im.convert("L")).point(lambda v: 255 if v > 24 else 0).getbbox()
            if bbox:
                pad = 40
                im = im.crop((max(0, bbox[0] - pad), max(0, bbox[1] - pad), min(im.width, bbox[2] + pad), min(im.height, bbox[3] + pad)))
        full = im.copy()
        full.thumbnail((1600, 1600))
        save_webp(full, os.path.join(OUT, "certs", f"{name}.webp"), 80)
        th = im.copy()
        th.thumbnail((520, 520))
        save_webp(th, os.path.join(OUT, "certs", f"{name}-thumb.webp"), 72)
        print("cert", name, full.size)


if __name__ == "__main__":
    what = sys.argv[1:] or ["photos", "videos", "certs"]
    if "photos" in what:
        photos()
    if "videos" in what:
        videos()
    if "certs" in what:
        certs()
    if "steam" in what:
        steam()
    if "stills" in what:
        stills()
    if "cities" in what:
        steam(CITIES_APP, CITIES_SHOTS)
