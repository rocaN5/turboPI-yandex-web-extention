import json
import os
import shutil
import subprocess
import sys
import tempfile
import threading
import time
import urllib.request
import zipfile
import queue
import tkinter as tk
from tkinter import ttk, messagebox
from pathlib import Path

APP_NAME = "TurboPI Updater"
REPO_OWNER = "rocaN5"
REPO_NAME = "turboPI-yandex-web-extention"
BRANCH = "main"
MANIFEST_URL = f"https://raw.githubusercontent.com/{REPO_OWNER}/{REPO_NAME}/{BRANCH}/manifest.json"
ZIP_URL = f"https://github.com/{REPO_OWNER}/{REPO_NAME}/archive/refs/heads/{BRANCH}.zip"

BG = "#101114"
PANEL = "#191b20"
PANEL_ALT = "#20232a"
BORDER = "#30343d"
ACCENT = "#ffcc00"
ACCENT_HOVER = "#ffda45"
TEXT = "#f3f4f6"
MUTED = "#9298a3"
GREEN = "#39d98a"
RED = "#ff5d68"
BLUE = "#70a7ff"


def app_root():
    if getattr(sys, "frozen", False):
        return Path(sys.executable).resolve().parent
    return Path(__file__).resolve().parent


def app_icon_path():
    root = app_root()
    for candidate in (
        root / "img" / "piTurboIcon.png",
        root / "img" / "folderIcon.ico",
        root / "img" / "piTurboIcon.ico",
    ):
        if candidate.exists():
            return candidate
    return None


class TurboPIUpdater:
    def __init__(self, root):
        self.root = root
        self.root.title(APP_NAME)
        self.root.geometry("570x760")
        self.root.resizable(False, False)
        self.root.configure(bg=BG)
        self.root.protocol("WM_DELETE_WINDOW", self.close)

        self.base_path = app_root()
        self.manifest_path = self.base_path / "manifest.json"
        self.exe_path = Path(sys.executable).resolve()
        self.exe_name = self.exe_path.name
        self.events = queue.Queue()
        self.local_manifest = None
        self.remote_manifest = None
        self.busy = False
        self.closing = False
        self.progress_value = 0.0
        self.target_progress = 0.0
        self._icon_image = None

        self._configure_styles()
        self._build_ui()
        self._set_app_icon()
        self._create_shortcut_if_possible()

        self.root.after(60, self._animate_progress)
        self.root.after(80, self._poll_events)
        self.root.after(180, self.check_for_updates)

    def _configure_styles(self):
        style = ttk.Style()
        style.theme_use("clam")
        style.configure(
            "Turbo.Horizontal.TProgressbar",
            troughcolor="#292d35",
            background=ACCENT,
            bordercolor="#292d35",
            lightcolor=ACCENT,
            darkcolor=ACCENT,
            thickness=12,
        )

    def _build_ui(self):
        outer = tk.Frame(self.root, bg=BG, padx=22, pady=20)
        outer.pack(fill="both", expand=True)

        header = tk.Frame(outer, bg=BG)
        header.pack(fill="x", pady=(0, 18))
        accent_line = tk.Frame(header, bg=ACCENT, width=5, height=62)
        accent_line.pack(side="left", padx=(0, 14), pady=2)
        accent_line.pack_propagate(False)

        title_area = tk.Frame(header, bg=BG)
        title_area.pack(side="left", fill="y")
        tk.Label(
            title_area, text="TurboPI", bg=BG, fg=TEXT,
            font=("Segoe UI", 27, "bold")
        ).pack(anchor="w")
        tk.Label(
            title_area, text="EXTENSION  /  UPDATER", bg=BG, fg=ACCENT,
            font=("Segoe UI", 9, "bold")
        ).pack(anchor="w", pady=(1, 0))

        self.version_badge = tk.Label(
            header, text="CHECKING", bg=PANEL_ALT, fg=BLUE,
            font=("Segoe UI", 8, "bold"), padx=12, pady=7
        )
        self.version_badge.pack(side="right", anchor="center")

        versions = tk.Frame(
            outer, bg=PANEL, highlightthickness=1,
            highlightbackground=BORDER, padx=18, pady=16
        )
        versions.pack(fill="x", pady=(0, 14))
        tk.Label(
            versions, text="ВЕРСИИ", bg=PANEL, fg=MUTED,
            font=("Segoe UI", 9, "bold")
        ).pack(anchor="w", pady=(0, 12))

        version_grid = tk.Frame(versions, bg=PANEL)
        version_grid.pack(fill="x")
        version_grid.columnconfigure(0, weight=1)
        version_grid.columnconfigure(1, weight=1)
        self.local_version_value = self._version_column(
            version_grid, 0, "УСТАНОВЛЕННАЯ ВЕРСИЯ"
        )
        self.remote_version_value = self._version_column(
            version_grid, 1, "ПОСЛЕДНЯЯ ВЕРСИЯ"
        )

        progress_card = tk.Frame(
            outer, bg=PANEL, highlightthickness=1,
            highlightbackground=BORDER, padx=18, pady=17
        )
        progress_card.pack(fill="x", pady=(0, 14))

        top_line = tk.Frame(progress_card, bg=PANEL)
        top_line.pack(fill="x")
        tk.Label(
            top_line, text="ПРОЦЕСС ОБНОВЛЕНИЯ", bg=PANEL, fg=MUTED,
            font=("Segoe UI", 9, "bold")
        ).pack(side="left")
        self.percent_label = tk.Label(
            top_line, text="0%", bg=PANEL, fg=ACCENT,
            font=("Segoe UI", 12, "bold")
        )
        self.percent_label.pack(side="right")

        self.operation_label = tk.Label(
            progress_card, text="Подключение к GitHub...",
            bg=PANEL, fg=TEXT, font=("Segoe UI", 11, "bold"),
            anchor="w"
        )
        self.operation_label.pack(fill="x", pady=(16, 10))
        self.progress = ttk.Progressbar(
            progress_card, style="Turbo.Horizontal.TProgressbar",
            orient="horizontal", mode="determinate", maximum=100, value=0
        )
        self.progress.pack(fill="x")
        self.detail_label = tk.Label(
            progress_card, text="Ожидание данных",
            bg=PANEL, fg=MUTED, font=("Segoe UI", 9), anchor="w"
        )
        self.detail_label.pack(fill="x", pady=(10, 0))

        status_card = tk.Frame(
            outer, bg=PANEL_ALT, highlightthickness=1,
            highlightbackground=BORDER, padx=16, pady=14
        )
        status_card.pack(fill="x", pady=(0, 18))
        self.status_dot = tk.Label(
            status_card, text="●", bg=PANEL_ALT, fg=BLUE,
            font=("Segoe UI", 12)
        )
        self.status_dot.pack(side="left", padx=(0, 10))
        self.status_label = tk.Label(
            status_card, text="Подготовка приложения...",
            bg=PANEL_ALT, fg=TEXT, font=("Segoe UI", 10),
            anchor="w", justify="left", wraplength=440
        )
        self.status_label.pack(side="left", fill="x", expand=True)

        buttons = tk.Frame(outer, bg=BG)
        buttons.pack(fill="x", pady=(0, 12))
        self.update_button = tk.Button(
            buttons, text="УСТАНОВИТЬ ОБНОВЛЕНИЕ",
            command=self.start_update, bg=ACCENT, fg="#171717",
            activebackground=ACCENT_HOVER, activeforeground="#171717",
            disabledforeground="#777777", relief="flat", bd=0,
            font=("Segoe UI", 10, "bold"), cursor="hand2", height=2,
            state="disabled"
        )
        self.update_button.pack(fill="x", pady=(0, 9))

        bottom_buttons = tk.Frame(buttons, bg=BG)
        bottom_buttons.pack(fill="x")
        self.check_button = tk.Button(
            bottom_buttons, text="ПРОВЕРИТЬ ОБНОВЛЕНИЯ",
            command=self.check_for_updates, bg=PANEL_ALT, fg=TEXT,
            activebackground="#2b3039", activeforeground=TEXT,
            relief="flat", bd=0, font=("Segoe UI", 9, "bold"),
            cursor="hand2", height=2
        )
        self.check_button.pack(side="left", fill="x", expand=True, padx=(0, 5))
        self.exit_button = tk.Button(
            bottom_buttons, text="ЗАКРЫТЬ", command=self.close,
            bg=PANEL_ALT, fg=MUTED, activebackground="#2b3039",
            activeforeground=TEXT, relief="flat", bd=0,
            font=("Segoe UI", 9, "bold"), cursor="hand2", height=2
        )
        self.exit_button.pack(side="left", fill="x", expand=True, padx=(5, 0))

        footer = tk.Frame(outer, bg=BG)
        footer.pack(side="bottom", fill="x", pady=(12, 0))
        tk.Frame(footer, bg=BORDER, height=1).pack(fill="x", pady=(0, 12))
        tk.Label(
            footer, text="TurboPI  •  разработчик @sheva_r6",
            bg=BG, fg=MUTED, font=("Segoe UI", 9)
        ).pack(side="left")
        link = tk.Label(
            footer, text="СВЯЗЬ ↗", bg=BG, fg=ACCENT,
            font=("Segoe UI", 9, "bold"), cursor="hand2"
        )
        link.pack(side="right")
        link.bind(
            "<Button-1>",
            lambda _event: self._open_url("https://rocan5.github.io/contacts/")
        )

    def _version_column(self, parent, column, heading):
        frame = tk.Frame(parent, bg=PANEL)
        frame.grid(
            row=0, column=column, sticky="nsew",
            padx=(0, 10) if column == 0 else (10, 0)
        )
        tk.Label(
            frame, text=heading, bg=PANEL, fg=ACCENT,
            font=("Segoe UI", 8, "bold")
        ).pack(anchor="w", pady=(0, 8))
        version = tk.Label(
            frame, text="—", bg=PANEL, fg=TEXT,
            font=("Segoe UI", 15, "bold"), anchor="w"
        )
        version.pack(anchor="w")
        name = tk.Label(
            frame, text="Ожидание...", bg=PANEL, fg=MUTED,
            font=("Segoe UI", 9), anchor="w"
        )
        name.pack(anchor="w", pady=(4, 0))
        return version, name

    def _set_app_icon(self):
        icon = app_icon_path()
        if not icon:
            return
        try:
            if icon.suffix.lower() == ".ico":
                self.root.iconbitmap(str(icon))
            else:
                self._icon_image = tk.PhotoImage(file=str(icon))
                self.root.iconphoto(True, self._icon_image)
        except Exception:
            pass

    def _create_shortcut_if_possible(self):
        if not getattr(sys, "frozen", False):
            return
        shortcut_path = Path.home() / "Desktop" / "TurboPI Updater.lnk"
        if shortcut_path.exists():
            return
        try:
            import win32com.client
            shell = win32com.client.Dispatch("WScript.Shell")
            shortcut = shell.CreateShortCut(str(shortcut_path))
            shortcut.Targetpath = str(Path(sys.executable).resolve())
            shortcut.WorkingDirectory = str(self.base_path)
            shortcut.Description = "TurboPI Extension Updater"
            shortcut.IconLocation = f"{sys.executable},0"
            shortcut.save()
        except Exception:
            pass

    def _emit(self, kind, *data):
        self.events.put((kind, data))

    def _set_progress(self, value, operation=None, detail=None,
                      status=None, color=None):
        self._emit("progress", value, operation, detail, status, color)

    def _animate_progress(self):
        difference = self.target_progress - self.progress_value
        if abs(difference) < 0.15:
            self.progress_value = self.target_progress
        else:
            self.progress_value += difference * 0.22
        shown = max(0, min(100, self.progress_value))
        self.progress.configure(value=shown)
        self.percent_label.configure(text=f"{round(shown)}%")
        if not self.closing:
            self.root.after(16, self._animate_progress)

    def _poll_events(self):
        try:
            while True:
                kind, data = self.events.get_nowait()
                if kind == "progress":
                    value, operation, detail, status, color = data
                    self.target_progress = max(0, min(100, float(value)))
                    if operation:
                        self.operation_label.configure(text=operation)
                    if detail is not None:
                        self.detail_label.configure(text=detail)
                    if status is not None:
                        self.status_label.configure(text=status)
                    if color:
                        self.status_dot.configure(fg=color)

                elif kind == "versions":
                    self._show_versions(*data)

                elif kind == "check_done":
                    local, remote, error = data
                    self.local_manifest = local
                    self.remote_manifest = remote
                    self.busy = False
                    self._set_controls(False)

                    if error:
                        self._set_progress(
                            0, "Не удалось проверить обновления",
                            "Проверьте интернет-соединение и повторите попытку.",
                            error, RED
                        )
                        self.version_badge.configure(text="OFFLINE", fg=RED)
                    elif not local:
                        self._set_progress(
                            100, "Не найден manifest.json",
                            "Положите updater рядом с файлами расширения.",
                            "Не удалось определить установленную версию.", RED
                        )
                        self.version_badge.configure(text="ERROR", fg=RED)
                    elif not remote:
                        self._set_progress(
                            0, "Нет ответа от GitHub",
                            "Удалённая версия пока недоступна.",
                            "Не удалось получить последнюю версию.", RED
                        )
                        self.version_badge.configure(text="OFFLINE", fg=RED)
                    elif local.get("version_name") != remote.get("version_name"):
                        self._set_progress(
                            100, "Доступно новое обновление",
                            f"Найдена версия {remote.get('version_name', remote.get('version', '—'))}.",
                            "Доступна новая версия TurboPI.", GREEN
                        )
                        self.update_button.configure(state="normal")
                        self.version_badge.configure(text="UPDATE AVAILABLE", fg=ACCENT)
                    else:
                        self._set_progress(
                            100, "Установлена последняя версия",
                            "Проверка завершена успешно.",
                            "Обновлений нет — у вас актуальная версия.", GREEN
                        )
                        self.update_button.configure(state="disabled")
                        self.version_badge.configure(text="UP TO DATE", fg=GREEN)

                elif kind == "update_done":
                    self.busy = False
                    self._set_controls(False)
                    self._set_progress(
                        100, "Обновление подготовлено",
                        "Перезапуск updater для завершения установки...",
                        "Файлы обновления готовы. Приложение будет перезапущено.",
                        GREEN
                    )

                elif kind == "error":
                    message = data[0]
                    self.busy = False
                    self._set_controls(False)
                    self._set_progress(
                        0, "Операция прервана", message,
                        f"Ошибка: {message}", RED
                    )
                    self.version_badge.configure(text="ERROR", fg=RED)
        except queue.Empty:
            pass

        if not self.closing:
            self.root.after(60, self._poll_events)

    def _show_versions(self, local, remote):
        if local:
            self.local_version_value[0].configure(text=str(local.get("version", "—")))
            self.local_version_value[1].configure(text=str(local.get("version_name", "—")))
        else:
            self.local_version_value[0].configure(text="Не найдено")
            self.local_version_value[1].configure(text="manifest.json отсутствует")

        if remote:
            self.remote_version_value[0].configure(text=str(remote.get("version", "—")))
            self.remote_version_value[1].configure(text=str(remote.get("version_name", "—")))
        else:
            self.remote_version_value[0].configure(text="—")
            self.remote_version_value[1].configure(text="Нет данных")

    def _set_controls(self, busy):
        state = "disabled" if busy else "normal"
        self.check_button.configure(state=state)
        self.exit_button.configure(state=state)
        if busy:
            self.update_button.configure(state="disabled")

    def check_for_updates(self):
        if self.busy:
            return
        self.busy = True
        self._set_controls(True)
        self.update_button.configure(state="disabled")
        self.version_badge.configure(text="CHECKING", fg=BLUE)
        self._set_progress(
            4, "Проверка обновлений",
            "Чтение локального manifest.json...",
            "Проверяем установленную и последнюю версии TurboPI.", BLUE
        )
        threading.Thread(target=self._check_worker, daemon=True).start()

    def _check_worker(self):
        local = None
        remote = None
        error = None
        try:
            self._set_progress(
                12, "Чтение локальной версии",
                "Проверяем файлы текущей установки..."
            )
            if self.manifest_path.exists():
                with self.manifest_path.open("r", encoding="utf-8-sig") as file:
                    local = json.load(file)

            self._set_progress(
                42, "Подключение к GitHub",
                "Запрашиваем manifest.json последней версии..."
            )
            request = urllib.request.Request(
                MANIFEST_URL, headers={"User-Agent": "TurboPI-Updater"}
            )
            with urllib.request.urlopen(request, timeout=20) as response:
                remote = json.loads(response.read().decode("utf-8-sig"))

            self._set_progress(
                88, "Сравнение версий",
                "Сопоставляем установленную и доступную версии..."
            )
        except Exception as exc:
            error = str(exc)

        self._emit("versions", local, remote)
        self._emit("check_done", local, remote, error)

    def start_update(self):
        if self.busy:
            return
        if not self.remote_manifest:
            self.check_for_updates()
            return
        self.busy = True
        self._set_controls(True)
        self.update_button.configure(state="disabled")
        self.version_badge.configure(text="UPDATING", fg=ACCENT)
        self._set_progress(
            1, "Запуск обновления",
            "Подготавливаем временную папку и подключение...",
            "Обновление началось. Не закрывайте программу.", BLUE
        )
        threading.Thread(target=self._update_worker, daemon=True).start()

    def _update_worker(self):
        temp_root = Path(tempfile.gettempdir())
        temp_zip = temp_root / "turbopi_update.zip"
        temp_dir = temp_root / "turbopi_update"

        try:
            self._set_progress(
                4, "Подготовка",
                "Удаляем остатки предыдущей загрузки..."
            )
            if temp_zip.exists():
                temp_zip.unlink()
            if temp_dir.exists():
                shutil.rmtree(temp_dir, ignore_errors=True)
            temp_dir.mkdir(parents=True, exist_ok=True)

            self._download_archive(temp_zip)
            self._extract_archive(temp_zip, temp_dir)

            source = temp_dir / f"{REPO_NAME}-{BRANCH}"
            if not source.exists():
                candidates = [path for path in temp_dir.iterdir() if path.is_dir()]
                if len(candidates) == 1:
                    source = candidates[0]
                else:
                    raise RuntimeError("В архиве не найдена папка с файлами расширения.")

            if not (source / "manifest.json").exists():
                raise RuntimeError("В скачанном архиве отсутствует manifest.json.")

            self._set_progress(
                91, "Подготовка установки",
                "Создаём сценарий безопасной замены файлов...",
                "Загрузка и распаковка завершены. Подготавливаем перезапуск.", BLUE
            )
            self._create_restart_script(source, temp_dir, temp_zip)
            self._set_progress(
                97, "Завершение",
                "Передаём управление установщику...",
                "Обновление подготовлено. Перезапуск через несколько секунд.", GREEN
            )
            time.sleep(0.35)
            self._emit("update_done")
            self._launch_restart_script(temp_dir / "turbopi_restart.cmd")
        except Exception as exc:
            self._emit("error", str(exc))

    def _download_archive(self, destination):
        self._set_progress(
            7, "Скачивание обновления", "Подключение к GitHub...",
            "Получаем архив последней версии.", BLUE
        )
        request = urllib.request.Request(
            ZIP_URL, headers={"User-Agent": "TurboPI-Updater"}
        )
        with urllib.request.urlopen(request, timeout=30) as response:
            total = int(response.headers.get("Content-Length", "0") or 0)
            downloaded = 0
            with destination.open("wb") as output:
                while True:
                    chunk = response.read(128 * 1024)
                    if not chunk:
                        break
                    output.write(chunk)
                    downloaded += len(chunk)
                    if total > 0:
                        fraction = downloaded / total
                        percent = 7 + fraction * 65
                        detail = (
                            f"Загружено {downloaded / 1048576:.2f} МБ "
                            f"из {total / 1048576:.2f} МБ"
                        )
                        self._set_progress(
                            percent, "Скачивание обновления", detail,
                            "Загружаем файлы TurboPI...", BLUE
                        )
                    else:
                        self._set_progress(
                            35, "Скачивание обновления",
                            f"Получено {downloaded / 1048576:.2f} МБ",
                            "Загружаем файлы TurboPI...", BLUE
                        )

        if destination.stat().st_size == 0:
            raise RuntimeError("GitHub вернул пустой архив.")

        self._set_progress(
            73, "Загрузка завершена",
            "Архив получен. Проверяем и распаковываем файлы...",
            "Архив успешно скачан.", GREEN
        )

    def _extract_archive(self, archive, destination):
        self._set_progress(
            75, "Проверка архива", "Проверяем целостность ZIP..."
        )
        with zipfile.ZipFile(archive, "r") as zip_file:
            members = [item for item in zip_file.infolist() if not item.is_dir()]
            total_bytes = max(1, sum(item.file_size for item in members))
            extracted_bytes = 0

            for index, item in enumerate(members, 1):
                zip_file.extract(item, destination)
                extracted_bytes += item.file_size
                fraction = extracted_bytes / total_bytes
                percent = 76 + fraction * 13
                self._set_progress(
                    percent, "Распаковка файлов",
                    f"Обработано {index} из {len(members)} файлов",
                    f"Извлекаем файлы расширения ({round(fraction * 100)}%).",
                    BLUE
                )

        self._set_progress(
            90, "Распаковка завершена",
            f"Подготовлено файлов: {len(members)}",
            "Все файлы успешно извлечены.", GREEN
        )

    def _create_restart_script(self, source, temp_dir, temp_zip):
        script = temp_dir / "turbopi_restart.cmd"
        source_arg = str(source)
        target_arg = str(self.base_path)
        temp_arg = str(temp_dir)
        zip_arg = str(temp_zip)

        if getattr(sys, "frozen", False):
            restart_command = f'start "" "{Path(sys.executable).resolve()}"'
            process_name = Path(sys.executable).name
        else:
            script_path = str(Path(__file__).resolve())
            restart_command = f'start "" "{sys.executable}" "{script_path}"'
            process_name = ""

        if process_name:
            wait_block = (
                f':wait_for_app\n'
                f'tasklist /FI "IMAGENAME eq {process_name}" 2>nul | find /I "{process_name}" >nul\n'
                f'if not errorlevel 1 (\n'
                f'    timeout /t 1 /nobreak >nul\n'
                f'    goto wait_for_app\n'
                f')\n'
            )
        else:
            wait_block = "timeout /t 2 /nobreak >nul\n"

        content = f'''@echo off
chcp 65001 >nul
timeout /t 2 /nobreak >nul
{wait_block}xcopy "{source_arg}\\*" "{target_arg}\\" /E /I /Y /Q >nul
if errorlevel 1 (
    echo Не удалось скопировать файлы TurboPI.
    pause
    exit /b 1
)
{restart_command}
timeout /t 2 /nobreak >nul
rd /s /q "{temp_arg}" >nul 2>&1
del /f /q "{zip_arg}" >nul 2>&1
del "%~f0"
'''
        script.write_text(content, encoding="utf-8")

    def _launch_restart_script(self, script):
        if os.name != "nt":
            raise RuntimeError("Автоматическая замена файлов поддерживается только в Windows.")
        subprocess.Popen(
            ["cmd.exe", "/c", "start", "", str(script)],
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0)
        )

    @staticmethod
    def _open_url(url):
        try:
            if os.name == "nt":
                os.startfile(url)
            elif sys.platform == "darwin":
                subprocess.Popen(["open", url])
            else:
                subprocess.Popen(["xdg-open", url])
        except Exception:
            pass

    def close(self):
        if self.busy and not messagebox.askyesno(
            APP_NAME, "Операция ещё выполняется. Закрыть программу?"
        ):
            return
        self.closing = True
        self.root.destroy()


def main():
    root = tk.Tk()
    TurboPIUpdater(root)
    root.mainloop()


if __name__ == "__main__":
    main()
