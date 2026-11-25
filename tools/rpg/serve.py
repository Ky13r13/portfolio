import json
import re
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from story import StoryError, generate_story


ROOT = (Path(__file__).resolve().parents[2] / 'portfolio-source').resolve()
HOST = '127.0.0.1'
PORT = 4173
ADDRESS = f'{HOST}:{PORT}'
ORIGIN = f'http://{ADDRESS}'
PRIVATE_COURSE = (ROOT / 'assets' / 'cs-496').resolve()


class PortfolioHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_json(self, status, body):
        data = json.dumps(body).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(data)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path == '/api/rpg/ready' and self.headers.get('Host') == ADDRESS:
            self.send_json(200, {'ready': True})
            return
        super().do_GET()

    def send_head(self):
        if self.headers.get('Host') != ADDRESS:
            self.send_error(403)
            return None
        path = Path(self.translate_path(self.path)).resolve()
        if (not path.is_relative_to(ROOT) or path.is_relative_to(PRIVATE_COURSE)
                or any(part.startswith('.') for part in path.relative_to(ROOT).parts)):
            self.send_error(404)
            return None
        return super().send_head()

    def list_directory(self, path):
        self.send_error(404)
        return None

    def do_POST(self):
        if self.path != '/api/rpg/story':
            self.send_json(404, {'error': 'Unknown endpoint.'})
            return
        if self.headers.get('Host') != ADDRESS or self.headers.get('Origin') != ORIGIN:
            self.send_json(403, {'error': 'Open the RPG from the local preview address.'})
            return
        match = re.fullmatch(r'Bearer (sk-[A-Za-z0-9_-]{16,512})', self.headers.get('Authorization', ''))
        if not match:
            self.send_json(400, {'error': 'Paste an OpenAI API key to generate a story.'})
            return
        try:
            story = generate_story(match[1])
        except StoryError as error:
            self.send_json(502, {'error': str(error)})
            return
        self.send_json(200, story)


if __name__ == '__main__':
    with ThreadingHTTPServer((HOST, PORT), PortfolioHandler) as server:
        print(f'Open {ORIGIN}/demos/rpg/index.html', flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print('Preview stopped.', flush=True)
