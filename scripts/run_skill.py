#!/usr/bin/env python3
"""Python runner and input validator for reb-material-price-escalation-ctrl."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "347",
  "slug": "reb-material-price-escalation-ctrl",
  "title": "Kiểm soát biến động giá vật liệu xây dựng và điều khoản trượt giá",
  "description": "Thiết lập cơ chế kiểm soát rủi ro biến động giá vật liệu xây dựng chủ yếu (thép, xi măng, bê tông, cáp đồng, nhựa đường) và tính toán bù trừ trượt giá hợp đồng theo chỉ số giá xây dựng hoặc phương pháp bù trừ trực tiếp.",
  "category": "Bất động sản, Xây dựng & Đấu thầu",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Loại hợp đồng và điều khoản trượt giá",
      "detail": "Hợp đồng có cho phép điều chỉnh giá hay không, danh mục vật liệu được tính trượt giá, ngưỡng miễn trừ (Deadband, ví dụ +/- 5%)."
    },
    {
      "field": "Giá gốc (Base Price / Base Index)",
      "detail": "Giá vật liệu hoặc chỉ số giá tại thời điểm 28 ngày trước ngày đóng thầu (hoặc ngày ký hợp đồng theo thỏa thuận)."
    },
    {
      "field": "Giá tại thời điểm nghiệm thu (Current Price / Index)",
      "detail": "Công bố giá Sở Xây dựng hoặc chỉ số giá tại thời điểm thi công/nghiệm thu từng đợt (không tính cho phần khối lượng bị chậm tiến độ do lỗi nhà thầu)."
    },
    {
      "field": "Khối lượng và định mức hao phí vật tư",
      "detail": "Khối lượng công việc nghiệm thu kỳ n và định mức tiêu hao vật liệu tương ứng (ví dụ: kg thép/m3 bê tông, tấn nhựa đường)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định phạm vi vật liệu trọng yếu và ngưỡng kích hoạt trượt giá",
      "actions": [
        "Lọc ra 3-5 nhóm vật liệu chiếm tỷ trọng chi phí lớn nhất trong gói thầu (thường là Thép xây dựng, Bê tông thương phẩm/Xi măng, Cáp điện đồng, Nhựa đường).",
        "Kiểm tra điều khoản hợp đồng về ngưỡng biến động miễn trừ (ví dụ: hai bên tự chịu trong biên độ +/- 5%, chỉ bù trừ phần vượt quá ngưỡng)."
      ]
    },
    {
      "stepTitle": "Thu thập bộ dữ liệu Giá gốc (Base) và Giá kỳ nghiệm thu",
      "actions": [
        "Chốt bảng Giá gốc tại thời điểm chuẩn (28 ngày trước ngày mở thầu hoặc ngày ký hợp đồng) làm Phụ lục không tách rời của hợp đồng.",
        "Thu thập Công bố giá vật liệu của Sở Xây dựng địa phương tại từng tháng/quý thi công thực tế."
      ]
    },
    {
      "stepTitle": "Tính toán giá trị bù trừ trượt giá theo đúng phương pháp hợp đồng",
      "actions": [
        "Nếu dùng phương pháp bù trừ trực tiếp: tính Chênh lệch đơn giá x Khối lượng vật liệu thực tế theo định mức của khối lượng hoàn thành được nghiệm thu trong kỳ.",
        "Nếu dùng phương pháp hệ số điều chỉnh giá (Pn): tính Pn = a + b*(Ln/L0) + c*(Mn/M0) + d*(En/E0) với tổng các hệ số tỷ trọng a+b+c+d = 1."
      ]
    },
    {
      "stepTitle": "Loại trừ phần khối lượng chậm tiến độ do lỗi của nhà thầu",
      "actions": [
        "Đối chiếu tiến độ thi công thực tế với tiến độ hợp đồng được duyệt (hoặc tiến độ đã được gia hạn EOT hợp lệ).",
        "Với khối lượng thi công chậm so với kế hoạch do lỗi nhà thầu: áp dụng nguyên tắc lấy giá tại thời điểm kế hoạch hoặc giá thấp hơn giữa thời điểm kế hoạch và thời điểm thực tế (theo Nghị định 37/2015)."
      ]
    },
    {
      "stepTitle": "Lập hồ sơ điều chỉnh giá và đề xuất biện pháp phòng ngừa (Hedging)",
      "actions": [
        "Đóng bộ hồ sơ đề nghị điều chỉnh giá kèm bảng tính, công bố giá Sở Xây dựng và biên bản nghiệm thu để ký Phụ lục điều chỉnh.",
        "Với dự án tư nhân trọn gói: đàm phán mua sỉ/đặt cọc giữ giá với nhà máy thép/bê tông ngay sau khi nhận tạm ứng để khóa rủi ro."
      ]
    }
  ],
  "rules": [
    "Phương pháp bù trừ trực tiếp: Giá trị điều chỉnh (Delta G) = Tổng [Khối lượng vật liệu i x (Giá vật liệu i tại thời điểm nghiệm thu - Giá vật liệu i gốc)].",
    "Phương pháp hệ số điều chỉnh giá (Thông tư 02/2023/TT-BXD): G_đc = G_hđ x Pn, trong đó Pn = a + b*(X_n/X_0) + ... (a là hệ số cố định không điều chỉnh).",
    "Quy tắc chống trục lợi khi chậm tiến độ: Nếu nhà thầu chậm tiến độ do lỗi của mình, khi giá vật liệu tăng sẽ không được tính bù giá theo thời điểm chậm trễ mà chỉ tính theo thời điểm đáng lẽ phải hoàn thành theo hợp đồng."
  ],
  "pitfalls": [
    "Ký hợp đồng đơn giá điều chỉnh nhưng không chốt rõ nguồn tham chiếu giá (Công bố giá Sở Xây dựng hay hóa đơn thực tế) và giá gốc tại phụ lục hợp đồng.",
    "Tính trượt giá trên toàn bộ khối lượng thi công chậm tiến độ do lỗi của nhà thầu, dẫn đến bị kiểm toán/thanh tra xuất toán.",
    "Không quy định cơ chế điều chỉnh giảm khi giá vật liệu giảm sâu, gây mất cân bằng hợp đồng cho Chủ đầu tư."
  ],
  "checklist": [
    "Bảng chốt Giá gốc vật liệu chủ yếu (Base Price Schedule) đính kèm hợp đồng.",
    "Mô hình Excel tính toán bù trừ trượt giá (theo phương pháp Bù trừ trực tiếp và Hệ số Pn).",
    "Bảng đối chiếu tiến độ để xác định phần khối lượng đủ điều kiện tính trượt giá.",
    "Kế hoạch chốt giá và tạm ứng đặt hàng vật tư chiến lược (Thép, Bê tông, Cáp điện)."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
