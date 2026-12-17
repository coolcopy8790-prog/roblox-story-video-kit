import sys; from PIL import Image, ImageDraw
out=sys.argv[1]; ts=sys.argv[2:]; W,H=640,360; cols=3; rows=(len(ts)+cols-1)//cols
S=Image.new('RGB',(W*cols,H*rows))
for i,t in enumerate(ts):
    im=Image.open(f'stills/t_{t}.jpg').resize((W,H)); d=ImageDraw.Draw(im); d.rectangle([0,0,90,30],fill='black'); d.text((5,8),t,fill='white'); S.paste(im,((i%cols)*W,(i//cols)*H))
S.save(out,quality=85)
