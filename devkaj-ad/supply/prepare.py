"""Prepare the supply preview's local assets, including frame-accurate video inserts."""
import json
import subprocess
from pathlib import Path

output = Path('build/supply')
countries = json.loads((output / 'countries.json').read_text())['features']
country = next(item for item in countries if item['properties']['ADM0_A3'] == 'BGD')
outline = [polygon[0] for polygon in country['geometry']['coordinates']]
photos = [row.split()[0] for row in Path('supply/photos.txt').read_text().splitlines()]
footage = output / 'footage'
inserts = []
for row in Path('supply/footage.txt').read_text().splitlines():
    start, end, clip, offset = row.split()
    first, stop = round(float(start) * 30), round(float(end) * 30)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', offset, '-i', footage / f'{clip}.mp4',
                    '-vf', 'fps=30', '-frames:v', str(stop - first), '-start_number', str(first),
                    '-q:v', '2', footage / '%04d.jpg'], check=True)
    inserts.append([first, stop])
(output / 'assets.js').write_text(f'const outline = {json.dumps(outline)}, photos = {json.dumps(photos)}, '
                                  f'inserts = {json.dumps(inserts)};\n')
