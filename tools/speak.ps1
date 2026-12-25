# Used by make-audio.js. Speaks each line with the Windows voice "Zira" and saves it as MP3.
param([string]$List, [string]$Temp)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
Add-Type -AssemblyName System.Runtime.WindowsRuntime
[void][Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
[void][Windows.Storage.StorageFolder, Windows.Storage, ContentType = WindowsRuntime]
[void][Windows.Media.Transcoding.MediaTranscoder, Windows.Media.Transcoding, ContentType = WindowsRuntime]
[void][Windows.Media.MediaProperties.MediaEncodingProfile, Windows.Media.MediaProperties, ContentType = WindowsRuntime]

$methods = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 }
$asOperation = $methods | Where-Object { $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | Select-Object -First 1
$asProgress = $methods | Where-Object { $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncActionWithProgress`1' } | Select-Object -First 1
function Wait-Operation($op, $type) { $t = $asOperation.MakeGenericMethod($type).Invoke($null, @($op)); $t.Wait(); $t.Result }

$voice = New-Object System.Speech.Synthesis.SpeechSynthesizer
$voice.SelectVoice('Microsoft Zira Desktop')
$voice.Rate = -1
$format = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(44100, 'Sixteen', 'Mono')

$jobs = Get-Content -LiteralPath $List -Raw -Encoding UTF8 | ConvertFrom-Json
$folder = Wait-Operation ([Windows.Storage.StorageFolder]::GetFolderFromPathAsync($Temp)) ([Windows.Storage.StorageFolder])
$n = 0
foreach ($job in $jobs) {
    $n++
    $wav = Join-Path $Temp "$n.wav"
    $voice.SetOutputToWaveFile($wav, $format)
    $voice.Speak($job.say)
    $voice.SetOutputToNull()

    $source = Wait-Operation ([Windows.Storage.StorageFile]::GetFileFromPathAsync($wav)) ([Windows.Storage.StorageFile])
    $target = Wait-Operation ($folder.CreateFileAsync("$n.mp3", 'ReplaceExisting')) ([Windows.Storage.StorageFile])
    $mp3 = [Windows.Media.MediaProperties.MediaEncodingProfile]::CreateMp3('Low')
    $mp3.Audio.ChannelCount = 1
    $mp3.Audio.Bitrate = 64000
    $coder = New-Object Windows.Media.Transcoding.MediaTranscoder
    $ready = Wait-Operation ($coder.PrepareFileTranscodeAsync($source, $target, $mp3)) ([Windows.Media.Transcoding.PrepareTranscodeResult])
    if (-not $ready.CanTranscode) { throw "Cannot make an MP3: $($ready.FailureReason)" }
    $asProgress.MakeGenericMethod([double]).Invoke($null, @($ready.TranscodeAsync())).Wait()
    Move-Item -LiteralPath (Join-Path $Temp "$n.mp3") -Destination $job.out
    Remove-Item -LiteralPath $wav
    if ($n % 25 -eq 0) { Write-Host "  $n of $(@($jobs).Count)" }
}
$voice.Dispose()
