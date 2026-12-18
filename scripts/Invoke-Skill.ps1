<#
.SYNOPSIS
PowerShell runner for standalone skill repository reb-material-price-escalation-ctrl.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/reb-material-price-escalation-ctrl'
)

$ErrorActionPreference = 'Stop'
$SkillId = '347'
$SkillSlug = 'reb-material-price-escalation-ctrl'
$RepoUrl = 'https://github.com/vbc-official/reb-material-price-escalation-ctrl.git'

$RequiredInputs = @(
    @{ Field = 'Loại hợp đồng và điều khoản trượt giá'; Detail = 'Hợp đồng có cho phép điều chỉnh giá hay không, danh mục vật liệu được tính trượt giá, ngưỡng miễn trừ (Deadband, ví dụ +/- 5%).' },
    @{ Field = 'Giá gốc (Base Price / Base Index)'; Detail = 'Giá vật liệu hoặc chỉ số giá tại thời điểm 28 ngày trước ngày đóng thầu (hoặc ngày ký hợp đồng theo thỏa thuận).' },
    @{ Field = 'Giá tại thời điểm nghiệm thu (Current Price / Index)'; Detail = 'Công bố giá Sở Xây dựng hoặc chỉ số giá tại thời điểm thi công/nghiệm thu từng đợt (không tính cho phần khối lượng bị chậm tiến độ do lỗi nhà thầu).' },
    @{ Field = 'Khối lượng và định mức hao phí vật tư'; Detail = 'Khối lượng công việc nghiệm thu kỳ n và định mức tiêu hao vật liệu tương ứng (ví dụ: kg thép/m3 bê tông, tấn nhựa đường).' }
)
$Checklist = @(
    'Bảng chốt Giá gốc vật liệu chủ yếu (Base Price Schedule) đính kèm hợp đồng.',
    'Mô hình Excel tính toán bù trừ trượt giá (theo phương pháp Bù trừ trực tiếp và Hệ số Pn).',
    'Bảng đối chiếu tiến độ để xác định phần khối lượng đủ điều kiện tính trượt giá.',
    'Kế hoạch chốt giá và tạm ứng đặt hàng vật tư chiến lược (Thép, Bê tông, Cáp điện).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Kiểm soát biến động giá vật liệu xây dựng và điều khoản trượt giá'
            Category = 'Bất động sản, Xây dựng & Đấu thầu'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
