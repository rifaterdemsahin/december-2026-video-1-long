#!/usr/bin/env python3
"""YouTube thumbnail: drop the presenter's cut-out face onto a thumbnail that has a placeholder silhouette.
MASTER_SPEC §6 (publish package). Background removal: rembg (isnet-general-use, downloaded from GitHub).
Profile-photo extras are removed: a green #OPENTOWORK-style band (green pixels), letters outside the
person on the left, and the background (incl. any logo) by the matting itself.
  pip install "rembg[cpu]" pillow numpy
  python3 tools/render/compose-thumbnail.py public/video/assets/thumbnail/base-silhouette.jpg \
      public/video/assets/thumbnail/headshot.jpg public/video/assets/cards/youtube-thumbnail.png
"""
import sys
BASE, FACE, OUT = sys.argv[1:4]
from rembg import remove, new_session
from PIL import Image, ImageFilter
import numpy as np
cut=remove(Image.open(FACE).convert('RGB'),session=new_session('isnet-general-use')).convert('RGBA'); a=np.array(cut).astype(float)
r,g,b,al=a[...,0],a[...,1],a[...,2],a[...,3]
green=(g>r*1.25)&(g>b*1.15)&(g>60)          # the #OPENTOWORK band
al[green]=0
H,W=al.shape
X=np.arange(W)[None,:]*np.ones((H,1))
al[(X<235)&(np.arange(H)[:,None]*np.ones((1,W))>360)]=0   # #OPEN letters
H,W=al.shape
yy=np.arange(H)[:,None]*np.ones((1,W))
fade=np.clip((640-yy)/140,0,1)              # dissolve the lower body that the band covered
al*=fade
a[...,3]=al
cut=Image.fromarray(a.astype('uint8'))
cut=cut.filter(ImageFilter.SMOOTH)
base=Image.open(BASE).convert('RGBA'); BW,BH=base.size
# cover the placeholder silhouette with the surrounding dark panel colour
bg=Image.open(BASE).convert('RGB').crop((40,60,140,160)).resize((1,1)).getpixel((0,0))
from PIL import ImageDraw
grad=np.zeros((BH,BW,4),dtype='uint8'); t=np.linspace(0,1,BH)[:,None]
for i,(c0,c1) in enumerate(zip((36,50,62),(23,33,42))): grad[...,i]=(c0+(c1-c0)*t).astype('uint8')
mask=Image.new('L',base.size,0); d=ImageDraw.Draw(mask)
d.polygon([(0,170),(1000,170),(1000,1060),(1250,1180),(1250,BH),(0,BH)],fill=255)
grad[...,3]=np.array(mask.filter(ImageFilter.GaussianBlur(30)))
patch=Image.fromarray(grad)
base=Image.alpha_composite(base,patch)
scale=1.8; cw,ch=int(W*scale),int(H*scale)
cut=cut.resize((cw,ch),Image.LANCZOS)
# rim light glow in brand cyan
glow=Image.new('RGBA',cut.size,(56,189,248,0)); ga=cut.split()[3].filter(ImageFilter.GaussianBlur(18)).point(lambda v:int(v*0.55))
glow.putalpha(ga)
x,y=-90,BH-ch+40
base.alpha_composite(glow,(x,y)); base.alpha_composite(cut,(x,y))
base.convert('RGB').resize((1280,720),Image.LANCZOS).save(OUT)
base.convert('RGB').save(OUT.rsplit('.',1)[0]+'-full.jpg',quality=93)
print(BW,BH,cw,ch,bg)
