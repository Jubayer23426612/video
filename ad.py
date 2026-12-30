"""DevKaj feed ad: scenes select footage, frame adds type, music scores the cuts."""

import re
import subprocess
import sys
import wave
from functools import lru_cache
from math import pi
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ink, sun, white = "#090d23", "#ffdf46", "#ffffff"
scenes = [
    (0, "লাখ টাকার কেনাবেচা", "লাভ কত?", "fruits", 11, 0.47),
    (0.84, "লাখ টাকার কেনাবেচা", "লাভ কত?", "taka", 0.6, 0.42),
    (1.64, "লাখ টাকার কেনাবেচা", "লাভ কত?", "fruits", 114, 0.61),
    (2.92, "গুদামে", "কত টাকার মাল?", 4292579, 1, 0.28),
    (4.6, "গুদামে", "কত টাকার মাল?", 5100049, 6, 0.53),
    (6.25, "বাজারে", "কত টাকা পাওনা?", "notes", 0.4, 0.51),
    (8.55, "আজকের", "প্রকৃত লাভ কত?", 590022, 0, 0.51),
    (10.45, "এখনই কি", "বলতে পারবেন?", "taka", 4, 0.45),
    (11.75, "ঢাকার", "বড় মোকাম", "jurain", 0.2, 0.47),
    (13.84, "জেলা থেকে", "উপজেলার বাজার", "fruits", 174, 0.4),
    (15.45, "গ্রামাঞ্চলের", "আড়ত", "fruits", 94, 0.55),
    (17.35, "শহরের", "পাইকারি বাজার", "jurain", 4, 0.78),
    (19.35, "প্রতিদিন", "পণ্য সরবরাহ", "fruits", 42, 0.51),
    (20.95, "প্রতিদিন", "পণ্য সরবরাহ", 42137, 1, 0.5),
    (22.4, "কৃষিপণ্যের", "আড়তদার", "fruits", 134, 0.45),
    (24.22, "খাদ্যপণ্যের", "ডিস্ট্রিবিউটর", 991, 4, 0.5),
    (26.04, "নির্মাণসামগ্রীর", "ডিলার", 1436, 1, 0.28),
    (27.85, "যেকোনো পণ্যের", "পাইকারি ব্যবসায়ী", "fruits", 26, 0.4),
    (30.55, "ব্যবসা পরিচালনা", "হোক আরও সহজ", 6169087, 0, 0.5),
    (33.42, "আপনার পাশে", "DevKaj", 3184465, 0, 0.5),
    (35.1, "পণ্য কেনা", "ক্রয়ের হিসাব", 993, 1.4, 0.5),
    (36.24, "গুদামে জমা", "স্টক আপডেট", 5100049, 3, 0.52),
    (37.4, "দোকানভিত্তিক", "অর্ডার", 6169087, 4, 0.5),
    (38.68, "পণ্য পৌঁছানো", "ডেলিভারি", 31998, 2, 0.65),
    (39.61, "পাওনার হিসাব", "বাকি আদায়", "notes", 3, 0.53),
    (40.8, "প্রতিদিনের", "লাভ–ক্ষতি", 669615, 0, 0.5),
    (42.35, "সব হিসাব", "এক সিস্টেমে", 3184292, 0, 0.5),
    (45, "সেলসম্যানের হাতে", "মোবাইল অ্যাপ", 4805, 1, 0.55),
    (46.55, "মোবাইল থেকেই", "অর্ডার নিন", 29996, 1, 0.5),
    (48.2, "যেখানেই থাকুন", "ব্যবসার খবর নিন", 4805, 7, 0.6),
    (50.5, "এক নজরে", "সর্বশেষ হিসাব", 6476589, 0, 0.42),
    (52.85, "আপনার ব্যবসা", "আপনার নিয়মে", "fruits", 155, 0.58),
    (55.16, "প্রয়োজনমতো", "কাস্টম সফটওয়্যার", 41644, 1, 0.42),
    (56.85, "হাতের মুঠোয়", "মোবাইল অ্যাপ", 5082579, 0, 0.5),
    (58.03, "অনলাইনে", "নিজস্ব ওয়েবসাইট", 1730, 5, 0.54),
    (59.64, "বড় হচ্ছে", "আপনার ব্যবসা", 42137, 7, 0.5),
    (61.55, "এবার আধুনিক করুন", "হিসাব ও পরিচালনা", 3183150, 0, 0.5),
    (64.45, "আজই যোগাযোগ করুন", "DevKaj", "fruits", 191, 0.5),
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


def footage(asset, offset, center, count):
    video = Path(
        f"clips/{asset}.webm" if isinstance(asset, str) else f"clips/{asset}.mp4"
    )
    if not video.exists():
        with Image.open(video.with_suffix(".jpeg")) as photo:
            photo = photo.convert("RGB")
            for number in range(count):
                width = min(photo.width, photo.height * 0.8) / (
                    1 + 0.09 * number / count
                )
                left = (photo.width - width) * center
                top = (photo.height - width * 1.25) * 0.48
                yield photo.resize(
                    (1080, 1350),
                    Image.Resampling.BILINEAR,
                    box=(left, top, left + width, top + width * 1.25),
                )
        return
    filters = f"fps=25,scale=1080:1350:force_original_aspect_ratio=increase,crop=1080:1350:(iw-ow)*{center}:(ih-oh)/2,eq=contrast=1.04:saturation=1.08"
    command = [
        "ffmpeg",
        "-v",
        "error",
        "-ss",
        str(offset),
        "-i",
        str(video),
        "-vf",
        filters,
        "-frames:v",
        str(count),
        "-pix_fmt",
        "rgb24",
        "-f",
        "rawvideo",
        "-",
    ]
    with subprocess.Popen(command, stdout=subprocess.PIPE) as decoder:
        for number in range(count):
            data = decoder.stdout.read(1080 * 1350 * 3)
            if len(data) != 1080 * 1350 * 3:
                raise ValueError(f"Short clip: {asset} at frame {number}")
            yield Image.frombytes("RGB", (1080, 1350), data)
    if decoder.returncode:
        raise RuntimeError(f"Cannot decode {video}")


def frame(image, time, elapsed, title, focus, closing, asset):
    global draw
    image.paste(ink, (0, 0, 1080, 1350), closing_mask if closing else shade)
    draw = ImageDraw.Draw(image)
    shift = round(72 * max(0, 1 - elapsed * 4) ** 3)
    accent = "#58ffce"
    if closing:
        image.paste(mark, (450, 168))
        text(540, 460, "DevKaj", 155, white)
        text(540, 628 + shift, title, 80, white)
        box(105, 720 + shift, 870, 152, sun, 24)
        text(540, 797 + shift, "01836804419", 115, ink, 815)
        text(540, 974, "devkaj.com", 85, white)
    else:
        image.paste(badge, (62, 62))
        text(248, 103, "DevKaj", 60, white)
        text(876, 103, "devkaj.com", 46, white)
        if time < 2.92:
            text(540, 755, title, 91, white, 961)
            pulse = max(0, 1 - abs(time - 0.84) * 5)
            width = round(745 + 62 * pulse)
            box(540 - width // 2, 842, width, 211, sun, 19)
            text(540, 946, focus, round(166 + 15 * pulse), ink, 715)
        elif 35.1 <= time < 42.35:
            step = [
                "ক্রয়ের হিসাব",
                "স্টক আপডেট",
                "অর্ডার",
                "ডেলিভারি",
                "বাকি আদায়",
                "লাভ–ক্ষতি",
            ].index(focus)
            for position in range(6):
                box(
                    110 + position * 145,
                    764,
                    132,
                    9,
                    accent if position <= step else "#727887",
                    4,
                )
            text(540, 854, title, 65, white)
            text(540 + shift, 987, focus, 128, sun, 960)
        else:
            box(65, 818, 10, round(227 - 2 * shift), accent, 5)
            for label, top, size, color, delta in [
                (title, 858, 72, white, shift // 2),
                (focus, 985, 116, sun, shift),
            ]:
                size = min(size, int(size * 890 / font(size).getlength(label)))
                text(
                    105 + font(size).getlength(label) / 2 + delta,
                    top,
                    label,
                    size,
                    color,
                    900,
                )
        box(65, 1090, 950, 3, "#55596b")
        box(65, 1090, 950 * time / 69.52, 4, accent)
    if isinstance(asset, str):
        credit = {
            "fruits": "Azimronnie · CC BY-SA 4.0",
            "jurain": "Yahya · CC BY 4.0",
            "taka": "Delwar Hossain · CC BY-SA 4.0",
            "notes": "Delwar Hossain · CC BY-SA 4.0",
        }[asset]
        text(540, 1310, "Footage: " + credit + " · cropped", 28, "#d5d9ea")
    for begin, end, lines in subs:
        if begin <= time < end:
            for row, line in enumerate(lines):
                text(
                    540, 1198 + 69 * (row - (len(lines) - 1) / 2), line, 54, white, 962
                )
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
    for at in [
        0,
        0.84,
        1.64,
        2.92,
        6.25,
        8.55,
        11.75,
        22.4,
        33.42,
        42.35,
        55.16,
        64.45,
    ]:
        note(at, 38, 0.115, 0.46)
        note(at, 81, 0.032, 0.13)
    for index, pitch in enumerate([62, 66, 69, 74]):
        note(68 + index * 0.125, pitch, 0.034, 1.1)
    with wave.open("music.wav", "wb") as output:
        output.setparams((1, 2, rate, 0, "NONE", "NONE"))
        output.writeframes((track * 32767).astype("<i2").tobytes())


if __name__ == "__main__":
    mark = Image.open("mark.png").convert("RGB")
    subs = captions(sys.argv[2])
    badge = mark.resize((86, 86))
    alpha = np.interp(
        np.arange(1350),
        [0, 120, 310, 540, 850, 1100, 1349],
        [194, 130, 0, 0, 198, 238, 255],
    )
    shade = Image.fromarray(alpha.astype("uint8")[:, None]).resize((1080, 1350))
    closing_mask = Image.new("L", (1080, 1350), 188)
    sheet = Image.new("RGB", (1296, 270 * ((len(scenes) + 5) // 6)))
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
        "18",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "160k",
        "-movflags",
        "+faststart",
        "-metadata",
        "comment=" + Path(__file__).with_name("credits.txt").read_text(),
        "DevKaj-BD.mp4",
    ]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
        for index, (start, title, focus, asset, offset, center) in enumerate(scenes):
            closing = index == len(scenes) - 1
            first = round(start * 25)
            count = (1738 if closing else round(scenes[index + 1][0] * 25)) - first
            for number, image in enumerate(footage(asset, offset, center, count)):
                result = frame(
                    image,
                    (first + number) / 25,
                    number / 25,
                    title,
                    focus,
                    closing,
                    asset,
                )
                encoder.stdin.write(result.tobytes())
                if number == count // 2:
                    sheet.paste(
                        result.resize((216, 270)), (index % 6 * 216, index // 6 * 270)
                    )
    sheet.save("bangladesh.jpg", quality=94)
    sys.exit(encoder.returncode)
