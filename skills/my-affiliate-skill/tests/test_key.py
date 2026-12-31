import unittest
import tempfile
import runpy
from pathlib import Path
from PIL import Image,ImageDraw

key=runpy.run_path("scripts/chroma-key-green-shadow.py")["key_image"]


class TestKey(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.file=Path(tmp.name)/"subject.png"

    def shot(self,bg,subject):
        im=Image.new("RGB",(140,140),bg)
        d=ImageDraw.Draw(im)
        d.rectangle((25,100,115,116),tuple(int(c*.65) for c in bg))
        d.rectangle((32,25,108,99),subject)
        im.save(self.file)

    def test_auto_both_colors_and_shadows(self):
        for bg,fg in [((0,255,0),(255,0,255)),((255,0,255),(0,255,0))]:
            self.shot(bg,fg)
            im=key(self.file)
            self.assertEqual(im.getpixel((70,55)),fg+(255,))
            self.assertEqual(im.getpixel((0,0))[3],0)
            self.assertTrue(20<im.getpixel((50,108))[3]<190)

    def test_wrong_screen(self):
        self.shot((255,0,255),(0,255,0))
        with self.assertRaises(ValueError):
            key(self.file,"green")

    def test_empty(self):
        Image.new("RGB",(80,80),(0,255,0)).save(self.file)
        with self.assertRaises(ValueError):
            key(self.file)

    def towel(self,color,shadow=True):
        # Soft gray shadow on white, like a studio photo.
        import numpy as np
        a=np.full((300,300,3),255.0)
        if shadow:
            y=np.arange(200,240)
            a[200:240,60:240]=(150+(y-200)*2.6)[:,None,None]
        a[60:200,60:240]=color
        im=Image.fromarray(a.astype("uint8"))
        im.save(self.file)
        return im

    def test_white_is_never_automatic(self):
        self.towel((90,40,20))
        for mode in ("auto","green"):
            with self.assertRaisesRegex(ValueError,"White background"):
                key(self.file,mode)

    def test_white_shadow_becomes_transparent(self):
        for color in [(90,40,20),(20,20,22),(230,190,140)]:
            self.towel(color)
            im=key(self.file,"white")
            self.assertEqual(im.getpixel((150,120)),color+(255,))
            self.assertEqual(im.getpixel((5,5))[3],0)
            r,g,b,a=im.getpixel((150,210))
            self.assertTrue(max(r,g,b)<12 and 60<a<160,(r,g,b,a))

    def test_white_repairs_a_cutout_with_a_pale_patch(self):
        im=self.towel((90,40,20)).convert("RGBA")
        im.putalpha(im.convert("L").point(lambda v:0 if v>235 else 255))
        self.assertGreater(min(im.getpixel((150,230))[:3]),200)
        im.save(self.file)
        out=key(self.file,"white")
        self.assertLess(out.getpixel((150,230))[3],30)
        self.assertEqual(out.getpixel((150,120)),(90,40,20,255))

    def test_white_refuses_gray_products(self):
        self.towel((190,190,190))
        with self.assertRaisesRegex(ValueError,"green"):
            key(self.file,"white")

    def test_enclosed_white_is_reported_then_opened(self):
        im=self.towel((90,40,20))
        ImageDraw.Draw(im).rectangle((120,90,170,140),(255,255,255))
        im.save(self.file)
        kept=key(self.file,"white")
        self.assertEqual((kept.info["white"],kept.getpixel((145,115))[3]),(1,255))
        self.assertEqual(key(self.file,"white",holes=True).getpixel((145,115))[3],0)

    def test_matte(self):
        self.shot((0,255,0),(0,230,0))
        mask=self.file.with_name("matte.png")
        m=Image.new("L",(140,140))
        ImageDraw.Draw(m).rectangle((32,25,108,99),255)
        m.save(mask)
        self.assertEqual(key(self.file,mask=mask).getpixel((60,50)),(0,230,0,255))
