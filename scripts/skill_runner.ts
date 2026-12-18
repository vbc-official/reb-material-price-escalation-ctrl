import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
