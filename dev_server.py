#!/usr/bin/env python3
"""Tiny local server with CSS hot swap and full reload for other site edits."""

from hashlib import sha256
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parent
PORT = 8000

CLIENT = b"""(() => {
  let previous = null;
  async function poll() {
    try {
      const response = await fetch('/__hot/state', { cache: 'no-store' });
      const current = await response.json();
      if (previous) {
        const changed = [...new Set([...Object.keys(previous), ...Object.keys(current)])]
          .filter((path) => previous[path] !== current[path]);
        if (changed.length === 1 && changed[0] === 'styles.css') {
          document.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
            const fresh = link.cloneNode();
            fresh.href = '/styles.css?hot=' + Date.now();
            link.after(fresh);
            fresh.addEventListener('load', () => link.remove(), { once: true });
          });
        } else if (changed.length) location.reload();
      }
      previous = current;
    } catch (_) {}
    setTimeout(poll, 500);
  }
  poll();
})();
"""


def state():
    result = {}
    for path in ROOT.rglob("*"):
        if not path.is_file() or ".git" in path.parts or "__pycache__" in path.parts:
            continue
        if path.suffix.lower() not in {".html", ".css", ".js", ".webp", ".png", ".jpg", ".mp3", ".json"}:
            continue
        relative = path.relative_to(ROOT).as_posix()
        result[relative] = sha256(path.read_bytes()).hexdigest()
    return result


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        if self.path == "/__hot/state":
            payload = json.dumps(state()).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return
        if self.path == "/__hot/client.js":
            self.send_response(200)
            self.send_header("Content-Type", "text/javascript; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(CLIENT)))
            self.end_headers()
            self.wfile.write(CLIENT)
            return
        super().do_GET()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def send_head(self):
        if self.path.split("?", 1)[0] not in {"/", "/index.html"}:
            return super().send_head()
        path = ROOT / "index.html"
        content = path.read_bytes().replace(b"</body>", b'<script src="/__hot/client.js"></script>\n</body>')
        from io import BytesIO
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        return BytesIO(content)


if __name__ == "__main__":
    print(f"Wedding site with hot reload: http://localhost:{PORT}")
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
