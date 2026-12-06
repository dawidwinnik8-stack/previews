import json,sys,os,html
KEYS=["tune","photos","hero","about","aboutTitle","mapq","email","sub","why","faq","name","short","niche","town","owner","phone","rating","reviews","address","badges","services","areas","quotes","headline"]
def stub(L):
    d={k:L[k] for k in KEYS if k in L and L[k]!=""}
    j=json.dumps(d,ensure_ascii=False,separators=(",",":")).replace("</","<\\/")
    n=html.escape(L["name"])
    return f'<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>{n} (website preview)</title><meta property="og:title" content="{n}: website preview"><link rel="stylesheet" href="../base.css"></head><body><script>window.LEAD={j}</script><script src="../app.js"></script></body></html>\n'
if __name__=="__main__":
    for L in json.load(open(sys.argv[1])):
        d=os.path.join(os.environ.get("SITES","/home/claude/previews"),L["slug"]);os.makedirs(d,exist_ok=True)
        open(os.path.join(d,"index.html"),"w").write(stub(L)); print(L["slug"],len(stub(L)))
