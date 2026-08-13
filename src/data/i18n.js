export const i18n = {
  th: {
    "Monster Name": "ชื่อมอนสเตอร์",
    "Tier & Role": "ระดับ (Tier) และ บทบาท",
    "Motives & Tactics": "แรงจูงใจและกลยุทธ์",
    "Difficulty": "ความยาก (Difficulty)",
    "Thresholds": "ขีดจำกัดความเสียหาย (Thresholds)",
    "HP (Current / Max)": "พลังชีวิต (HP)",
    "Stress (Current / Max)": "ค่าความเครียด (Stress)",
    "FEATURES": "ฟีเจอร์และทักษะพิเศษ",
    "+ Add Feature": "+ เพิ่มฟีเจอร์",
    "Save to Library": "บันทึกลงคลังมอนสเตอร์",
    "Export Card": "ส่งออกการ์ด (Export)",
    "Attack Modifier": "ค่าปรับปรุงโจมตี (ATK Mod)",
    "Weapon Name": "ชื่ออาวุธ",
    "Range": "ระยะ",
    "Damage Dice": "ลูกเต๋าความเสียหาย",
    "Damage Type": "ประเภทความเสียหาย",
    "Experience": "ประสบการณ์ (Experience)",
    "Conditions": "สถานะ (Conditions)"
  },
  en: {
    "Monster Name": "Monster Name",
    "Tier & Role": "Tier & Role",
    "Motives & Tactics": "Motives & Tactics",
    "Difficulty": "Difficulty",
    "Thresholds": "Thresholds",
    "HP (Current / Max)": "HP (Current / Max)",
    "Stress (Current / Max)": "Stress (Current / Max)",
    "FEATURES": "FEATURES",
    "+ Add Feature": "+ Add Feature",
    "Save to Library": "Save to Library",
    "Export Card": "Export Card",
    "Attack Modifier": "Attack Modifier",
    "Weapon Name": "Weapon Name",
    "Range": "Range",
    "Damage Dice": "Damage Dice",
    "Damage Type": "Damage Type",
    "Experience": "Experience",
    "Conditions": "Conditions"
  }
};

export function getLocalizedLabel(key, lang = 'th') {
  return i18n[lang]?.[key] || i18n['en']?.[key] || key;
}
