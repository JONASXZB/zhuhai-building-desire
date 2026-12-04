"""Local, read-only static preview with room for concurrent model/script requests."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import argparse


class PreviewServer(ThreadingHTTPServer):
    request_queue_size = 64


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--port', type=int, default=8779)
    parser.add_argument('--directory', default='发布')
    args = parser.parse_args()
    directory = Path(__file__).resolve().parents[1] / args.directory
    server = PreviewServer(('127.0.0.1', args.port), partial(SimpleHTTPRequestHandler, directory=str(directory)))
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
