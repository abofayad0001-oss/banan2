$content = Get-Content -Path 'c:\xampp\htdocs\banan\style.css' -TotalCount 1380
$content += '}'
$append = Get-Content -Path 'c:\xampp\htdocs\banan\mobile_fix.css'
$all = $content + $append
$all | Out-File -Encoding UTF8 -FilePath 'c:\xampp\htdocs\banan\style.css'
