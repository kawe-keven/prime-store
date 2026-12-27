from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import os

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / 'content' / 'site.json'
os.chdir(ROOT)

class PreviewHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/api/preview':
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(b'{"local":true}')
        else:
            super().do_GET()

    def do_PUT(self):
        if self.path != '/api/content':
            self.send_error(404)
            return
        try:
            length = int(self.headers.get('Content-Length', '0'))
            if not 0 < length <= 30_000_000:
                raise ValueError('Tamanho inválido')
            data = json.loads(self.rfile.read(length))
            if not isinstance(data.get('products'), list) or not isinstance(data.get('collections'), list) or not isinstance(data.get('sections'), list) or not isinstance(data.get('hero'), dict):
                raise ValueError('Conteúdo inválido')
            temporary = CONTENT.with_suffix('.tmp')
            temporary.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
            temporary.replace(CONTENT)
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(b'{"saved":true}')
        except (ValueError, TypeError, OSError):
            self.send_error(400, 'Nao foi possivel salvar')

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

if __name__ == '__main__':
    print('Prime Story preview: http://127.0.0.1:4173', flush=True)
    ThreadingHTTPServer(('127.0.0.1', 4173), PreviewHandler).serve_forever()
