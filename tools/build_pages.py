"""Cleans the live policy pages: keeps the words, drops builder markup. Out: src/data/policies.json"""
import json,re,html
P=json.load(open('src/data/pages.json')); out={}
for s in ['shipping-policy','return-and-refund-policy','refund-policy','terms-of-service-2','privacy-policy','billing-terms-conditions']:
    h=P[s]['html']; h=re.sub(r'(?s)<(style|script|svg|noscript).*?</\1>|<!--.*?-->','',h)
    h=re.sub(r'<(h[1-6])[^>]*>',r'<\1>',h); h=re.sub(r'<b(?=[\s>])[^>]*>','<strong>',h).replace('</b>','</strong>')
    h=re.sub(r'<a [^>]*?href="([^"]*)"[^>]*>',lambda m:f'<a href="{m[1]}">',h)
    h=re.sub(r'<(p|ul|ol|li|strong|em|table|tr|td|th|tbody|thead|br)(?:\s[^>]*)?/?>',r'<\1>',h)
    h=re.sub(r'<(?!/?(?:p|ul|ol|li|strong|em|a|table|tr|td|th|tbody|thead|br|h[1-6])(?=[\s>]))[^>]+>','',h)
    h=re.sub(r'<h[1-6]>','<h2>',h); h=re.sub(r'</h[1-6]>','</h2>',h)
    h=re.sub(r'<h2>\s*(?:<strong>)?(.*?)(?:</strong>)?\s*</h2>',lambda m:'<h2>'+re.sub('<[^>]+>','',m[1]).strip().rstrip(':')+'</h2>',h,flags=re.S)
    h=re.sub(r'<p>\s*<strong>([^<]{3,70})</strong>\s*(?:<br>)?\s*</p>',lambda m:'<h2>'+m[1].strip().rstrip(':')+'</h2>',h)
    h=re.sub(r'<p>\s*<strong>([^<]{3,90})</strong>\s*<br>\s*',lambda m:'<h2>'+m[1].strip().rstrip(':').capitalize()+'</h2><p>',h)
    h=h.replace('3Please','Please').replace('rceieve','receive').replace('Estimates Delivery Time','Estimated delivery time').replace('V alvestemcap','Valvestemcap').replace('https://valvestemcap.com/wp-','')
    h=re.sub(r'^\s*<h2>.*?</h2>','',h.strip())
    for _ in range(3): h=re.sub(r'<(p|h2|li|strong|em|ul)>(\s|&nbsp;|<br>)*</\1>','',h)
    h=re.sub(r'\s+',' ',h).strip()
    out[s]=h; print('==',s,len(h),h.count('<h2>')); 
json.dump(out,open('src/data/policies.json','w'),ensure_ascii=False)
