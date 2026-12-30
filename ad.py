"""Render DevKaj's animated feed spot from the supplied narration and SRT."""

import re
import subprocess
import sys
import wave
from functools import lru_cache
from math import cos, pi, sin
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ink, blue, sun, mint, white, red = (
    "#111337",
    "#5038f5",
    "#ffdb48",
    "#39ecbd",
    "#ffffff",
    "#ff684b",
)
lav = "#e4e5ff"
scenes = [
    (0, "প্রতিদিন", "লাখ টাকার কেনাবেচা", "merchant"),
    (2.92, "গুদামে", "কত টাকার মাল?", "stock"),
    (6.25, "বাজারে", "কত টাকা পাওনা?", "cash"),
    (8.55, "আজকের", "প্রকৃত লাভ কত?", "chart"),
    (10.45, "এখনই কি", "বলতে পারবেন?", "ask"),
    (11.75, "ঢাকার", "বড় মোকাম", "city"),
    (13.84, "জেলা থেকে", "উপজেলার বাজার", "truck"),
    (15.45, "গ্রামাঞ্চলের", "আড়ত", "farm"),
    (17.35, "শহরের", "পাইকারি বাজার", "city"),
    (19.35, "প্রতিদিন", "পণ্য সরবরাহ", "truck"),
    (22.4, "কৃষিপণ্যের", "আড়তদার", "farm"),
    (24.22, "খাদ্যপণ্যের", "ডিস্ট্রিবিউটর", "food"),
    (26.04, "নির্মাণসামগ্রীর", "ডিলার", "brick"),
    (27.85, "যেকোনো পণ্যের", "পাইকারি ব্যবসায়ী", "merchant"),
    (30.55, "ব্যবসা পরিচালনা", "হোক আরও সহজ", "chart"),
    (33.42, "আপনার পাশে", "DevKaj", "logo"),
    (35.1, "পণ্য কেনা", "ক্রয় হিসাব", "buy"),
    (36.24, "গুদামে জমা", "স্টক আপডেট", "stock"),
    (37.4, "দোকানভিত্তিক", "অর্ডার", "order"),
    (38.68, "পণ্য পৌঁছানো", "ডেলিভারি", "truck"),
    (39.61, "পাওনার হিসাব", "বাকি আদায়", "cash"),
    (40.8, "প্রতিদিনের", "লাভ–ক্ষতি", "chart"),
    (42.35, "সব হিসাব", "এক সিস্টেমে", "dash"),
    (45, "সেলসম্যানের হাতে", "মোবাইল অ্যাপ", "sales"),
    (46.55, "মোবাইল থেকেই", "অর্ডার নিন", "order"),
    (48.2, "যেখানেই থাকুন", "ব্যবসার খবর নিন", "remote"),
    (50.5, "এক নজরে", "সর্বশেষ হিসাব", "dash"),
    (52.85, "আপনার ব্যবসা", "আপনার নিয়মে", "merchant"),
    (55.16, "প্রয়োজনমতো", "কাস্টম সফটওয়্যার", "dash"),
    (56.85, "হাতের মুঠোয়", "মোবাইল অ্যাপ", "order"),
    (58.03, "অনলাইনে", "নিজস্ব ওয়েবসাইট", "web"),
    (59.64, "বড় হচ্ছে", "আপনার ব্যবসা", "chart"),
    (61.55, "এবার আধুনিক করুন", "হিসাব ও পরিচালনা", "dash"),
    (64.45, "আজই যোগাযোগ করুন", "DevKaj", "end"),
]


@lru_cache(None)
def font(size):
    face = ImageFont.truetype("font.ttf", size)
    face.set_variation_by_axes([750])
    return face


def text(left, top, label, size, color=ink, limit=940):
    size = min(size, int(size * limit / max(1, font(size).getlength(label))))
    face = font(size)
    bounds = face.getbbox(label)
    draw.text(
        (left - (bounds[0] + bounds[2]) / 2, top - (bounds[1] + bounds[3]) / 2),
        label,
        color,
        font=face,
    )


def box(left, top, width, height, color, radius=0):
    draw.rounded_rectangle((left, top, left + width, top + height), radius, color)


def dot(left, top, radius, color):
    draw.ellipse((left - radius, top - radius, left + radius, top + radius), color)


def poly(color, *points):
    draw.polygon(points, color)


def parcel(left, top, width=160):
    box(left, top, width, width * 0.82, "#ffad53", 6)
    box(left, top, width * 0.24, width * 0.82, "#e37637", 4)
    box(left + width * 0.53, top, width * 0.16, width * 0.32, "#ffeaac")
    box(left + width * 0.63, top + width * 0.53, width * 0.27, width * 0.18, white, 2)
    for offset in range(4):
        box(
            left + width * (0.67 + 0.05 * offset),
            top + width * 0.56,
            3,
            width * 0.11,
            ink,
        )


def person(center, kind, time):
    skin = "#c9784d" if kind in ("farm", "merchant", "ask") else "#eb9962"
    shirt = {
        "farm": "#078474",
        "food": red,
        "brick": "#1262a9",
        "sales": blue,
        "ask": blue,
    }.get(kind, "#3933a3")
    box(center - 198, 757, 396, 282, shirt, 100)
    box(center - 47, 690, 94, 116, skin, 35)
    poly(
        white, (center - 67, 752), (center, 808), (center - 38, 848), (center - 92, 776)
    )
    poly(
        white, (center + 67, 752), (center, 808), (center + 38, 848), (center + 92, 776)
    )
    for step in range(3):
        dot(center, 856 + step * 45, 6, white)
    top = 500 + 8 * sin(time * 4)
    box(center - 121, top - 25, 242, 198, ink, 85)
    for side in [-1, 1]:
        dot(center + side * 106, top + 131, 26, skin)
    box(center - 100, top + 16, 200, 228, skin, 82)
    if kind in ("farm", "merchant", "remote"):
        box(center - 99, top + 143, 198, 108, ink, 54)
        box(center - 71, top + 127, 142, 85, skin, 42)
    for side in [-1, 1]:
        eye = center + side * 45
        box(eye - 20, top + 82, 40, 9, ink, 5)
        box(eye - 7, top + 108, 14, 4 if time % 2.3 < 0.12 else 19, ink, 7)
        if kind in ("food", "remote", "ask"):
            draw.ellipse(
                (eye - 34, top + 88, eye + 34, top + 150), outline=ink, width=6
            )
            box(center - 12, top + 110, 24, 6, ink)
    poly(
        "#ac503a",
        (center, top + 120),
        (center - 11, top + 151),
        (center + 9, top + 151),
    )
    draw.arc((center - 31, top + 150, center + 31, top + 190), 12, 168, white, 7)
    if kind == "brick":
        box(center - 123, top - 46, 246, 108, sun, 54)
        box(center - 143, top + 30, 286, 27, "#ffab18", 12)
        box(center - 23, top - 54, 46, 85, "#ffba21", 12)
    elif kind == "farm":
        box(center - 128, top - 20, 256, 75, red, 31)
        for offset in range(-100, 112, 32):
            box(center + offset, top - 17, 9, 69, "#ffb398")
    else:
        draw.ellipse((center - 133, top - 48, center + 54, top + 56), ink)
        draw.ellipse((center + 19, top - 29, center + 123, top + 62), ink)
    if kind in ("remote", "sales"):
        box(center + 74, 775, 117, 203, ink, 20)
        dot(center + 96, 798, 10, lav)
        box(center + 151, 872, 67, 115, skin, 32)
        for step in range(3):
            box(center + 116, 875 + step * 26, 79, 23, skin, 11)


def goods(left, kind, top):
    if kind == "farm":
        for row in range(3):
            for col in range(row + 3):
                pos = left + 55 * col + 55 - 27 * row
                height = top + row * 44
                dot(pos, height, 34, red if left < 500 else "#82d138")
                dot(pos - 11, height - 12, 7, "#ffde99")
                poly(
                    "#087464",
                    (pos - 19, height - 32),
                    (pos + 19, height - 32),
                    (pos, height - 18),
                )
        for row in range(3):
            box(left - 36, top + 92 + row * 36, 301, 30, "#c67832", 5)
    elif kind == "food":
        for col in range(4):
            pos = left + col * 68
            box(pos + 12, top, 37, 67, red, 6)
            box(pos, top + 35, 62, 165, sun, 21)
            box(pos, top + 84, 62, 78, "#007b69")
            dot(pos + 31, top + 123, 19, white)
    elif kind == "brick":
        for row in range(4):
            for col in range(2):
                pos = left + col * 135 + row % 2 * 35
                box(pos, top + row * 51, 130, 46, "#cc4d2b", 4)
                box(pos, top + row * 51, 88, 46, "#ff8052", 4)
    else:
        parcel(left, top + 40, 205)
        parcel(left + 142, top + 92, 140)


def dashboard(kind, progress):
    phone = kind in ("order", "buy")
    left = 319 if phone else 112
    width = 1080 - 2 * left
    box(left, 459, width, 568, ink, 49)
    box(left + 15, 474, width - 30, 538, white, 37)
    if phone:
        box(480, 471, 120, 21, ink, 10)
        text(
            540,
            554,
            "মেসার্স রহমান স্টোর" if kind == "order" else "ক্রয় রসিদ",
            40,
            blue,
            380,
        )
        for row, (name, count) in enumerate(
            [("চাল", "১০ বস্তা"), ("তেল", "৫ কার্টন"), ("ডাল", "২ বস্তা")]
        ):
            top = 604 + row * 86
            box(351, top, 378, 75, lav, 16)
            text(423, top + 36, name, 36)
            text(633, top + 36, count, 34)
        box(350, 886, 380, 97, mint if progress > 0.45 else blue, 22)
        text(
            540,
            934,
            ("অর্ডার নেওয়া হয়েছে" if kind == "order" else "ক্রয় সম্পন্ন")
            if progress > 0.45
            else "নিশ্চিত করুন",
            40,
            ink if progress > 0.45 else white,
            355,
        )
        return
    for step, color in enumerate([red, sun, mint]):
        dot(177 + step * 30, 519, 9, color)
    text(540, 524, "DevKaj" if kind == "web" else "ব্যবসার হিসাব", 41, blue)
    if kind == "web":
        box(155, 573, 770, 137, blue, 20)
        text(540, 641, "আমাদের পণ্য", 59, white)
        for col in range(3):
            pos = 177 + col * 244
            parcel(pos, 747, 180)
            text(pos + 90, 942, ["চাল", "তেল", "ডাল"][col], 40)
    else:
        for col, label in enumerate(["বিক্রি", "পাওনা", "লাভ"]):
            pos = 155 + col * 260
            box(pos, 580, 248, 136, [lav, "#fff2b9", "#a4f8dc"][col], 20)
            text(pos + 124, 620, label, 35)
            text(pos + 124, 676, ["৳ ৮৫,০০০", "৳ ১৮,০০০", "৳ ৯,৫০০"][col], 39)
        for col, height in enumerate([63, 92, 84, 129, 103, 154, 190]):
            level = height * min(1, max(0.02, progress * 3 - col * 0.13))
            box(
                177 + col * 107,
                943 - level,
                73,
                level,
                blue if col < 6 else "#009a83",
                10,
            )
        text(540, 980, "নমুনা হিসাব", 26)
    box(67, 1012, 946, 29, "#9eabde", 14)


def illustration(kind, time, progress):
    drift = round(12 * sin(4 * time))
    if kind in ("order", "dash", "web", "buy"):
        dashboard(kind, progress)
    elif kind in ("truck", "city", "stock"):
        for col in range(9):
            left = 60 + col * 111 - int(progress * 85)
            top = 565 + int(87 * sin(col * 7.7))
            box(left, top, 106, 976 - top, "#a1abef", 5)
            for row in range(4):
                box(left + 18, top + 23 + row * 56, 61, 24, lav, 3)
        if kind == "city":
            box(145, 681, 790, 348, ink)
            for col in range(10):
                pos = 100 + 88 * col
                color = white if col % 2 else red
                box(pos, 623, 88, 111, color)
                dot(pos + 44, 734, 44, color)
            goods(156, "farm", 819 + drift)
            goods(423, "food", 815)
            goods(683, "merchant", 813 - drift)
        elif kind == "stock":
            box(144, 626, 792, 393, white)
            box(206, 667, 668, 352, ink)
            poly(blue, (88, 636), (540, 441), (992, 636))
            for col in range(4):
                for row in range(2):
                    parcel(
                        217 + col * 164,
                        879 - row * 139 - int((1 - progress) * row * 43),
                        155,
                    )
        else:
            left = int(76 + 190 * progress)
            top = 619 + int(4 * sin(time * 20))
            box(left, top, 475, 297, blue, 21)
            text(left + 237, top + 146, "DevKaj", 90, white)
            box(left + 477, top + 74, 231, 230, sun, 39)
            box(left + 510, top + 103, 177, 106, ink, 16)
            box(left + 666, top + 236, 49, 30, white, 9)
            box(left - 10, top + 288, 740, 44, ink, 13)
            for wheel in [left + 129, left + 579]:
                dot(wheel, top + 332, 73, ink)
                dot(wheel, top + 332, 42, white)
                dot(
                    wheel + 19 * cos(time * 11),
                    top + 332 + 19 * sin(time * 11),
                    12,
                    blue,
                )
    elif kind == "cash":
        for step in range(3):
            left = 175 + step * 51
            top = 500 + step * 66 + drift
            box(left, top, 560, 311, ink, 26)
            box(left + 7, top + 7, 546, 297, ["#05b899", "#2ed8ac", mint][step], 22)
            dot(left + 280, top + 155, 118, ink)
            text(left + 280, top + 155, "৳", 151, mint)
            for side in [69, 491]:
                dot(left + side, top + 155, 27, white)
        dot(790, 900 + drift, 104, "#ef9224")
        dot(790, 889 + drift, 98, sun)
        text(790, 889 + drift, "৳", 113)
    elif kind == "chart":
        for col, height in enumerate([130, 206, 169, 285, 385]):
            level = height * min(1, 0.15 + progress * 2.3 - col * 0.03)
            box(
                194 + col * 146,
                1008 - level,
                111,
                level,
                blue if col < 4 else "#00967b",
                17,
            )
        draw.line(
            [(210, 764), (396, 637), (531, 684), (827, 487)], ink, 24, joint="curve"
        )
        poly(ink, (728, 490), (854, 463), (826, 583))
        dot(310, 563 + drift, 93, sun)
        text(310, 563 + drift, "৳", 112)
    elif kind == "logo":
        image.paste(mark.resize((422, 422)), (329, 528 + drift))
    else:
        person(540, kind, time)
        if kind == "ask":
            for side in [-1, 1]:
                text(540 + side * 276, 675 + side * drift, "?", 210, blue)
        elif kind in ("sales", "remote"):
            box(95, 611 + drift, 301, 110, blue, 33)
            text(
                245,
                666 + drift,
                "নতুন অর্ডার" if kind == "sales" else "আজকের বিক্রি",
                43,
                white,
            )
        else:
            goods(112, kind, 820 + drift)
            goods(695, kind, 820 - drift)
            if kind == "merchant":
                dot(800, 616 + drift, 91, sun)
                text(800, 616 + drift, "৳", 106)
    box(73, 1030, 934, 16, ink, 8)


def captions(path):
    result = []
    for block in re.split(r"\n\s*\n", Path(path).read_text().strip()):
        _, timing, phrase = block.split("\n", 2)
        start, end = [
            sum(
                int(part) * scale
                for part, scale in zip(re.split("[:,]", stamp), [3600, 60, 1, 0.001])
            )
            for stamp in timing.split(" --> ")
        ]
        words = phrase.split()
        lines = [phrase]
        if len(words) > 1 and font(55).getlength(phrase) >= 920:
            split = min(
                range(1, len(words)),
                key=lambda index: abs(
                    font(55).getlength(" ".join(words[:index]))
                    - font(55).getlength(" ".join(words[index:]))
                ),
            )
            lines = [" ".join(words[:split]), " ".join(words[split:])]
        result.append((start, end, lines))
    return result


def frame(time):
    global image, draw
    index = max(idx for idx, item in enumerate(scenes) if item[0] <= time)
    start, title, focus, kind = scenes[index]
    elapsed = time - start
    progress = elapsed / (
        (scenes[index + 1][0] if index + 1 < len(scenes) else 69.52) - start
    )
    shift = int(38 * max(0, 1 - elapsed * 4) ** 3)
    image = Image.new("RGB", (1080, 1350), ink)
    draw = ImageDraw.Draw(image)
    if kind == "end":
        for radius in range(480, 1060, 91):
            span = radius + int(elapsed * 35) % 91
            draw.ellipse(
                (540 - span, 580 - span, 540 + span, 580 + span),
                outline="#302972",
                width=4,
            )
        image.paste(mark, (450, 148 + shift))
        text(540, 436, "DevKaj", 150, white)
        text(540, 622, title, 80, mint)
        box(93, 724, 894, 166, sun, 83)
        text(540, 807, "01836804419", 114, ink, 824)
        text(540, 994, "devkaj.com", 87, white)
    else:
        box(0, 0, 1080, 1100, blue if index % 3 else "#292183")
        image.paste(mark.resize((76, 76)), (60, 51))
        text(227, 91, "DevKaj", 52, white)
        text(880, 91, "devkaj.com", 40, white)
        text(540 - shift, 216, title, 72, white)
        text(540 + shift, 335, focus, 105, sun)
        box(42, 426 + shift, 996, 650, lav, 65)
        dot(540, 739, 303, "#f5f5ff")
        for side in [-1, 1]:
            for step in range(3):
                left = 540 + side * (360 + step * 28)
                top = 529 + step * 41 + 13 * sin(time * 4 + step)
                box(left - 4, top - 14, 8, 28, blue, 4)
                box(left - 14, top - 4, 28, 8, blue, 4)
        illustration(kind, time, progress)
    for begin, end, lines in subs:
        if begin <= time < end:
            for row, line in enumerate(lines):
                text(
                    540, 1206 + 73 * (row - (len(lines) - 1) / 2), line, 55, white, 974
                )
    box(0, 1338, 1080 * time / 69.52, 12, mint)
    return image


def music():
    rate = 44100
    track = np.zeros(round(69.52 * rate))

    def note(at, pitch, volume, length):
        start = round(rate * at)
        samples = track[start : start + round(rate * length)]
        seconds = np.arange(len(samples)) / rate
        phase = 2 * pi * 440 * 2 ** ((pitch - 69) / 12) * seconds
        samples += (
            volume
            * np.minimum(1, seconds * 120)
            * np.exp(-5 * seconds / length)
            * (np.sin(phase) + 0.18 * np.sin(2 * phase))
        )

    for beat in range(136):
        at = beat * 0.5
        chord = [
            (50, 57, 61, 66),
            (45, 52, 57, 64),
            (47, 54, 62, 66),
            (43, 50, 59, 62),
        ][beat // 4 % 4]
        note(at, chord[0] - 12, 0.065, 0.6)
        for pitch in chord:
            note(at + 0.25, pitch, 0.013, 0.64)
        if beat % 2 == 0:
            note(at, chord[2 + beat // 2 % 2] + 12, 0.024, 0.82)
    for index, pitch in enumerate([62, 66, 69, 74]):
        note(68 + index * 0.125, pitch, 0.034, 1.1)
    with wave.open("music.wav", "wb") as output:
        output.setparams((1, 2, rate, 0, "NONE", "NONE"))
        output.writeframes((track * 32767).astype("<i2").tobytes())


if __name__ == "__main__":
    mark = Image.open("mark.png").convert("RGB")
    subs = captions(sys.argv[2])
    sheet = Image.new("RGB", (1296, 1620))
    for index, scene in enumerate(scenes):
        sheet.paste(
            frame(scene[0] + 0.65).resize((216, 270)),
            (index % 6 * 216, index // 6 * 270),
        )
    sheet.save("scenes.jpg", quality=94)
    music()
    command = [
        "ffmpeg",
        "-loglevel",
        "error",
        "-y",
        "-f",
        "rawvideo",
        "-pix_fmt",
        "rgb24",
        "-s",
        "1080x1350",
        "-r",
        "25",
        "-i",
        "-",
        "-i",
        sys.argv[1],
        "-i",
        "music.wav",
        "-filter_complex",
        "[1:a][2:a]amix=inputs=2:normalize=0,alimiter=limit=0.91:level=false:latency=true",
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-crf",
        "16",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "160k",
        "-movflags",
        "+faststart",
        "DevKaj.mp4",
    ]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
        for number in range(1738):
            encoder.stdin.write(frame(number / 25).tobytes())
    sys.exit(encoder.returncode)
