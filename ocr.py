from PIL import Image
import pytesseract
import os

for f in ['0BC4354C-5C27-4954-B76E-847FD8ECDD02.png', 'D4D7F950-37C2-438A-A783-C54D7B015E9E.png', 'DFE07B68-9128-460E-8026-A673231AC009.png', 'E07A09BA-03F0-4AF0-9DF2-734C27222AC1.png']:
    try:
        img = Image.open('assets/' + f)
        text = pytesseract.image_to_string(img)
        print(f"--- {f} ---")
        print(text[:200].replace('\n', ' '))
    except Exception as e:
        print(e)
