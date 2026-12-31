"""Vector artwork for the DevKaj portrait spot. The renderer selects a canvas
with begin(), then draws the scene, headlines and captions in 720×1280 units.
"""

from contextlib import contextmanager
from functools import cache
from math import sin, cos, pi

import numpy as np
import skia
from PIL import Image, ImageDraw, ImageFont


INK = '112D43'
NAVY = '103449'
BLUE = '3659E9'
ICE = 'D8E7FF'
SEA = '007D76'
MINT = '63F0C3'
AQUA = '23C8AE'
PALE = 'E2F8F1'
WHITE = 'FFFFFF'
CREAM = 'FFFAEF'
GOLD = 'FFC348'
PEACH = 'FF845F'
RED = 'D74135'
SKIN = 'F4AB76'
HAIR = '182D40'
GRAY = '91A9BC'
LILAC = 'BBA8FE'
LIGHT = 'F0F6FF'
linear = skia.SamplingOptions(skia.FilterMode.kLinear)
canvas = None
font_file = None


def begin(target, font):
    global canvas, font_file
    canvas, font_file = target, font


def ramp(value, start=0, duration=1):
    return min(1, max(0, (value-start)/duration))


def ease(value, start=0, duration=.45):
    return 1-(1-ramp(value, start, duration))**3


def pop(value, start=0, duration=.45):
    phase = ramp(value, start, duration)-1
    return max(.001, 1+2.45*phase**3+1.45*phase**2)


@contextmanager
def pose(left, top, scale=1, angle=0):
    canvas.save()
    canvas.translate(left, top)
    canvas.rotate(angle)
    canvas.scale(scale, scale)
    try:
        yield
    finally:
        canvas.restore()


@cache
def paint(color, width=0):
    brush = skia.Paint(Color=int('ff'+color, 16), AntiAlias=True)
    if width:
        brush.setStyle(skia.Paint.kStroke_Style)
        brush.setStrokeWidth(width)
        brush.setStrokeCap(skia.Paint.kRound_Cap)
        brush.setStrokeJoin(skia.Paint.kRound_Join)
    return brush


def draw(method, shape, fill, edge=None, width=4):
    if fill:
        method(*shape, paint(fill))
    if edge:
        method(*shape, paint(edge, width))


def box(left, top, width, height, radius, fill, edge=None, stroke=4):
    draw(canvas.drawRoundRect, (skia.Rect.MakeXYWH(left, top, width, height), radius, radius), fill, edge, stroke)


def oval(center, level, radius, vertical, fill, edge=None, stroke=4):
    draw(canvas.drawOval, (skia.Rect.MakeLTRB(center-radius, level-vertical, center+radius, level+vertical),), fill, edge, stroke)


def dot(center, level, radius, fill, edge=None, stroke=4):
    draw(canvas.drawCircle, (center, level, radius), fill, edge, stroke)


def path(points, fill=None, edge=INK, width=4):
    contour = skia.Path().moveTo(*points[0])
    for coords in points[1:]:
        if len(coords) == 2:
            contour.lineTo(*coords)
        elif len(coords) == 4:
            contour.quadTo(*coords)
        else:
            contour.cubicTo(*coords)
    if fill:
        contour.close()
    draw(canvas.drawPath, (contour,), fill, edge, width)


def line(start, end, color=INK, width=5):
    canvas.drawLine(*start, *end, paint(color, width))


@cache
def letterform(font, content, weight, color, size):
    face = ImageFont.truetype(font, size*2)
    face.set_variation_by_axes([weight, 100])
    left, top, right, bottom = face.getbbox(content)
    bitmap = Image.new('RGBA', (right-left+8, bottom-top+8))
    ImageDraw.Draw(bitmap).text((4-left, 4-top), content, font=face, fill='#'+color)
    return skia.Image.fromarray(np.asarray(bitmap), skia.ColorType.kRGBA_8888_ColorType)


def text(content, center, level, size, color=INK, weight=750, limit=610):
    glyphs = letterform(font_file, content, weight, color, size)
    ratio = min(.5, limit/glyphs.width())
    width, height = glyphs.width()*ratio, glyphs.height()*ratio
    area = skia.Rect.MakeXYWH(center-width/2, level-height/2, width, height)
    canvas.drawImageRect(glyphs, area, linear)


def cross(center, level, radius, color):
    box(center-radius, level-radius*.32, radius*2, radius*.64, radius*.11, color)
    box(center-radius*.32, level-radius, radius*.64, radius*2, radius*.11, color)


def shine(center, level, size, color):
    with pose(center, level, size/20):
        path([(0,-22),(3,-3,18,0),(3,3,0,22),(-3,3,-18,0),(-3,-3,0,-22)],color,None)


def check(center, level, radius, fill=MINT):
    dot(center, level, radius, fill, INK, 4)
    with pose(center, level, radius/32):
        path([(-14,0),(-4,10),(15,-11)],width=7)


def code_mark(center, level, scale, color):
    with pose(center,level,scale):
        path([(-12,-14),(-27,0),(-12,14)],edge=color,width=7)
        path([(12,-14),(27,0),(12,14)],edge=color,width=7)
        line((5,-21),(-5,21),color,6)


def wordmark(level, dark):
    color = WHITE if dark else INK
    code_mark(297,level,.83,MINT if dark else SEA)
    text('DevKaj',395,level,38,color,850)


def backdrop(time, dark, warm):
    base, halo, ring, accent = ('103449','164257','1D4B61','427487') if dark else (
        ('FFF4E0','FFE8C3','FADBAC','EAA55A') if warm else ('ECFAF6','D2F4EA','C2EFE2','77CDBA'))
    canvas.clear(int('ff'+base,16))
    dot(360,666,268+5*sin(time*1.6),halo)
    dot(360,666,293+6*sin(time*1.6-.5),None,ring,2)
    for index, (center,level) in enumerate([(83,145),(632,362),(42,828),(665,759),(100,947),(590,928),(644,119),(93,426)]):
        with pose(center+7*sin(time+index), level+10*cos(time*1.7+index),1,13*sin(time+index)):
            if index%2:
                shine(0,0,14+4*sin(3*time+index),GOLD if dark else accent)
            else:
                cross(0,0,10,accent)
    wordmark(110,dark)


def notebook(time):
    box(-169,-195,338,406,18,SEA,INK,6)
    box(-158,-204,316,400,14,WHITE,INK,5)
    box(-158,-202,316,68,14,AQUA,INK,5)
    for index in range(8):
        center = -126+36*index
        dot(center,-181,7,INK)
        box(center-4,-217,8,38,4,WHITE,INK,3)
    text('রোগীর সিরিয়াল',0,-93,33)
    for index, label in enumerate(['০১','০২','০৩','০৪']):
        level = -36+index*58
        line((-131,level-28),(131,level-28),ICE,3)
        dot(-100,level,19,PALE)
        text(label,-100,level,20,SEA)
        progress = ease(time,index*.17,.43)
        line((-60,level),(-60+[162,130,174,114][index]*progress,level),GRAY,10)
    with pose(135,35+16*sin(5*time),1,17+3*sin(4*time)):
        box(-14,-154,28,252,6,GOLD,INK,4)
        box(-14,-154,28,35,6,PEACH,INK,4)
        box(-14,-126,28,14,1,WHITE,INK,4)
        path([(-14,95),(14,95),(0,135)],CREAM)
        path([(-4,122),(4,122),(0,135)],INK)


def folder(time):
    path([(-208,157),(-208,-120),(-208,-145,-183,-145),(-74,-145),(-45,-112),(188,-112),(208,-112,208,-89),(208,157)],GOLD,INK,6)
    with pose(0,-31*ease(time),1,7):
        box(-140,-190,280,310,9,WHITE,INK,5)
        cross(-95,-143,22,RED)
        text('টেস্ট রিপোর্ট',28,-139,29)
        for index in range(3):
            line((-102,-92+index*27),(86-15*index,-92+index*27),GRAY,8)
    path([(-208,147),(-232,-40),(-233,-66,-204,-66),(-48,-66),(-10,-90),(199,-90),(226,-90,223,-64),(203,147),(201,167,179,167),(-186,167),(-207,167,-208,147)],GOLD,INK,6)
    box(-95,2,190,81,14,CREAM,INK,4)
    path([(-75,42),(-36,42),(-20,20),(-2,64),(18,31),(31,42),(75,42)],edge=RED,width=6)


def bill(time):
    points = [(-134,-205),(134,-205),(134,195)]
    points.extend((134-13.4*index,195-13*(index%2)) for index in range(1,21))
    path(points,WHITE,INK,5)
    text('বিল',0,-155,42)
    for index in range(9):
        line((-108+25*index,-113),(-98+25*index,-113),GRAY,3)
    for index in range(3):
        level = -69+index*42
        line((-101,level),(-41,level),ICE,12)
        text(['৮০০','৪০০','৩০০'][index],65,level,25)
    line((-104,45),(104,45),INK,3)
    text('৳ ১,৫০০',0,99,38,SEA)
    with pose(125,70+6*sin(time*3),pop(time,.08),13):
        box(-87,-112,174,231,18,BLUE,INK,5)
        box(-68,-93,136,62,9,PALE,INK,4)
        text('১৫০০',10,-59,31)
        for row in range(3):
            for column in range(3):
                box(-66+48*column,-13+row*42,36,31,6,GOLD if column==2 else WHITE,INK,3)


def papers(time):
    second, third = ease(time,1.43),ease(time,3.18)
    with pose(-132*second,6*sin(time*2),1-.16*second,-8-6*second+2*sin(2*time)):
        notebook(time)
    if second:
        with pose(410*(1-second)+52+28*third,65-101*third,.97-.13*third,7+5*third):
            folder(time-1.43)
    if third:
        with pose(-28-640*(1-third),26,1,-6+2*cos(time*2)):
            bill(time-3.18)


def face(time, happy):
    blink = abs((time+.35)%2.15-1.04)<.065
    dot(0,-51,105,HAIR)
    box(-100,-69,200,136,66,HAIR)
    for side in [-1,1]:
        dot(side*85,2,20,SKIN,INK,4)
    box(-84,-107,168,195,76,SKIN,INK,5)
    path([(-90,-1),(-95,-119,-47,-132),(46,-176,93,-105),(91,-12),(58,-31,43,-79),(-10,-44,-77,-50),(-77,-15)],HAIR,None)
    for side in [-1,1]:
        center = side*36
        line((center-11,-19-(0 if happy else side*4)),(center+10,-19+(0 if happy else side*4)),INK,5)
        oval(center,2,5,1 if blink else 9,INK)
        oval(side*55,25,12,6,'F08762')
    path([(0,4),(-5,20),(2,20)],edge='C76346',width=3)
    if happy:
        path([(-22,38),(21,38),(0,73,-22,38)],WHITE,INK,3)
    else:
        path([(-14,54),(0,34,15,54)],width=5)


def operator(time,happy):
    if not happy:
        with pose(121,-129,pop(time,.08)):
            dot(0,0,101,PEACH,INK,5)
            dot(0,0,88,CREAM,INK,4)
            for mark in range(12):
                with pose(0,0,1,30*mark):
                    line((0,-73),(0,-64),INK,4)
            with pose(0,0,1,54+time*30):
                line((0,0),(0,-42),INK,8)
            with pose(0,0,1,120+time*223):
                line((0,0),(0,-62),RED,5)
            dot(0,0,8,INK)
    box(-165,47,330,169,74,AQUA if happy else GOLD,INK,6)
    box(-37,-2,74,103,31,SKIN,INK,4)
    with pose(0,-28+4*sin(3*time),1,(-4 if happy else -10)+3*sin(time*2)):
        face(time,happy)
        if happy:
            path([(-107,0),(-129,-231,129,-231,107,0)],edge=INK,width=15)
            for side in [-1,1]:
                box(104*side-16,-29,32,70,15,GOLD,INK,5)
            path([(108,21),(107,64,48,56)],width=6)
            box(31,47,33,17,8,INK)
        else:
            with pose(-126,-50+8*sin(time*5),1,-16):
                path([(0,-34),(-50,35,50,35,0,-34)],ICE,INK,4)
    if not happy:
        for side in [-1,1]:
            for index in range(5+int(4*ramp(time,0,2.1))):
                with pose(side*197+7*sin(3*index),204-23*index,1,3*cos(index*4)):
                    box(-87,-16,174,26,4,[PEACH,WHITE,ICE][index%3],INK,4)
                    line((-75,-3),(35,-3),GRAY,2)
    box(-148,63,296,155,17,BLUE,INK,6)
    code_mark(0,140,1.04,WHITE)
    box(-186,205,372,22,10,ICE,INK,5)
    if happy:
        for index, side in enumerate([-1,1]):
            with pose(side*185,-100+sin(time*2+index)*8,pop(time,.2+index*1.3),side*8):
                color = WHITE if index else MINT
                path([(-77,-37),(-77,-53,-58,-53),(55,-53),(77,-53,77,-31),(77,28),(77,48,55,48),(2,48),(-33,77),(-29,48),(-57,48),(-77,48,-77,30)],color,INK,5)
                if index:
                    check(0,0,32)
                else:
                    code_mark(0,0,1.25,INK)
    else:
        with pose(-191,-154,pop(time,.36),-11):
            dot(0,0,52,RED,INK,5)
            text('!',0,0,65,WHITE,900)


def cursor(center, level, scale=1):
    with pose(center,level,scale,-15):
        path([(0,0),(0,78),(21,57),(38,96),(56,88),(38,51),(69,48)],WHITE,INK,5)


def window_frame(width,height,fill=WHITE):
    left,top = -width/2,-height/2
    box(left+5,top+9,width,height,22,INK,INK,5)
    box(left,top,width,height,22,fill,INK,5)
    line((left,top+51),(-left,top+51),INK,4)
    for index,color in enumerate((PEACH,GOLD,AQUA)):
        dot(left+28+25*index,top+26,7,color,INK,2)


def screen(time):
    box(-47,104,94,93,5,ICE,INK,5)
    box(-112,188,224,20,10,WHITE,INK,5)
    with pose(0,-26):
        window_frame(506,330)
        box(-231,-90,110,231,15,BLUE)
        cross(-176,-53,21,WHITE)
        for index in range(4):
            line((-204,index*33),(-151,index*33),ICE,8)
        text('ড্যাশবোর্ড',51,-57,32)
        box(-99,-19,143,65,11,PALE)
        box(56,-19,173,65,11,'FFF1D2')
        text('রোগী  ৩২',-28,14,22,SEA)
        text('বিল  ৳ ২৪,০০০',141,14,20,INK)
        for index,height in enumerate((29,54,37,73,46,67,84)):
            amount = max(1,height*ease(time,.25+.07*index,.72))
            box(-94+index*47,141-amount,32,amount,6,AQUA if index<6 else BLUE)
    with pose(-182,81+6*sin(3*time),pop(time,.6),-10):
        box(-90,-110,180,220,15,WHITE,INK,5)
        box(-45,-124,90,31,9,GOLD,INK,5)
        for index in range(3):
            level = -54+index*58
            line((-16,level),(60-index*9,level),ICE,11)
            if time > 1+index*.47:
                check(-48,level,19)
            else:
                dot(-48,level,18,WHITE,INK,3)
    with pose(183,-153,pop(time,2.48),9):
        check(0,0,68)
    cursor(268-127*ease(time,1.8,1.1),195-143*ease(time,1.75,1.2),.93)


def avatar(center,level,scale):
    with pose(center,level,scale):
        box(-47,7,94,53,24,BLUE,INK,5)
        dot(0,-16,32,SKIN,INK,5)
        path([(-31,-18),(-41,-57,0,-52),(40,-55,32,-15),(19,-20,15,-33),(-5,-17,-31,-18)],INK)


def mini_icon(index):
    if index == 0:
        avatar(-15,-6,.94)
        dot(34,16,28,GOLD,INK,4)
        text('১',34,17,30)
    elif index == 1:
        box(-58,-48,116,105,12,WHITE,INK,5)
        box(-58,-48,116,32,8,PEACH,INK,4)
        for side in [-1,1]:
            line((side*31,-60),(side*31,-39),INK,7)
        path([(-20,16),(-6,31),(22,4)],edge=SEA,width=8)
    elif index == 2:
        box(-43,-55,86,117,8,WHITE,INK,5)
        box(-22,-64,44,19,5,GOLD,INK,4)
        cross(0,-15,17,RED)
        line((-25,19),(25,19),GRAY,6)
        line((-25,37),(6,37),GRAY,6)
    else:
        box(-51,-51,90,114,9,WHITE,INK,5)
        for level in (-26,-6,14):
            line((-34,level),(17,level),GRAY,6)
        dot(29,26,37,GOLD,INK,5)
        text('৳',29,28,42)


def features(time):
    for index, (label, delay) in enumerate(zip(['সিরিয়াল','অ্যাপয়েন্টমেন্ট','টেস্ট রিপোর্ট','বিল'],[0,.91,1.87,2.77])):
        active = time >= delay
        zoom = pop(time,.06*index,.4) * (1+.07*sin(pi*ramp(time,delay,.4)))
        with pose(-128+256*(index%2),-119+238*(index//2),zoom):
            box(-116,-104,232,213,26,MINT if active else LIGHT,INK,5)
            with pose(0,-23,.92):
                mini_icon(index)
            text(label,0,65,27,limit=206)
            if active:
                with pose(89,-82,pop(time,delay)):
                    check(0,0,23,WHITE)
    with pose(0,0,pop(time,3.9)):
        dot(0,0,45,INK)
        cross(0,0,22,WHITE)


def report(time):
    window_frame(500,460)
    text('দিনের রিপোর্ট',0,-139,34)
    for index,(label,value) in enumerate([('মোট বিল','৳ ২৪,০০০'),('বাকি','৳ ৩,০০০')]):
        center = -110+220*index
        box(center-103,-99,206,97,13,PALE if not index else 'FFEADF')
        text(label,center,-73,21,SEA if not index else RED)
        text(value,center,-30,29)
    for index,(label,count,width) in enumerate([('ডা. সুমন','১৮ জন',185),('ডা. মীনা','১৪ জন',144)]):
        level = 37+index*54
        text(label,-151,level,23)
        box(-70,level-11,max(1,width*ease(time,.65+.31*index,1)),22,10,BLUE if not index else AQUA)
        text(count,172,level,22)
    success = time>=3.93
    with pose(0,166,1-.065*sin(pi*ramp(time,3.8,.33))):
        box(-151,-30,302,60,30,MINT if success else BLUE,INK,3)
        text('রিপোর্ট তৈরি' if success else 'রিপোর্ট দেখুন',0,0,26,INK if success else WHITE)
        if success:
            check(114,0,19,WHITE)
    if time>2.73:
        cursor(212-141*ease(time,2.83,1.12),91+78*ease(time,2.92,1.02),.89*pop(time,2.73))
    if success:
        with pose(190,-166,pop(time,3.93),10):
            check(0,0,47)


def hosting(time):
    with pose(-58,-57,1,-10+4*sin(time*1.7)):
        dot(0,0,172,ICE,INK,6)
        oval(0,0,88,172,None,BLUE,5)
        for level in [-80,0,80]:
            reach = (172**2-level**2)**.5
            line((-reach,level),(reach,level),BLUE,5)
        line((0,-172),(0,172),BLUE,5)
        dot(0,0,172,None,INK,5)
        with pose(-15,-36,pop(time,.34)):
            box(-147,-37,294,74,37,WHITE,INK,5)
            text('আপনার ডোমেইন',0,0,28)
    for index in range(3):
        height = 165-index*80
        with pose(46+440*(1-ease(time,.67+.19*index,.52)),height):
            box(-172,-43,344,85,17,INK)
            box(-172,-43,344,76,17,WHITE,INK,5)
            for vent in range(5):
                line((-139+vent*20,-16),(-139+vent*20,6),GRAY,7)
            for lamp in range(3):
                dot(68+lamp*33,-5,9,GOLD if sin(8*time+index+lamp)> .75 else MINT,INK,3)
    with pose(177,-25+7*sin(time*2.6),pop(time,2.32,.56),9):
        path([(0,-99),(43,-70,91,-67),(96,53,0,108),(-96,53,-91,-67),(-43,-70,0,-99)],AQUA,INK,6)
        path([(-39,-4),(-9,25),(45,-27)],edge=WHITE,width=15)


def ownership(time):
    with pose(0,41+8*cos(2.7*time),.87+pop(time,.12)*.13,-42+5*sin(2*time)):
        path([(-72,-36),(236,-36),(264,-9),(264,41),(212,41),(212,75),(163,75),(163,40),(125,40),(125,68),(80,68),(80,36),(-72,36)],GOLD,INK,6)
        dot(-111,0,112,GOLD,INK,6)
        dot(-137,0,44,NAVY,INK,6)
        line((15,-11),(220,-11),CREAM,9)
        path([(-201,-26),(-182,-83,-122,-86)],edge=CREAM,width=8)
    for index, (center,level,label) in enumerate([(-137,-166,'ডোমেইন'),(135,174,'হোস্টিং'),(142,-164,'ডেটা')]):
        with pose(center,level+sin(time*3+index)*5,pop(time,.05+.46*index),(-1)**index*4):
            box(-106,-38,212,76,38,WHITE,INK,5)
            check(-67,0,22)
            text(label,25,0,27)


def facility(time):
    index = sum(time>=cut for cut in [.71,1.36,2.63])
    color = [BLUE,SEA,'7455CE','028765'][index]
    for side in [-1,1]:
        with pose(170*side,38,pop(time,.06)):
            box(-75,-116,150,267,12,ICE,INK,5)
            for row in range(3):
                for column in range(2):
                    box(-49+column*58,-84+row*62,36,40,4,WHITE,INK,4)
        with pose(232*side,119+4*cos(time*3+side),1,side*3):
            oval(0,-13,38,68,AQUA,INK,4)
            line((0,-26),(0,60),INK,5)
            line((0,0),(17,-15),INK,5)
    box(-119,-157,238,350,10,WHITE,INK,6)
    box(-132,-175,264,40,10,color,INK,5)
    with pose(0,-160,pop(time,[0,.71,1.36,2.63][index],.3)):
        dot(0,0,72,WHITE,INK,5)
        if index == 2:
            with pose(0,0,1,30):
                path([(-20,-39),(-20,31),(0,63,20,31),(20,-39)],ICE,INK,4)
                path([(-17,3),(17,-11),(17,29),(0,57,-17,29)],LILAC,None)
                line((-29,-39),(29,-39),INK,7)
        elif index == 3:
            with pose(0,0,1,44):
                box(-24,-53,48,106,24,MINT,INK,5)
                path([(-24,0),(24,0),(24,29),(24,60,-24,60,-24,29)],color,INK,4)
        else:
            cross(0,0,40,RED if not index else SEA)
    for column in range(3):
        box(-86+column*63,-58,45,51,6,ICE,INK,4)
    box(-63,40,126,143,3,ICE,INK,5)
    box(-86,26,172,36,8,color,INK,4)
    line((0,64),(0,175),INK,4)
    line((-11,121),(11,121),INK,4)
    box(-275,174,550,27,13,CREAM,INK,6)


def services(time):
    with pose(-47,-45,1,-5+2*sin(time*2)):
        window_frame(413,292)
        box(-178,-71,123,188,9,BLUE)
        code_mark(-116,21,1.3,WHITE)
        for row,width in enumerate([172,122,194,136,191,102]):
            line((-25,-55+row*30),(-25+width*ease(time,.09*row,.5),-55+row*30),[AQUA,INK,LILAC][row%3],10)
    if time>2.35:
        with pose(60,38+140*(1-ease(time,2.35)),pop(time,2.35,.52),6):
            window_frame(346,267)
            box(-147,-60,294,79,10,PALE)
            cross(-96,-21,25,SEA)
            line((-43,-34),(117,-34),INK,10)
            line((-43,-9),(81,-9),GRAY,8)
            for index,color in enumerate([GOLD,ICE,MINT]):
                box(-147+index*102,42,90,66,8,color)
    with pose(-136,137+5*sin(time*2.4),pop(time,3.12),time*41):
        points = []
        for tooth in range(8):
            for offset,radius in [(-.5,74),(-.32,74),(-.24,99),(.24,99),(.32,74)]:
                angle = (tooth+offset)*pi/4
                points.append((radius*cos(angle),radius*sin(angle)))
        path(points,GOLD,INK,5)
        dot(0,0,35,WHITE,INK,6)
    cursor(121+58*cos(time*1.2),90+30*sin(time*1.8),.95)


def contact(time):
    with pose(-20,-6+6*sin(time*2),1,-7+2*sin(time*1.5)):
        box(-141,-232,282,473,37,INK,INK,6)
        box(-129,-220,258,448,28,PALE)
        box(-129,-220,258,101,28,SEA)
        box(-129,-168,258,49,0,SEA)
        box(-56,-226,112,25,13,INK)
        text('DevKaj',0,-158,33,WHITE,850)
        with pose(-3,-64,pop(time,.28)):
            box(-109,-31,218,62,13,MINT)
            text('সফটওয়্যার চাই',0,0,24)
        with pose(-52,24,pop(time,1.05)):
            box(-54,-24,108,48,17,WHITE)
            for index in range(3):
                dot(-23+index*23,-4*sin(time*7-index),6,SEA)
        box(-108,148,216,48,24,WHITE)
        line((-44,211),(44,211),INK,5)
    with pose(115,64+7*cos(time*2.1),pop(time,1.65,.6)*(1+.028*cos(5*time)),7):
        dot(0,0,123,'0DA961',INK,5)
        path([(-69,39),(-91,0,-65,-53,-28,-72),(22,-95,80,-61,80,-4),(80,56,16,97,-39,64),(-83,76)],None,WHITE,11)
        line((-83,76),(-69,39),WHITE,11)
        path([(-38,-42),(-19,-43),(-6,-14),(-15,-2),(0,19,15,20),(25,7),(47,19),(48,43,25,47),(-25,43,-49,-15),(-53,-32,-38,-42)],WHITE,None)
    with pose(-177,112,pop(time,2.7),-5):
        check(0,0,42)
