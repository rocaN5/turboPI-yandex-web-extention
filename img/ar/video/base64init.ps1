[Environment]::CurrentDirectory = $PWD.Path

# Массив ключей в том же порядке, что и в tpi_ar_sc_array (id 1..11)
$keys = @(
    "tarn",         # icon_01
    "dzer",         # icon_02
    "strogino",     # icon_03
    "sof",          # icon_04
    "rostov",       # icon_05
    "rostov_kgt",   # icon_06
    "domodedovo",   # icon_07
    "tula",         # icon_08
    "lipetsk",      # icon_09
    "kursk",        # icon_10
    "belgorod"      # icon_11
)

$combinedLines = @()
$combinedLines += "const tpi_ar_sc_videos = {"

Get-ChildItem -Filter "icon_*.webm" | Sort-Object Name | ForEach-Object {
    $file = $_.Name
    $baseName = $_.BaseName  # icon_01
    
    # Читаем и конвертируем
    $bytes = [IO.File]::ReadAllBytes($_.FullName)
    $b64 = [Convert]::ToBase64String($bytes)
    $dataUri = "data:video/webm;base64," + $b64

    # 1. Отдельный txt для каждого видео
    $txtPath = "$baseName.txt"
    [IO.File]::WriteAllText($txtPath, $dataUri)
    Write-Host "✅ $txtPath" -ForegroundColor Green

    # 2. Добавляем строчку в общий объект
    if ($baseName -match 'icon_(\d+)') {
        $idx = [int]$matches[1] - 1
        if ($idx -ge 0 -and $idx -lt $keys.Count) {
            $key = $keys[$idx]
            $combinedLines += ('    {0}: "{1}",' -f $key, $dataUri)
        } else {
            $combinedLines += ('    // {0}: "{1}",' -f $baseName, $dataUri)
        }
    }
}

$combinedLines += "};"

# 3. Сохраняем готовый JS-объект
$combinedFile = "tpi_ar_sc_videos.js"
[IO.File]::WriteAllLines($combinedFile, $combinedLines)
Write-Host "`n🎉 Готово! Общий файл: $combinedFile" -ForegroundColor Cyan