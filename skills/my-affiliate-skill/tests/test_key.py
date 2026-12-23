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

    def test_matte(self):
        self.shot((0,255,0),(0,230,0))
        mask=self.file.with_name("matte.png")
        m=Image.new("L",(140,140))
        ImageDraw.Draw(m).rectangle((32,25,108,99),255)
        m.save(mask)
        self.assertEqual(key(self.file,mask=mask).getpixel((60,50)),(0,230,0,255))
