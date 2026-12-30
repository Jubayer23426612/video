"""Cache the Bangladesh outline and photo list for the file-based canvas preview."""
import json
from pathlib import Path

output = Path('build/supply')
countries = json.loads((output / 'countries.json').read_text())['features']
country = next(item for item in countries if item['properties']['ADM0_A3'] == 'BGD')
outline = [polygon[0] for polygon in country['geometry']['coordinates']]
photos = [row.split()[0] for row in Path('supply/photos.txt').read_text().splitlines()]
(output / 'assets.js').write_text(f'const outline = {json.dumps(outline)}, photos = {json.dumps(photos)};\n')
