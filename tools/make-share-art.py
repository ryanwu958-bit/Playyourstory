# Builds the icons and share images from the site's own artwork.
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D=sys.argv[1]
poly=[(0,14),(14,14),(14,0),(42,0),(42,14),(57,14),(57,0),(86,0),(86,14),(100,14),(100,56),(86,56),(86,70),(72,70),(72,84),(58,84),(58,100),(42,100),(42,84),(28,84),(28,70),(14,70),(14,56),(0,56)]
def heart(size,pad=0.0,bg=None):
    S=size*8
    im=Image.new('RGBA',(S,S),bg or (0,0,0,0))
    w=S*(1-2*pad); h=w*28/32
    ox=(S-w)/2; oy=(S-h)/2
    pts=[(ox+x/100*w,oy+y/100*h) for x,y in poly]
    mask=Image.new('L',(S,S),0); ImageDraw.Draw(mask).polygon(pts,fill=255)
    body=Image.new('RGBA',(S,S),(0xec,0x48,0x63,255))
    d=ImageDraw.Draw(body)
    d.rectangle([0,oy+h*0.75,S,S],fill=(0xbf,0x25,0x42,255))       # inset shadow, 7 of 28 px
    u=w/32
    d.rectangle([ox+6*u,oy+6*u,ox+11*u,oy+11*u],fill=(0xff,0xd7,0xbe,255))
    im.paste(body,(0,0),mask)
    return im.resize((size,size),Image.LANCZOS)
cream=(0xff,0xf8,0xf1,255)
heart(512,0.02).save(D+'/icon-512.png')
heart(192,0.02).save(D+'/icon-192.png')
heart(180,0.17,cream).convert('RGB').save(D+'/apple-touch-icon.png')
ico=heart(256,0.02)
ico.save(D+'/favicon.ico',sizes=[(16,16),(32,32),(48,48)])
def font(name,size): return ImageFont.truetype(D+'/fonts/'+name,size)
def cover(path,W,H,focus=(0.5,0.5)):
    im=Image.open(path).convert('RGB')
    s=max(W/im.width,H/im.height)
    im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    x=round((im.width-W)*focus[0]); y=round((im.height-H)*focus[1])
    return im.crop((x,y,x+W,y+H))
def card(out,art,focus,kicker,lines,accent_line,sub):
    W,H=1200,630
    im=cover(art,W,H,focus).convert('RGBA')
    # A soft dark veil on the left keeps the words readable over any painting.
    veil=Image.new('RGBA',(W,H),(0,0,0,0)); vd=ImageDraw.Draw(veil)
    for x in range(W):
        a=int(215*max(0,1-x/(W*0.78))**1.25)
        vd.line([(x,0),(x,H)],fill=(46,16,48,a))
    im=Image.alpha_composite(im,veil)
    d=ImageDraw.Draw(im)
    x=76; y=84
    hm=heart(54,0.02); im.paste(hm,(x,y+2),hm)
    d.text((x+70,y-4),'PlayYourStory',font=font('Fraunces_700Bold.ttf',44),fill=(255,248,241,255))
    y+=96
    d.text((x,y),kicker.upper(),font=font('DMSans_700Bold.ttf',22),fill=(255,205,170,255),spacing=4)
    y+=46
    big=font('Fraunces_700Bold.ttf',84); ital=font('Fraunces_700Bold_Italic.ttf',84)
    for i,line in enumerate(lines):
        f=ital if i==accent_line else big
        col=(255,170,180,255) if i==accent_line else (255,250,243,255)
        d.text((x,y),line,font=f,fill=col)
        y+=94
    y+=22
    d.text((x,y),sub,font=font('DMSans_400Regular.ttf',31),fill=(255,236,226,255))
    im.convert('RGB').save(out,quality=88,optimize=False,progressive=True)
card(D+'/share.jpg',D+'/pixel/bay.webp',(0.9,0.45),'A pixel game made from your memories',['Give them a game','about you two.'],1,'Three memories. Three mini-games. One letter at the end.')
card(D+'/share-gift.jpg',D+'/pixel/crosswind.webp',(0.6,0.5),'A gift is waiting',['Someone made','you a game.'],1,'Play three memories to open your letter.')
