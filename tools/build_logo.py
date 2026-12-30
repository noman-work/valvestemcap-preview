"""Draws the logo as clean vector files (text turned into shapes, so no font is needed).
Run from the project folder:  python3 tools/build_logo.py   (needs: pip install fonttools brotli)
Out: src/photos/logo.svg (dark, for white pages), logo-white.svg (for dark areas), icon.svg (browser tab)"""
import math
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
F=TTFont('src/fonts/archivo.woff2'); F=instantiateVariableFont(F,{'wght':820,'wdth':120}); G=F.getGlyphSet(); C=F.getBestCmap()
INK,RED='#171b1f','#cc1119'
def line(t,x,y,w=None,h=None,track=0):
    """text with its top left at x,y, cap height h or total width w"""
    cx=0; gl=[]
    for ch in t:
        n=C[ord(ch)]; gl.append((n,cx)); cx+=G[n].width+track
    b=[None]*4; xs=[];ys=[]
    for n,o in gl:
        p=BoundsPen(G); G[n].draw(p)
        if p.bounds: xs+=[p.bounds[0]+o,p.bounds[2]+o]
    cap=F['OS/2'].sCapHeight; k=w/(max(xs)-min(xs)) if w else h/cap
    out=SVGPathPen(G,lambda v:f'{v:.2f}'.rstrip('0').rstrip('.'))
    for n,o in gl: G[n].draw(TransformPen(out,(k,0,0,-k,x+(o-min(xs))*k,y+cap*k)))
    return out.getCommands(),(max(xs)-min(xs))*k,cap*k
def cap(c,r,ink,red,hole):
    """a valve cap seen from above: grip teeth around the edge, a ring, and a red center"""
    n=20; pts=[]
    for i in range(n):
        a=2*math.pi*i/n; s=2*math.pi/n
        for f,q in ((-.27,r),(.27,r),(.36,r*.885),(.64,r*.885)):
            pts.append((c+q*math.sin(a+f*s),c-q*math.cos(a+f*s)))
    d='M'+'L'.join(f'{x:.2f} {y:.2f}' for x,y in pts)+'Z'
    ring=lambda q:f'M{c-q:.2f} {c}a{q:.2f} {q:.2f} 0 1 0 {2*q:.2f} 0a{q:.2f} {q:.2f} 0 1 0 {-2*q:.2f} 0Z'
    return f'<path fill="{ink}" fill-rule="evenodd" d="{d}{ring(r*.66)}"/><circle cx="{c}" cy="{c}" r="{r*.5:.2f}" fill="{red}"/>'
def logo(ink,red):
    H=60; x=H+11
    p2,w,h2=line('STEM CAP',x,0,h=20.5,track=6)
    p1,_,h1=line('VALVE',x,0,w=w)
    gap=6.5; top=(H-h1-gap-h2)/2
    a,_,_=line('VALVE',x,top,w=w); b,_,_=line('STEM CAP',x,top+h1+gap,h=20.5,track=6)
    W=math.ceil(x+w+1)
    print('size',W,H)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><title>Valve Stem Cap</title>{cap(H/2,H/2,ink,red,0)}<path fill="{ink}" d="{a}{b}"/></svg>'
open('src/photos/logo.svg','w').write(logo(INK,RED)); open('src/photos/logo-white.svg','w').write(logo('#ffffff',RED))
open('src/photos/icon.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">{cap(32,32,INK,RED,0)}</svg>')
