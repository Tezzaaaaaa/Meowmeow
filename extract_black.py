from PIL import Image
import numpy as np
from scipy.ndimage import label, find_objects, binary_closing, binary_opening

img = Image.open('assets/0BC4354C-5C27-4954-B76E-847FD8ECDD02.png').convert('RGB')
img_np = np.array(img)

# Grayscale manually
gray = np.dot(img_np[...,:3], [0.2989, 0.5870, 0.1140])

# Threshold for dark pixels
dark_mask = gray < 60

# Morphology (approximate)
struct = np.ones((5,5), dtype=bool)
dark_mask = binary_closing(dark_mask, structure=struct)
dark_mask = binary_opening(dark_mask, structure=struct)

labels, num_features = label(dark_mask)
slices = find_objects(labels)

boxes = []
for s in slices:
    y_slice, x_slice = s
    x, y, w, h = x_slice.start, y_slice.start, x_slice.stop - x_slice.start, y_slice.stop - y_slice.start
    if 50 < w < 300 and 50 < h < 300: # filter out text (small) and huge boxes
        boxes.append((x, y, w, h))

merged = []
for b in boxes:
    x, y, w, h = b
    found = False
    for i, (mx, my, mw, mh) in enumerate(merged):
        if abs((x+w/2) - (mx+mw/2)) < max(w, mw)*0.6 and abs((y+h/2) - (my+mh/2)) < max(h, mh)*0.6:
            nx = min(x, mx)
            ny = min(y, my)
            nw = max(x+w, mx+mw) - nx
            nh = max(y+h, my+mh) - ny
            merged[i] = (nx, ny, nw, nh)
            found = True
            break
    if not found:
        merged.append(b)

merged = sorted(merged, key=lambda b: (b[1]//150, b[0]))

print(f"Found {len(merged)} cats!")

from rembg import remove

for i, (x, y, w, h) in enumerate(merged):
    px, py = max(0, x-20), max(0, y-20)
    pw, ph = w+40, h+40
    
    sprite_rgb = img_np[py:py+ph, px:px+pw]
    sprite = Image.fromarray(sprite_rgb)
    
    # Remove background using rembg
    with open('tmp.png', 'wb') as f:
        sprite.save(f, format='PNG')
    
    with open('tmp.png', 'rb') as f:
        out = remove(f.read())
        
    with open(f'assets/cat_{i}.png', 'wb') as f:
        f.write(out)
        
    print(f"Saved cat {i}: {pw}x{ph}")
