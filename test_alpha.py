from PIL import Image
import numpy as np
img = Image.open('assets/0BC4354C-5C27-4954-B76E-847FD8ECDD02.png')
print('0BC:', img.mode, img.size)

img = Image.open('assets/D4D7F950-37C2-438A-A783-C54D7B015E9E.png')
print('D4D:', img.mode, img.size)
