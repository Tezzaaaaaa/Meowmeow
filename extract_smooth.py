from PIL import Image, ImageFilter
import numpy as np
from scipy.ndimage import label, find_objects, binary_opening

img = Image.open('assets/0BC4354C-5C27-4954-B76E-847FD8ECDD02.png').convert('RGB')
img_np = np.array(img)
gray = np.dot(img_np[...,:3], [0.2989, 0.5870, 0.1140])
dark_mask = gray < 80 # a bit higher to catch the edges

# Smooth the mask
mask_img = Image.fromarray(dark_mask.astype(np.uint8)*255)
mask_img = mask_img.filter(ImageFilter.GaussianBlur(1.5))
smooth_mask = np.array(mask_img)

labels, num_features = label(smooth_mask > 50)
slices = find_objects(labels)

boxes = []
for s in slices:
    y_slice, x_slice = s
    x, y, w, h = x_slice.start, y_slice.start, x_slice.stop - x_slice.start, y_slice.stop - y_slice.start
    if 40 < w < 300 and 40 < h < 300: 
        boxes.append((x, y, w, h))

merged = []
for b in boxes:
    x, y, w, h = b
    found = False
    for i, (mx, my, mw, mh) in enumerate(merged):
        if abs((x+w/2) - (mx+mw/2)) < max(w, mw)*0.5 and abs((y+h/2) - (my+mh/2)) < max(h, mh)*0.5:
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

for i, (x, y, w, h) in enumerate(merged):
    px, py = max(0, x-15), max(0, y-15)
    pw, ph = w+30, h+30
    
    patch_rgb = img_np[py:py+ph, px:px+pw].copy()
    patch_mask = smooth_mask[py:py+ph, px:px+pw]
    
    rgba = np.zeros((ph, pw, 4), dtype=np.uint8)
    rgba[..., :3] = patch_rgb
    rgba[..., 3] = patch_mask
    
    sprite = Image.fromarray(rgba)
    sprite.save(f'assets/cat_{i}.png')
