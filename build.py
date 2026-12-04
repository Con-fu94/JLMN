# Copies the app from the artifact source and adds the home-screen app bits.
# Usage: python3 build.py /path/to/source/index.html
import sys
src = open(sys.argv[1], encoding="utf-8").read()
head = '''<meta name="theme-color" content="#7a1838">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="JLMN">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
'''
tail = '<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});</script>\n</body>'
assert src.count("<title>JLMN</title>") == 1 and src.count("</body>") == 1
src = src.replace("<title>JLMN</title>", "<title>JLMN</title>\n" + head).replace("</body>", tail)
open("index.html", "w", encoding="utf-8").write(src)
print("built index.html")
