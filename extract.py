from PIL import Image
import numpy as np
from scipy.ndimage import label, find_objects

img = Image.open('assets/0BC4354C-5C27-4954-B76E-847FD8ECDD02.png')
img_np = np.array(img)

alpha = img_np[:,:,3]
# threshold
alpha[alpha < 50] = 0
alpha[alpha >= 50] = 255

labels, num_features = label(alpha > 0)
slices = find_objects(labels)

boxes = []
for s in slices:
    y_slice, x_slice = s
    x, y, w, h = x_slice.start, y_slice.start, x_slice.stop - x_slice.start, y_slice.stop - y_slice.start
    if w > 80 and h > 80:
        boxes.append((x, y, w, h))

# Merge overlapping or close boxes
merged = []
boxes = sorted(boxes, key=lambda b: (b[1], b[0]))
for b in boxes:
    x, y, w, h = b
    found = False
    for i, (mx, my, mw, mh) in enumerate(merged):
        # if overlap or very close
        if abs((x+w/2) - (mx+mw/2)) < 80 and abs((y+h/2) - (my+mh/2)) < 80:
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

for i, (x, y, w, h) in enumerate(merged):
    # crop with some padding
    px, py = max(0, x-10), max(0, y-10)
    pw, ph = w+20, h+20
    sprite = img.crop((px, py, px+pw, py+ph))
    sprite.save(f'assets/sprite_{i}.png')
    print(f"Saved sprite {i}: {pw}x{ph}")
