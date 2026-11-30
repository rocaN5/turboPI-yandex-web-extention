Add-Type -AssemblyName PresentationFramework
Add-Type -AssemblyName PresentationCore
Add-Type -AssemblyName WindowsBase
Add-Type -AssemblyName System.Windows.Forms

$ProgressPreference = 'SilentlyContinue'
$ErrorActionPreference = 'Stop'

$repoOwner = 'rocaN5'
$repoName = 'turboPI-yandex-web-extention'
$branch = 'main'
$installRoot = 'C:\ext'
$installPath = 'C:\ext\tpi'
$manifestPath = Join-Path $installPath 'manifest.json'
$desktopPath = [Environment]::GetFolderPath('Desktop')
$exePath = [Diagnostics.Process]::GetCurrentProcess().MainModule.FileName
$isExe = [IO.Path]::GetExtension($exePath) -ieq '.exe'

if (-not $isExe) {
    $identity = [Security.Principal.WindowsIdentity]::GetCurrent()
    $principal = New-Object Security.Principal.WindowsPrincipal($identity)
    if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
        $arguments = '-NoProfile -ExecutionPolicy Bypass -File "' + $PSCommandPath + '"'
        Start-Process -FilePath 'powershell.exe' -ArgumentList $arguments -Verb RunAs
        exit
    }
}

$xaml = @"
<Window xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Title="TurboPI Installer" Height="690" Width="540"
        WindowStartupLocation="CenterScreen" ResizeMode="NoResize"
        Background="#121212" Foreground="White">
    <Window.Resources>
        <Style x:Key="BaseButton" TargetType="Button">
            <Setter Property="Foreground" Value="White"/>
            <Setter Property="Background" Value="#2d2d2d"/>
            <Setter Property="BorderBrush" Value="#383838"/>
            <Setter Property="BorderThickness" Value="1"/>
            <Setter Property="Padding" Value="12,9"/>
            <Setter Property="FontWeight" Value="Bold"/>
            <Setter Property="Cursor" Value="Hand"/>
            <Setter Property="Template">
                <Setter.Value>
                    <ControlTemplate TargetType="Button">
                        <Border x:Name="B" Background="{TemplateBinding Background}" BorderBrush="{TemplateBinding BorderBrush}" BorderThickness="1" CornerRadius="10" Padding="{TemplateBinding Padding}">
                            <ContentPresenter HorizontalAlignment="Center" VerticalAlignment="Center"/>
                        </Border>
                        <ControlTemplate.Triggers>
                            <Trigger Property="IsMouseOver" Value="True"><Setter TargetName="B" Property="Background" Value="#3a3a3a"/></Trigger>
                            <Trigger Property="IsPressed" Value="True"><Setter TargetName="B" Property="Background" Value="#202020"/></Trigger>
                            <Trigger Property="IsEnabled" Value="False"><Setter Property="Opacity" Value="0.45"/></Trigger>
                        </ControlTemplate.Triggers>
                    </ControlTemplate>
                </Setter.Value>
            </Setter>
        </Style>
        <Style x:Key="MainButton" TargetType="Button" BasedOn="{StaticResource BaseButton}">
            <Setter Property="Background" Value="#ffcc00"/>
            <Setter Property="Foreground" Value="#111111"/>
            <Setter Property="BorderBrush" Value="#ffcc00"/>
            <Style.Triggers>
                <Trigger Property="IsMouseOver" Value="True"><Setter Property="Background" Value="#ffda33"/></Trigger>
                <Trigger Property="IsPressed" Value="True"><Setter Property="Background" Value="#e6b800"/></Trigger>
            </Style.Triggers>
        </Style>
    </Window.Resources>
    <Grid Margin="20">
        <Border Background="#171717" BorderBrush="#303030" BorderThickness="1" CornerRadius="16" Padding="22">
            <Grid>
                <Grid.RowDefinitions>
                    <RowDefinition Height="Auto"/><RowDefinition Height="Auto"/><RowDefinition Height="Auto"/><RowDefinition Height="*"/><RowDefinition Height="Auto"/><RowDefinition Height="Auto"/>
                </Grid.RowDefinitions>
                <StackPanel Grid.Row="0" HorizontalAlignment="Center" Margin="0,2,0,20">
                    <TextBlock Text="TurboPI" Foreground="#ffcc00" FontSize="34" FontWeight="Bold" HorizontalAlignment="Center"/>
                    <TextBlock Text="INSTALLER" Foreground="#888888" FontSize="11" FontWeight="Bold" HorizontalAlignment="Center"/>
                    <TextBlock Text="Установка расширения для Яндекс Маркета" Foreground="#bdbdbd" FontSize="12" Margin="0,8,0,0" HorizontalAlignment="Center"/>
                </StackPanel>
                <Border Grid.Row="1" Background="#202020" CornerRadius="12" Padding="15" Margin="0,0,0,14">
                    <Grid>
                        <Grid.ColumnDefinitions><ColumnDefinition Width="*"/><ColumnDefinition Width="*"/></Grid.ColumnDefinitions>
                        <StackPanel Grid.Column="0">
                            <TextBlock Text="УСТАНОВЛЕННАЯ ВЕРСИЯ" Foreground="#ffcc00" FontSize="10" FontWeight="Bold" Margin="0,0,0,7"/>
                            <TextBlock x:Name="LocalVersion" Text="Проверка..." FontSize="19" FontWeight="Bold"/>
                            <TextBlock x:Name="LocalVersionName" Text="" Foreground="#999999" FontSize="11" Margin="0,4,0,0"/>
                        </StackPanel>
                        <StackPanel Grid.Column="1">
                            <TextBlock Text="ПОСЛЕДНЯЯ ВЕРСИЯ" Foreground="#ffcc00" FontSize="10" FontWeight="Bold" Margin="0,0,0,7"/>
                            <TextBlock x:Name="RemoteVersion" Text="Загрузка..." FontSize="19" FontWeight="Bold"/>
                            <TextBlock x:Name="RemoteVersionName" Text="" Foreground="#999999" FontSize="11" Margin="0,4,0,0"/>
                        </StackPanel>
                    </Grid>
                </Border>
                <Border Grid.Row="2" Background="#202020" CornerRadius="12" Padding="14" Margin="0,0,0,14">
                    <StackPanel>
                        <TextBlock Text="ПАПКА УСТАНОВКИ" Foreground="#ffcc00" FontSize="10" FontWeight="Bold"/>
                        <TextBlock Text="C:\ext\tpi" Foreground="White" FontSize="14" FontWeight="Bold" Margin="0,5,0,0"/>
                        <TextBlock Text="Файлы будут загружены напрямую из GitHub" Foreground="#888888" FontSize="11" Margin="0,4,0,0"/>
                    </StackPanel>
                </Border>
                <Border Grid.Row="3" Background="#202020" CornerRadius="12" Padding="14" Margin="0,0,0,14">
                    <Grid>
                        <Grid.RowDefinitions><RowDefinition Height="Auto"/><RowDefinition Height="Auto"/><RowDefinition Height="Auto"/><RowDefinition Height="*"/></Grid.RowDefinitions>
                        <TextBlock x:Name="OperationText" Text="Подготовка..." Foreground="#ffcc00" FontSize="12" FontWeight="Bold"/>
                        <ProgressBar x:Name="InstallProgress" Grid.Row="1" Height="17" Margin="0,10,0,7" Minimum="0" Maximum="100" Value="0" Foreground="#ffcc00" Background="#333333"/>
                        <TextBlock x:Name="ProgressText" Grid.Row="2" Text="0%" Foreground="#999999" FontSize="10" HorizontalAlignment="Right"/>
                        <TextBox x:Name="LogBox" Grid.Row="3" Margin="0,12,0,0" Background="#171717" Foreground="#bdbdbd" BorderThickness="0" IsReadOnly="True" TextWrapping="Wrap" VerticalScrollBarVisibility="Auto" FontSize="11" Padding="9"/>
                    </Grid>
                </Border>
                <TextBlock x:Name="StatusText" Grid.Row="4" Text="Проверка доступной версии..." Foreground="#aaaaaa" FontSize="12" TextAlignment="Center" TextWrapping="Wrap" Margin="0,0,0,14"/>
                <Grid Grid.Row="5">
                    <Grid.RowDefinitions><RowDefinition Height="Auto"/><RowDefinition Height="Auto"/></Grid.RowDefinitions>
                    <StackPanel Grid.Row="0" Orientation="Horizontal" HorizontalAlignment="Center">
                        <Button x:Name="InstallButton" Content="УСТАНОВИТЬ TURBOPI" Width="205" Height="42" Style="{StaticResource MainButton}" Margin="0,0,10,0" IsEnabled="False"/>
                        <Button x:Name="CloseButton" Content="ЗАКРЫТЬ" Width="105" Height="42" Style="{StaticResource BaseButton}"/>
                    </StackPanel>
                    <StackPanel Grid.Row="1" Orientation="Horizontal" HorizontalAlignment="Center" Margin="0,13,0,0">
                        <TextBlock Text="Разработчик: " Foreground="#888888" FontSize="11"/>
                        <TextBlock x:Name="DeveloperLink" Text="@sheva_r6" Foreground="#ffcc00" FontSize="11" FontWeight="Bold" Cursor="Hand"/>
                    </StackPanel>
                </Grid>
            </Grid>
        </Border>
    </Grid>
</Window>
"@

$reader = [Xml.XmlReader]::Create([IO.StringReader]$xaml)
$window = [Windows.Markup.XamlReader]::Load($reader)
$LocalVersion = $window.FindName('LocalVersion')
$LocalVersionName = $window.FindName('LocalVersionName')
$RemoteVersion = $window.FindName('RemoteVersion')
$RemoteVersionName = $window.FindName('RemoteVersionName')
$OperationText = $window.FindName('OperationText')
$InstallProgress = $window.FindName('InstallProgress')
$ProgressText = $window.FindName('ProgressText')
$LogBox = $window.FindName('LogBox')
$StatusText = $window.FindName('StatusText')
$InstallButton = $window.FindName('InstallButton')
$CloseButton = $window.FindName('CloseButton')
$DeveloperLink = $window.FindName('DeveloperLink')
$script:RemoteManifest = $null
$script:InstallCompleted = $false

function Write-InstallLog {
    param([string]$Message)
    $time = Get-Date -Format 'HH:mm:ss'
    $window.Dispatcher.Invoke([Action]{
        $LogBox.AppendText("[$time] $Message`r`n")
        $LogBox.ScrollToEnd()
    })
}

function Set-InstallProgress {
    param([int]$Percent, [string]$Operation, [string]$Status)
    $value = [Math]::Max(0, [Math]::Min(100, $Percent))
    $window.Dispatcher.Invoke([Action]{
        $InstallProgress.Value = $value
        $ProgressText.Text = "$value%"
        if ($Operation) { $OperationText.Text = $Operation }
        if ($Status) { $StatusText.Text = $Status }
    })
}

function Get-LocalManifest {
    if (-not (Test-Path $manifestPath)) { return $null }
    try { return Get-Content -LiteralPath $manifestPath -Raw -Encoding UTF8 | ConvertFrom-Json }
    catch { return $null }
}

function Get-RemoteManifest {
    $url = "https://raw.githubusercontent.com/$repoOwner/$repoName/$branch/manifest.json"
    return Invoke-RestMethod -Uri $url -UseBasicParsing -TimeoutSec 25
}

function Find-ChromePath {
    $paths = @(
        "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
        "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
        "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
    )
    foreach ($path in $paths) {
        if ($path -and (Test-Path $path)) { return $path }
    }
    $command = Get-Command chrome.exe -ErrorAction SilentlyContinue
    if ($command) { return $command.Source }
    return $null
}

function Refresh-VersionInfo {
    $local = Get-LocalManifest
    if ($local) {
        $LocalVersion.Text = [string]$local.version
        $LocalVersionName.Text = [string]$local.version_name
    }
    else {
        $LocalVersion.Text = 'Не установлено'
        $LocalVersionName.Text = ''
    }

    try {
        $script:RemoteManifest = Get-RemoteManifest
        if (-not $script:RemoteManifest.version) { throw 'В manifest.json отсутствует version.' }
        $RemoteVersion.Text = [string]$script:RemoteManifest.version
        $RemoteVersionName.Text = [string]$script:RemoteManifest.version_name
        $InstallButton.IsEnabled = $true
        if ($local -and $local.version_name -eq $script:RemoteManifest.version_name) {
            $StatusText.Text = 'Установлена последняя версия TurboPI.'
            $StatusText.Foreground = '#70d879'
            $InstallButton.Content = 'ПЕРЕУСТАНОВИТЬ TURBOPI'
        }
        else {
            $StatusText.Text = 'Последняя версия доступна для установки.'
            $StatusText.Foreground = '#ffcc00'
            $InstallButton.Content = 'УСТАНОВИТЬ TURBOPI'
        }
        Write-InstallLog "Доступна версия $($script:RemoteManifest.version) ($($script:RemoteManifest.version_name))."
    }
    catch {
        $RemoteVersion.Text = 'Недоступна'
        $RemoteVersionName.Text = ''
        $StatusText.Text = 'Не удалось получить версию с GitHub. Проверьте подключение к интернету.'
        $StatusText.Foreground = '#ff6666'
        $InstallButton.IsEnabled = $false
        Write-InstallLog "Ошибка проверки версии: $($_.Exception.Message)"
    }
}

function Start-TurboPIInstall {
    if (-not $script:RemoteManifest) { return }

    $InstallButton.IsEnabled = $false
    $CloseButton.IsEnabled = $false
    $backupPath = Join-Path $installRoot ('tpi_backup_' + (Get-Date -Format 'yyyyMMdd_HHmmss'))
    $tempRoot = Join-Path $env:TEMP ('TurboPI_Installer_' + [Guid]::NewGuid().ToString('N'))
    $zipPath = Join-Path $tempRoot 'source.zip'
    $extractPath = Join-Path $tempRoot 'extract'
    $targetMoved = $false

    try {
        Write-InstallLog 'Начинаем установку TurboPI.'
        Set-InstallProgress 3 'Подготовка установки...' 'Подготавливаем папки и проверяем пакет.'
        New-Item -ItemType Directory -Path $installRoot -Force | Out-Null
        New-Item -ItemType Directory -Path $tempRoot -Force | Out-Null

        $zipUrl = "https://github.com/$repoOwner/$repoName/archive/refs/heads/$branch.zip"
        Write-InstallLog 'Загружаем архив репозитория GitHub.'
        Set-InstallProgress 8 'Загрузка файлов с GitHub...' 'Загрузка исходного кода TurboPI.'

        $request = [System.Net.HttpWebRequest]::Create($zipUrl)
        $request.Method = 'GET'
        $request.UserAgent = 'TurboPI-Installer'
        $request.Timeout = 30000
        $request.ReadWriteTimeout = 30000
        $response = $null
        $responseStream = $null
        $fileStream = $null

        try {
            $response = $request.GetResponse()
            $responseStream = $response.GetResponseStream()
            $fileStream = [System.IO.File]::Open($zipPath, [System.IO.FileMode]::Create, [System.IO.FileAccess]::Write, [System.IO.FileShare]::None)
            $buffer = New-Object byte[] 65536
            $totalBytes = [double]$response.ContentLength
            $receivedBytes = [long]0
            $lastReportedPercent = -1

            while (($read = $responseStream.Read($buffer, 0, $buffer.Length)) -gt 0) {
                $fileStream.Write($buffer, 0, $read)
                $receivedBytes += $read

                if ($totalBytes -gt 0) {
                    $downloadPercent = [int][Math]::Floor(($receivedBytes / $totalBytes) * 100)
                    if ($downloadPercent -ne $lastReportedPercent) {
                        $lastReportedPercent = $downloadPercent
                        $mapped = 8 + [int](($downloadPercent / 100) * 52)
                        $received = [Math]::Round($receivedBytes / 1MB, 2)
                        $total = [Math]::Round($totalBytes / 1MB, 2)
                        $window.Dispatcher.Invoke([Action]{
                            $InstallProgress.Value = $mapped
                            $ProgressText.Text = "$mapped%"
                            $OperationText.Text = 'Загрузка файлов с GitHub...'
                            $StatusText.Text = "Загружено: $received МБ из $total МБ"
                        })
                    }
                }
            }

            $fileStream.Flush()
        }
        finally {
            if ($fileStream) { $fileStream.Dispose() }
            if ($responseStream) { $responseStream.Dispose() }
            if ($response) { $response.Dispose() }
        }

        if (-not (Test-Path $zipPath) -or (Get-Item $zipPath).Length -lt 1000) { throw 'GitHub вернул пустой или некорректный архив.' }
        Write-InstallLog 'Архив загружен. Распаковываем.'
        Set-InstallProgress 64 'Распаковка архива...' 'Извлечение файлов репозитория.'
        Expand-Archive -LiteralPath $zipPath -DestinationPath $extractPath -Force

        $manifestFile = Get-ChildItem -LiteralPath $extractPath -Filter 'manifest.json' -File -Recurse | Select-Object -First 1
        if (-not $manifestFile) { throw 'В загруженном архиве не найден manifest.json.' }
        $sourcePath = $manifestFile.Directory.FullName
        $downloadedManifest = Get-Content -LiteralPath $manifestFile.FullName -Raw -Encoding UTF8 | ConvertFrom-Json
        if (-not $downloadedManifest.version) { throw 'Загруженный manifest.json не содержит version.' }
        if ($downloadedManifest.version -ne $script:RemoteManifest.version) { throw 'Версия архива не совпадает с версией, полученной из GitHub. Повторите установку.' }

        Set-InstallProgress 78 'Подготовка файлов...' 'Проверка структуры расширения завершена.'
        Write-InstallLog "Проверена структура расширения. Версия: $($downloadedManifest.version)."

        if (Test-Path $installPath) {
            Write-InstallLog 'Сохраняем предыдущую установку в резервную папку.'
            Move-Item -LiteralPath $installPath -Destination $backupPath
            $targetMoved = $true
        }

        try {
            Move-Item -LiteralPath $sourcePath -Destination $installPath
        }
        catch {
            if ($targetMoved -and (Test-Path $backupPath) -and -not (Test-Path $installPath)) {
                Move-Item -LiteralPath $backupPath -Destination $installPath
                $targetMoved = $false
            }
            throw
        }

        $installedManifest = Get-LocalManifest
        if (-not $installedManifest -or $installedManifest.version -ne $script:RemoteManifest.version) { throw 'Проверка установленного manifest.json не пройдена.' }

        Set-InstallProgress 91 'Файлы установлены...' 'Проверяем наличие Google Chrome.'
        Write-InstallLog "Файлы TurboPI установлены в $installPath."
        $chromePath = Find-ChromePath

        if ($chromePath) {
            Write-InstallLog 'Google Chrome найден.'
            Set-InstallProgress 100 'Установка файлов завершена' 'Открываем страницу расширений Chrome для подключения TurboPI.'
            Start-Process -FilePath $chromePath -ArgumentList 'chrome://extensions/'
            Start-Process explorer.exe -ArgumentList ('"' + $installPath + '"')
            $script:InstallCompleted = $true
            [System.Windows.MessageBox]::Show(
                "Файлы TurboPI установлены в:`r`n$installPath`r`n`r`nЧтобы подключить расширение в Chrome:`r`n1. Включите «Режим разработчика» в правом верхнем углу.`r`n2. Нажмите «Загрузить распакованное расширение».`r`n3. Выберите папку C:\ext\tpi.`r`n`r`nПосле этого TurboPI появится в списке расширений. Оставьте расширение включённым.",
                'TurboPI установлен', 'OK', 'Information') | Out-Null
            $StatusText.Text = 'Файлы установлены. Осталось подключить папку в Chrome вручную.'
            $StatusText.Foreground = '#ffcc00'
            $InstallButton.Content = 'УСТАНОВИТЬ ЕЩЁ РАЗ'
            $InstallButton.IsEnabled = $true
        }
        else {
            Set-InstallProgress 100 'Установка завершена' 'Chrome не найден. Файлы установлены, подключите расширение после установки Chrome.'
            Write-InstallLog 'Chrome не найден. Автоматическое открытие страницы расширений пропущено.'
            $script:InstallCompleted = $true
            $StatusText.Foreground = '#ffcc00'
            $InstallButton.Content = 'УСТАНОВИТЬ ЕЩЁ РАЗ'
            $InstallButton.IsEnabled = $true
            [System.Windows.MessageBox]::Show("TurboPI установлен в $installPath.`r`nGoogle Chrome не найден. После установки Chrome откройте chrome://extensions/, включите режим разработчика и загрузите папку C:\ext\tpi.", 'TurboPI установлен', 'OK', 'Information') | Out-Null
        }

        if ($targetMoved -and (Test-Path $backupPath)) {
            Write-InstallLog "Предыдущая версия сохранена: $backupPath"
        }
    }
    catch {
        $message = $_.Exception.Message
        Write-InstallLog "ОШИБКА: $message"
        Set-InstallProgress 0 'Ошибка установки' $message
        $StatusText.Foreground = '#ff6666'
        if ($targetMoved -and (Test-Path $backupPath)) {
            if (Test-Path $installPath) { Remove-Item -LiteralPath $installPath -Recurse -Force -ErrorAction SilentlyContinue }
            Move-Item -LiteralPath $backupPath -Destination $installPath -ErrorAction SilentlyContinue
        }
        [System.Windows.MessageBox]::Show($message, 'Ошибка установки TurboPI', 'OK', 'Error') | Out-Null
        $InstallButton.IsEnabled = $true
    }
    finally {
        $CloseButton.IsEnabled = $true
        Remove-Item -LiteralPath $tempRoot -Recurse -Force -ErrorAction SilentlyContinue
    }
}

$InstallButton.Add_Click({ Start-TurboPIInstall })
$CloseButton.Add_Click({ $window.Close() })
$DeveloperLink.Add_MouseLeftButtonDown({ Start-Process 'https://rocan5.github.io/contacts/' })

Refresh-VersionInfo
$window.ShowDialog() | Out-Null
