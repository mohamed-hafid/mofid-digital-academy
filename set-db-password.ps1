$ErrorActionPreference = "Stop"

$projectRoot = $PSScriptRoot
$envPath = Join-Path $projectRoot ".env"
$gitIgnorePath = Join-Path $projectRoot ".gitignore"

if (-not (Test-Path -LiteralPath $envPath -PathType Leaf)) {
    throw "The project .env file was not found."
}

if (-not (Test-Path -LiteralPath $gitIgnorePath -PathType Leaf)) {
    throw "The project .gitignore file was not found."
}

$gitIgnoreEntries = [System.IO.File]::ReadAllLines($gitIgnorePath)
if ($gitIgnoreEntries -notcontains ".env") {
    $gitIgnoreText = [System.IO.File]::ReadAllText($gitIgnorePath)
    if ($gitIgnoreText.Length -gt 0 -and -not $gitIgnoreText.EndsWith("`n")) {
        $gitIgnoreText += [Environment]::NewLine
    }
    $gitIgnoreText += ".env" + [Environment]::NewLine
    [System.IO.File]::WriteAllText($gitIgnorePath, $gitIgnoreText, (New-Object System.Text.UTF8Encoding($false)))
}

$envContent = [System.IO.File]::ReadAllText($envPath)
$databaseUrlMatches = [regex]::Matches($envContent, "(?m)^DATABASE_URL=[^\r\n]*")
if ($databaseUrlMatches.Count -gt 1) {
    throw "The .env file contains more than one DATABASE_URL setting. Remove duplicates and try again."
}

$securePassword = Read-Host "Enter your Supabase database password" -AsSecureString
if ($securePassword.Length -eq 0) {
    $securePassword.Dispose()
    throw "The database password cannot be empty."
}

$passwordPointer = [IntPtr]::Zero
try {
    $passwordPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword)
    $password = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($passwordPointer)
    if ($password -match '(?i)^\s*(?:postgres(?:ql)?://|\[?(?:YOUR[-_ ]?DATABASE[-_ ]?PASSWORD|YOUR_PASSWORD|PLACEHOLDER)\]?\s*$)') {
        throw "Enter only the database password, not a full connection URL or placeholder."
    }
    $encodedPassword = [Uri]::EscapeDataString($password)
}
finally {
    if ($passwordPointer -ne [IntPtr]::Zero) {
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($passwordPointer)
    }
    $password = $null
    $securePassword.Dispose()
}

$connectionString = "postgresql://postgres.fqqdlritodgqzzbaobom:$encodedPassword@aws-0-eu-central-1.pooler.supabase.com:5432/postgres"
$databaseUrlLine = "DATABASE_URL=$connectionString"

if ($databaseUrlMatches.Count -eq 1) {
    $envContent = [regex]::Replace($envContent, "(?m)^DATABASE_URL=[^\r\n]*", $databaseUrlLine, 1)
}
else {
    if ($envContent.Length -gt 0 -and -not $envContent.EndsWith("`n")) {
        $envContent += [Environment]::NewLine
    }
    $envContent += $databaseUrlLine + [Environment]::NewLine
}

[System.IO.File]::WriteAllText($envPath, $envContent, (New-Object System.Text.UTF8Encoding($false)))
$encodedPassword = $null
$connectionString = $null
$databaseUrlLine = $null
$envContent = $null

Write-Output "DATABASE_URL updated in .env. The password and connection URL were not displayed."
