"""Isolated HTTP playback test using the preview server supplied in the package."""
from functools import partial
from http.server import ThreadingHTTPServer
import os,sys,threading,subprocess
from pathlib import Path
from urllib.request import Request,build_opener,ProxyHandler
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root))
from serve_site import PreviewHandler
class QuietHandler(PreviewHandler):
    def log_message(self,*_):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(QuietHandler,directory=str(root/'site'))) as server:
    endpoint='http://127.0.0.1:%d/'%server.server_port
    threading.Thread(target=server.serve_forever,daemon=True).start()
    try:
        with build_opener(ProxyHandler({})).open(Request(endpoint+'audio/zh.mp3',headers={'Range':'bytes=1000-2000'}),timeout=5) as req:
            assert req.status==206 and len(req.read())==1001
        for test in ('check-refresh','check-model','check-site','check-accents','check-entrances','check-policy'):
            subprocess.run(['node',f'tools/{test}.cjs'],env={**os.environ,'PREVIEW_URL':endpoint},check=True,cwd=root)
    finally:server.shutdown()
