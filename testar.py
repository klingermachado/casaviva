# Mostra o CasaViva no próprio celular enquanto se programa.
# Autor: Klinger M.
#
# Uso: python3 testar.py
# Só serve para quem programa. Quem usa o CasaViva não precisa disto.

import http.server
import os
import shutil
import subprocess
import threading

ENDERECO = "http://127.0.0.1:8765/"


class SemCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def abrir():
    if os.environ.get("TERM_PROGRAM", "").startswith("a-Shell"):
        comando = "internalbrowser"
    elif shutil.which("termux-open-url"):
        comando = "termux-open-url"
    else:
        return
    try:
        subprocess.run([comando, ENDERECO], check=False)
    except OSError:
        pass


os.chdir(os.path.dirname(os.path.abspath(__file__)))
print("Abra %s no navegador. Para parar, Control C." % ENDERECO)
threading.Timer(1, abrir).start()
try:
    http.server.ThreadingHTTPServer(("127.0.0.1", 8765), SemCache).serve_forever()
except KeyboardInterrupt:
    pass
