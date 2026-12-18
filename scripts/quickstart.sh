#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="347"
SKILL_SLUG="reb-material-price-escalation-ctrl"
REPO_URL="https://github.com/vbc-official/reb-material-price-escalation-ctrl.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Loại hợp đồng và điều khoản trượt giá" "Hợp đồng có cho phép điều chỉnh giá hay không, danh mục vật liệu được tính trượt giá, ngưỡng miễn trừ (Deadband, ví dụ +/- 5%)."
  printf '  - %s: %s\n' "Giá gốc (Base Price / Base Index)" "Giá vật liệu hoặc chỉ số giá tại thời điểm 28 ngày trước ngày đóng thầu (hoặc ngày ký hợp đồng theo thỏa thuận)."
  printf '  - %s: %s\n' "Giá tại thời điểm nghiệm thu (Current Price / Index)" "Công bố giá Sở Xây dựng hoặc chỉ số giá tại thời điểm thi công/nghiệm thu từng đợt (không tính cho phần khối lượng bị chậm tiến độ do lỗi nhà thầu)."
  printf '  - %s: %s\n' "Khối lượng và định mức hao phí vật tư" "Khối lượng công việc nghiệm thu kỳ n và định mức tiêu hao vật liệu tương ứng (ví dụ: kg thép/m3 bê tông, tấn nhựa đường)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bảng chốt Giá gốc vật liệu chủ yếu (Base Price Schedule) đính kèm hợp đồng."
  printf '%s\n' "2. [ ] Mô hình Excel tính toán bù trừ trượt giá (theo phương pháp Bù trừ trực tiếp và Hệ số Pn)."
  printf '%s\n' "3. [ ] Bảng đối chiếu tiến độ để xác định phần khối lượng đủ điều kiện tính trượt giá."
  printf '%s\n' "4. [ ] Kế hoạch chốt giá và tạm ứng đặt hàng vật tư chiến lược (Thép, Bê tông, Cáp điện)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
