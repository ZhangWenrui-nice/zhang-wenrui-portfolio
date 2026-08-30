$ErrorActionPreference = 'Stop'

$files = @(
    @{ Input = 'public\files\wuwei-urban-renewal.docx'; Output = 'public\files\wuwei-urban-renewal.pdf' },
    @{ Input = 'public\files\didi-platform-economics.docx'; Output = 'public\files\didi-platform-economics.pdf' },
    @{ Input = 'public\files\fudian-bank-credit-risk.docx'; Output = 'public\files\fudian-bank-credit-risk.pdf' },
    @{ Input = 'public\files\industrial-heritage-renewal.docx'; Output = 'public\files\industrial-heritage-renewal.pdf' }
)

$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0

try {
    foreach ($file in $files) {
        $inputPath = (Resolve-Path -LiteralPath $file.Input).Path
        $outputPath = [System.IO.Path]::GetFullPath((Join-Path (Get-Location) $file.Output))
        $document = $word.Documents.Open($inputPath, $false, $true, $false)
        try {
            $document.ExportAsFixedFormat(
                $outputPath,
                17,
                $false,
                0,
                0,
                1,
                $document.ComputeStatistics(2),
                0,
                $true,
                $true,
                1,
                $true,
                $true,
                $false
            )
            Write-Output "Converted: $($file.Output)"
        }
        finally {
            $document.Close(0)
            [System.Runtime.InteropServices.Marshal]::ReleaseComObject($document) | Out-Null
        }
    }
}
finally {
    $word.Quit()
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($word) | Out-Null
    [GC]::Collect()
    [GC]::WaitForPendingFinalizers()
}
