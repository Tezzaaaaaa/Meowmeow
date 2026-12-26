from PIL import Image
import numpy as np

img = Image.open('cat1.gif')
frames = []

for frame in range(img.n_frames):
    img.seek(frame)
    f = img.convert('RGBA')
    arr = np.array(f)
    
    # Background is ~ [252,252,252]
    # Let's make anything very bright transparent
    mask = (arr[:,:,0] > 240) & (arr[:,:,1] > 240) & (arr[:,:,2] > 240)
    arr[mask, 3] = 0
    
    frames.append(Image.fromarray(arr))

frames[0].save('cat1_nobg.gif', save_all=True, append_images=frames[1:], duration=img.info.get('duration', 100), loop=0, transparency=0, disposal=2)
