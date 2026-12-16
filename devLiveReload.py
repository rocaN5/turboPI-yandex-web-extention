# watcher.py
import os
import time
from http.server import HTTPServer, BaseHTTPRequestHandler
from threading import Thread

# --- Настройки ---
PORT = 8765  # Порт для локального сервера
WATCH_DIR = '.'  # Папка для отслеживания (текущая)

# Храним время последнего изменения для каждого файла
file_mtimes = {}
# Глобальная "версия", которая будет меняться при обновлении файлов
version = 0

def scan_files():
    """Сканирует папку и возвращает словарь с временем изменения файлов."""
    mtimes = {}
    for root, dirs, files in os.walk(WATCH_DIR):
        # Исключаем папки, которые не нужно отслеживать
        dirs[:] = [d for d in dirs if d not in ('.git', 'node_modules', 'dist')]
        for file in files:
            # Можно добавить фильтр по расширениям, если нужно
            # if not file.endswith(('.js', '.html', '.css', '.json')): continue
            filepath = os.path.join(root, file)
            try:
                mtimes[filepath] = os.path.getmtime(filepath)
            except OSError:
                pass
    return mtimes

def watch_loop():
    """Основной цикл отслеживания изменений."""
    global version, file_mtimes
    print(f"Наблюдение за файлами в папке: {os.path.abspath(WATCH_DIR)}")
    print(f"Локальный сервер версии запущен на http://localhost:{PORT}")
    print("Для остановки нажмите Ctrl+C")

    file_mtimes = scan_files()

    while True:
        time.sleep(1)  # Проверка раз в секунду
        new_mtimes = scan_files()
        if new_mtimes != file_mtimes:
            changed_files = set(new_mtimes) ^ set(file_mtimes)
            # Проверяем, действительно ли изменилось время
            if any(new_mtimes.get(f) != file_mtimes.get(f) for f in changed_files):
                version += 1
                print(f"Обнаружены изменения (версия: {version}). Файлы: {', '.join(changed_files)}")
            file_mtimes = new_mtimes

class VersionHandler(BaseHTTPRequestHandler):
    """Обработчик HTTP-запросов, возвращающий текущую версию."""
    def do_GET(self):
        if self.path == '/version':
            self.send_response(200)
            self.send_header('Content-type', 'text/plain')
            # Важно для доступа из расширения
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(str(version).encode())
        else:
            self.send_response(404)
            self.end_headers()

    # Отключаем логи, чтобы не засорять консоль
    def log_message(self, format, *args):
        pass

if __name__ == '__main__':
    # Запускаем наблюдение в отдельном потоке
    watcher_thread = Thread(target=watch_loop, daemon=True)
    watcher_thread.start()

    # Запускаем HTTP-сервер
    server = HTTPServer(('localhost', PORT), VersionHandler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nОстановка сервера...")
        server.shutdown()