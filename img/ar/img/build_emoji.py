#!/usr/bin/env python3
"""
Анимированный эмодзи-герб для Telegram (WebM VP9, прозрачный фон).

Использование:
    python3 build_emoji.py                      # со стандартным орлом (icon.png)
    python3 build_emoji.py my_icon.png          # с другой иконкой
    python3 build_emoji.py my_icon.png -o sc1   # имя результата: sc1.webm / sc1_preview.gif

Нужно: python3, pillow, numpy, opencv-python, ffmpeg (с libvpx-vp9).
Иконка: PNG с прозрачным фоном, лучше квадратная или чуть шире, от 400 px.
"""
import argparse, math, os, subprocess, shutil, tempfile
import numpy as np, cv2
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))

# ---------- настройки анимации ----------
FPS        = 30
FRAMES     = 87          # 87/30 = 2.9 c  (лимит Telegram — 3 c)
YAW_DEG    = 16          # качание влево-вправо (градусы)
PITCH_DEG  = 3           # лёгкий наклон вверх-вниз для объёма
GLINT_FROM = 0.50        # блик: начало (доля цикла)
GLINT_TO   = 0.78        # блик: конец
GLINT_STR  = 0.85        # яркость блика
SS         = 4           # суперсэмплинг (сглаживание)
ICON_BOX   = (270, 225)  # максимальный размер иконки в щите, px (в системе 601x751)
ICON_CENTER= (300, 129)  # центр жёлтого поля щита

def load_texture(icon_path):
    # Загружаем вашу иконку напрямую
    icon = Image.open(icon_path).convert('RGBA')
    # Обрезаем прозрачные края (если нужно)
    bb = icon.getbbox()
    if bb:
        icon = icon.crop(bb)
    
    # Масштабируем иконку под размер, который использует скрипт
    # Можно использовать ICON_BOX как максимальный размер, или задать свой
    max_width, max_height = 400, 400 # Пример, подберите под ваш размер
    k = min(max_width / icon.width, max_height / icon.height)
    icon = icon.resize((max(1, round(icon.width * k)), max(1, round(icon.height * k))), Image.LANCZOS)
    
    # Возвращаем как numpy-массив
    return np.array(icon).astype(np.float32)

def glint_mask(h, w, p):
    """диагональная полоса, p от 0 до 1 — положение"""
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    d = (xx - w/2) + 0.55*(yy - h/2)          # диагональная координата
    span = w*0.5 + 0.55*h*0.5
    c = (-span - 0.15*w) + p*(2*span + 0.3*w)
    band1 = np.exp(-((d-c)/(0.07*w))**2)
    band2 = 0.55*np.exp(-((d-c-0.17*w)/(0.025*w))**2)
    return np.clip(band1+band2, 0, 1)

def render(icon_path, size, out_base):
    tex = load_texture(icon_path)
    S = size*SS
    th = int(S*0.94); tw = int(th*tex.shape[1]/tex.shape[0])
    tex = cv2.resize(tex, (tw, th), interpolation=cv2.INTER_AREA)
    a = tex[..., 3:4]/255.0
    rgb0 = tex[..., :3]
    h, w = th, tw
    src = np.float32([[0,0],[w,0],[w,h],[0,h]])
    tmp = tempfile.mkdtemp()
    for i in range(FRAMES):
        t = i/FRAMES
        yaw = math.radians(YAW_DEG)*math.sin(2*math.pi*t)
        pitch = math.radians(PITCH_DEG)*math.sin(2*math.pi*t + math.pi/2)
        # блик
        rgb = rgb0.copy()
        if GLINT_FROM <= t <= GLINT_TO:
            p = (t-GLINT_FROM)/(GLINT_TO-GLINT_FROM)
            g = glint_mask(h, w, p)[..., None]*GLINT_STR
            rgb = rgb + (255-rgb)*g*a
        # объёмное затенение: сторона от нас темнее
        yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
        shade = 1 + (xx/w-0.5)*math.sin(yaw)*0.55
        rgb = np.clip(rgb*shade[..., None], 0, 255)
        pm = np.concatenate([rgb*a, a*255], axis=2)       # premultiplied RGBA
        # 3D-проекция плоскости щита
        f = 3.2*h
        pts = []
        for (x, y) in [(-w/2,-h/2),(w/2,-h/2),(w/2,h/2),(-w/2,h/2)]:
            x1 = x*math.cos(yaw); z1 = x*math.sin(yaw)
            y2 = y*math.cos(pitch) - z1*math.sin(pitch)
            z2 = y*math.sin(pitch) + z1*math.cos(pitch)
            s = f/(f - z2)
            pts.append([S/2 + x1*s, S/2 + y2*s])
        M = cv2.getPerspectiveTransform(src, np.float32(pts))
        out = cv2.warpPerspective(pm, M, (S, S), flags=cv2.INTER_LINEAR,
                                  borderMode=cv2.BORDER_CONSTANT, borderValue=(0,0,0,0))
        out = cv2.resize(out, (size, size), interpolation=cv2.INTER_AREA)
        al = out[..., 3:4]
        col = np.where(al > 0.5, out[..., :3]/np.maximum(al, 1e-3)*255, 0)
        res = np.concatenate([np.clip(col,0,255), al], axis=2).astype(np.uint8)
        Image.fromarray(res, 'RGBA').save(f'{tmp}/f{i:03d}.png')
    return tmp

def encode(tmp, out, crf):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate',str(FPS),'-i',f'{tmp}/f%03d.png',
        '-c:v','libvpx-vp9','-pix_fmt','yuva420p','-b:v','0','-crf',str(crf),
        '-auto-alt-ref','0','-an','-metadata:s:v:0','alpha_mode=1',out], check=True)

if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    # Меняем 'icon' на 'icons' и добавляем nargs='*'
    ap.add_argument('icons', nargs='*', default=[os.path.join(HERE,'icon.png')])
    ap.add_argument('-o','--out', default=None)
    ap.add_argument('--size', type=int, default=100, help='100 для custom emoji, 512 для видео-стикера')
    a = ap.parse_args()

    for icon_path in a.icons:
        if not os.path.exists(icon_path):
            print(f'❌ Файл {icon_path} не найден, пропускаем.')
            continue

        # Если передан 1 файл и указан -o, берем его. Иначе берем имя файла.
        if a.out and len(a.icons) == 1:
            out_base = a.out
        else:
            out_base = os.path.splitext(os.path.basename(icon_path))[0]

        print(f'🎬 Обработка: {icon_path} -> {out_base}.webm')
        
        tmp = render(icon_path, a.size, out_base)
        webm = out_base + '.webm'
        
        for crf in (28, 32, 36, 40, 45):           # подбираем качество, чтобы влезть в 256 КБ
            encode(tmp, webm, crf)
            kb = os.path.getsize(webm)/1024
            if kb <= 255: break
            
        print(f'✅ {webm}: {a.size}x{a.size}, {FRAMES/FPS:.2f} c, {kb:.0f} КБ (crf {crf})\n')
        shutil.rmtree(tmp)

    print('🏁 Все файлы успешно обработаны!')