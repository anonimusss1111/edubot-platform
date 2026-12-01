#!/usr/bin/env python3
"""Exact Python Math Analyzer, Pedagogical Step Builder & AI Plan Verifier.

Provides:
1. analyze_problem(...)  -> deterministic exact solution + verified facts + 2 similar examples
2. verify_ai_plan(...)   -> post-checks LLM output for arithmetic/place-value hallucinations
3. --worker mode         -> persistent JSON-line daemon for <2ms latency from Node.js
"""

import ast
import fractions
import json
import math
import operator
import re
import sys

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", line_buffering=True)
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

Fraction = fractions.Fraction

# Canonical apostrophe normalization regex
_APOSTROPHE_RE = re.compile(r"[’`ʻʼ‘]")
_UZ_VOWEL_SUFFIX_RE = re.compile(r"\s+")

# Place definitions ordered from right to left (1-based position)
PLACE_DEFS = [
    (0, "birliklar", "Birliklar (1)", "1", ("birliklar", "birlik")),
    (1, "o'nliklar", "O'nliklar (10)", "10", ("o'nliklar", "o'nlik", "onliklar", "onlik")),
    (2, "yuzliklar", "Yuzliklar (100)", "100", ("yuzliklar", "yuzlik")),
    (3, "mingliklar", "Mingliklar (1000)", "1000", ("mingliklar", "minglik")),
    (4, "o'n mingliklar", "O'n mingliklar (10 000)", "10000", ("o'n mingliklar", "o'n minglik", "on mingliklar", "on minglik")),
    (5, "yuz mingliklar", "Yuz mingliklar (100 000)", "100000", ("yuz mingliklar", "yuz minglik")),
    (6, "millionliklar", "Millionliklar (1 000 000)", "1000000", ("millionliklar", "millionlik")),
]

ORDINAL_WORDS = {
    1: "birinchi o'rin",
    2: "ikkinchi o'rin",
    3: "uchinchi o'rin",
    4: "to'rtinchi o'rin",
    5: "beshinchi o'rin",
    6: "oltinchi o'rin",
    7: "yettinchi o'rin",
}

# Aliases sorted longest-first so "o'n mingliklar" matches before "mingliklar"
_PLACE_ALIAS_MAP = []
for _idx, _canon, _label, _pow10, _aliases in PLACE_DEFS:
    for _al in _aliases:
        _PLACE_ALIAS_MAP.append((_al, _idx, _canon, _label, _pow10))
_PLACE_ALIAS_MAP.sort(key=lambda item: len(item[0]), reverse=True)


def _norm(text):
    return _APOSTROPHE_RE.sub("'", str(text or "")).strip()


def _fmt_frac(val):
    """Format Fraction, int, or float cleanly without trailing '.0'."""
    if isinstance(val, Fraction):
        if val.denominator == 1:
            return str(val.numerator)
        dec = float(val)
        if abs(dec * 10000 - round(dec * 10000)) < 1e-9:
            s = f"{dec:.4f}".rstrip("0").rstrip(".")
            return f"{val.numerator}/{val.denominator} (yoki {s})"
        return f"{val.numerator}/{val.denominator}"
    if isinstance(val, int) or (isinstance(val, float) and val.is_integer()):
        return str(int(round(val)))
    return f"{float(val):.2f}".rstrip("0").rstrip(".")


def _fmt_num_plain(val):
    if isinstance(val, Fraction):
        if val.denominator == 1:
            return str(val.numerator)
        dec = float(val)
        if abs(dec * 100 - round(dec * 100)) < 1e-9:
            return f"{dec:.2f}".rstrip("0").rstrip(".")
        return f"{val.numerator}/{val.denominator}"
    if isinstance(val, int) or (isinstance(val, float) and val.is_integer()):
        return str(int(round(val)))
    return f"{float(val):.2f}".rstrip("0").rstrip(".")


def _find_place_info(text_norm):
    low = text_norm.lower()
    for alias, idx, canon, label, pow10 in _PLACE_ALIAS_MAP:
        pat = re.escape(alias).replace(r"\ ", r"\s*")
        if re.search(rf"\b{pat}\b", low):
            return idx, canon, label, pow10
    return None


# Official Uzbekistan 5-9 grade textbook definitions, theorems, and schematic diagrams
TEXTBOOK_KB = {
    "place_value": {
        "title": "5-sinf Matematika: Natural sonlar va o'nli sanoq sistemasi",
        "definition": "Narsalarni sanashda ishlatiladigan sonlar natural sonlar deb ataladi. Barcha natural sonlar 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 raqamlari orqali o'nli sanoq sistemasida yoziladi.",
        "theorem": "Xona birliklari qoidasi: Sondagi xonalar o'ngdan chapga sanaladi — 1-o'rin birlik (×1), 2-o'rin o'nlik (×10), 3-o'rin yuzlik (×100), 4-o'rin minglik (×1000). Har bir keyingi xona oldingisidan 10 marta katta.",
        "diagramNodes": ["Minglik (×1000)", "Yuzlik (×100)", "O'nlik (×10)", "Birlik (×1)"],
        "diagramHint": "O'ngdan chapga → har qadam ×10",
    },
    "consec_natural": {
        "title": "5-sinf Matematika: Natural sonlar qatori",
        "definition": "Natural sonlar kichigidan kattasiga qarab bittasi ham qoldirilmay yozilsa, 1, 2, 3, 4, ... natural sonlar qatori hosil bo'ladi. Eng kichik natural son 1 ga teng, qator cheksiz davom etadi.",
        "theorem": "Natural sonlar qatori xossasi: Har bir keyingi son oldingisiga 1 qo'shish bilan olinadi. Eng kichigi A bo'lgan n ta ketma-ket sonning eng kattasi B = A + (n - 1) ga teng.",
        "diagramNodes": ["1-son: A", "+1 qadam (2-son)", "+1 qadam (...)", "n-son: A + (n-1)"],
        "diagramHint": "n ta sonda jami (n - 1) ta +1 qadam bor",
    },
    "next_prev_natural": {
        "title": "5-sinf Matematika: Natural sonlar qatori",
        "definition": "1 dan boshlab sanashda ishlatiladigan sonlar natural sonlar deyiladi. Har bir natural sonning bitta oldingi (1 dan tashqari) va cheksiz ko'p keyingi qo'shnilari mavjud.",
        "theorem": "Qo'shni sonlar qoidasi: n sonidan bevosita keyingi natural son n + 1, bevosita oldingi son esa n - 1 ga teng.",
        "diagramNodes": ["Oldingi: n - 1", "Berilgan: n", "Keyingi: n + 1"],
        "diagramHint": "Chapga -1, o'ngga +1",
    },
    "zero_count": {
        "title": "5-sinf Matematika: O'nli sanoq sistemasi va nol",
        "definition": "Nol (0) raqami sanashda qatnashmagani uchun natural son hisoblanmaydi, lekin o'nli sanoq sistemasida bo'sh xonani bildirish uchun asosiy raqam sifatida ishlatiladi.",
        "theorem": "Pozitsiyali yozuv qoidasi: Biror xonada birlik bo'lmasa o'rniga 0 yoziladi; bu 0 raqami o'ngdan chapdagi katta xonalarning o'z o'rnini saqlab turadi.",
        "diagramNodes": ["Katta xona", "Bo'sh xona = 0", "Kichik xona"],
        "diagramHint": "Har bir nol raqami sonning yozuvidagi bo'sh xonani bildiradi",
    },
    "rounding": {
        "title": "5-sinf Matematika: Natural sonlarni yaxlitlash",
        "definition": "Sonni berilgan xona birligigacha unga eng yaqin yaxlit son bilan taxminiy almashtirish sonni yaxlitlash deb ataladi.",
        "theorem": "Yaxlitlash qoidasi: Yaxlitlanayotgan xonadan o'ngdagi birinchi raqam 0, 1, 2, 3, 4 bo'lsa xona raqami o'zgarmaydi; 5, 6, 7, 8, 9 bo'lsa xona +1 ga ortadi, o'ng tomoni nolga aylanadi.",
        "diagramNodes": ["Keyingi raqam", "0..4 → saqlanadi", "5..9 → +1 ortadi", "O'ng tomon = 0"],
        "diagramHint": "5 va undan katta bo'lsa yuqoriga yaxlitlanadi",
    },
    "number_line_dist": {
        "title": "5–6-sinf Matematika: Sonlar nuri va koordinatalar",
        "definition": "Boshlang'ich nuqtasi (0), yo'nalishi va birlik kesmasi belgilangan to'g'ri chiziq sonlar nuri deyiladi. Nuqtaning nurdagi o'rnini ko'rsatuvchi son uning koordinatasi deyiladi.",
        "theorem": "Masofa formulasi: Koordinatalari A(x₁) va B(x₂) bo'lgan ikki nuqta orasidagi masofa doim musbat bo'lib, d = |x₂ - x₁| (katta koordinata minus kichik koordinata) bilan topiladi.",
        "diagramNodes": ["0 boshi", "Kichik A(x₁)", "Masofa d = x₂ - x₁", "Katta B(x₂)"],
        "diagramHint": "Masofa hech qachon manfiy bo'lmaydi",
    },
    "percentage": {
        "title": "5-sinf Matematika: Foizlar va ulushlar",
        "definition": "Bir butunning yuzdan bir qismi (1/100 = 0,01) foiz (%) deb ataladi. Butun kattalik 100% ga teng.",
        "theorem": "Foiz topish qoidasi: A sonining P foizini topish uchun A ni 100 ga bo'lib (1% ulush) P ga ko'paytiriladi: (A · P) / 100.",
        "diagramNodes": ["Butun A = 100%", "1% = A ÷ 100", "P% = (A × P) ÷ 100"],
        "diagramHint": "100 foizga bo'lib, kerakli foizga ko'paytiriladi",
    },
    "gcd_lcm": {
        "title": "6-sinf Matematika: EKUB va EKUK",
        "definition": "Berilgan sonlarning har biriga qoldiqsiz bo'linadigan eng katta natural son EKUB(a; b), har biriga karrali eng kichik natural son esa EKUK(a; b) deb ataladi.",
        "theorem": "Asosiy teorema: Har qanday ikki natural son uchun EKUB(a; b) · EKUK(a; b) = a · b tengligi o'rinli.",
        "diagramNodes": ["Tub ko'paytuvchilar", "Umumiy eng kichik daraja → EKUB", "Barcha eng katta daraja → EKUK"],
        "diagramHint": "EKUB × EKUK = a × b",
    },
    "linear_eq": {
        "title": "7-sinf Algebra: Bir o'zgaruvchili chiziqli tenglama",
        "definition": "ax = b ko'rinishidagi (bu yerda x — noma'lum, a va b — sonlar) tenglama bir o'zgaruvchili chiziqli tenglama deb ataladi.",
        "theorem": "Tenglama xossasi: Tenglikning narigi tomoniga o'tgan hadning ishorasi qarama-qarshisiga o'zgaradi. a ≠ 0 bo'lsa yagona yechim x = b / a; a = 0, b = 0 da cheksiz; a = 0, b ≠ 0 da yechim yo'q.",
        "diagramNodes": ["ax + b = cx + d", "Noma'lum chapga: (a-c)x", "Son o'ngga: d - b", "Yechim: x = (d-b)/(a-c)"],
        "diagramHint": "Tenglik belgisidan o'tganda + ↔ - ga almashadi",
    },
    "quadratic_eq": {
        "title": "8-sinf Algebra: Kvadrat tenglama va Vieta teoremasi",
        "definition": "ax² + bx + c = 0 (a ≠ 0) tenglama kvadrat tenglama, D = b² - 4ac esa diskriminant deb ataladi.",
        "theorem": "Ildizlar formulasi va Vieta teoremasi: D > 0 da 2 ta ildiz x₁,₂ = (-b ± √D)/(2a); D = 0 da 1 ta ildiz; D < 0 da haqiqiy ildiz yo'q. Vieta teoremasi: x₁ + x₂ = -b/a, x₁ · x₂ = c/a.",
        "diagramNodes": ["ax²+bx+c = 0", "D = b² - 4ac", "D>0 (2) | D=0 (1) | D<0 (0)", "Vieta: x₁·x₂ = c/a"],
        "diagramHint": "Avval D ni hisobla, keyin ildizlarni Vieta bilan tekshir",
    },
    "arithmetic": {
        "title": "5-sinf Matematika: Amallar tartibi va oddiy kasrlar",
        "definition": "Bir butunning teng ulushlari oddiy kasr (a/b: a — surat, b — maxraj) deb ataladi. Sonli ifodada amallar qat'iy ketma-ketlikda bajariladi.",
        "theorem": "Amallar tartibi qoidasi: Avval qavslar ichi, keyin daraja, so'ngra ko'paytirish (×) va bo'lish (÷) chapdan o'ngga, eng oxirida qo'shish (+) va ayirish (-) bajariladi.",
        "diagramNodes": ["1) Qavslar ( )", "2) × va ÷ (chapdan o'ngga)", "3) + va - (chapdan o'ngga)", "Yakuniy qiymat"],
        "diagramHint": "Hech qachon qo'shish/ayirishni ko'paytirishdan oldin bajarmang",
    },
}

_PRACTICE_BANK = {
    "place_value": [
        {"level": "oson", "levelLabel": "Oson", "question": "240 sonidagi o'nliklar raqami nechaga teng?", "answer": "4"},
        {"level": "ortacha", "levelLabel": "O'rtacha", "question": "8050 sonidagi yuzliklar raqami nechaga teng?", "answer": "0"},
        {"level": "qiyin", "levelLabel": "Sal qiyinroq", "question": "47392 sonidagi o'n mingliklar raqami nechaga teng?", "answer": "4"},
    ],
    "consec_natural": [
        {"level": "oson", "levelLabel": "Oson", "question": "3 ta ketma-ket natural sonning eng kichigi 8 bo'lsa, eng kattasi nechaga teng?", "answer": "10"},
        {"level": "ortacha", "levelLabel": "O'rtacha", "question": "7 ta ketma-ket natural sonning eng kichigi 15 bo'lsa, eng kattasi nechaga teng?", "answer": "21"},
        {"level": "qiyin", "levelLabel": "Sal qiyinroq", "question": "6 ta ketma-ket natural sonning eng kattasi 30 bo'lsa, eng kichigi nechaga teng?", "answer": "25"},
    ],
    "next_prev_natural": [
        {"level": "oson", "levelLabel": "Oson", "question": "49 dan keyingi natural son nechaga teng?", "answer": "50"},
        {"level": "ortacha", "levelLabel": "O'rtacha", "question": "199 dan keyingi natural son nechaga teng?", "answer": "200"},
        {"level": "qiyin", "levelLabel": "Sal qiyinroq", "question": "1000 dan oldingi natural son nechaga teng?", "answer": "999"},
    ],
    "zero_count": [
        {"level": "oson", "levelLabel": "Oson", "question": "100 sonida nechta nol raqami bor?", "answer": "2"},
        {"level": "ortacha", "levelLabel": "O'rtacha", "question": "3050 sonida nechta nol raqami bor?", "answer": "2"},
        {"level": "qiyin", "levelLabel": "Sal qiyinroq", "question": "100500 sonida nechta nol raqami bor?", "answer": "4"},
    ],
    "rounding": [
        {"level": "oson", "levelLabel": "Oson", "question": "23 sonini o'nliklarga yaxlitlang:", "answer": "20"},
        {"level": "ortacha", "levelLabel": "O'rtacha", "question": "468 sonini yuzliklarga yaxlitlang:", "answer": "500"},
        {"level": "qiyin", "levelLabel": "Sal qiyinroq", "question": "7499 sonini mingliklarga yaxlitlang:", "answer": "7000"},
    ],
    "number_line_dist": [
        {"level": "oson", "levelLabel": "Oson", "question": "A(2) va B(8) nuqtalari orasidagi masofa nechaga teng?", "answer": "6"},
        {"level": "ortacha", "levelLabel": "O'rtacha", "question": "C(15) va D(27) nuqtalari orasidagi masofa nechaga teng?", "answer": "12"},
        {"level": "qiyin", "levelLabel": "Sal qiyinroq", "question": "M(-4) va N(9) nuqtalari orasidagi masofa nechaga teng?", "answer": "13"},
    ],
    "percentage": [
        {"level": "oson", "levelLabel": "Oson", "question": "100 ning 15% i nechaga teng?", "answer": "15"},
        {"level": "ortacha", "levelLabel": "O'rtacha", "question": "200 ning 25% i nechaga teng?", "answer": "50"},
        {"level": "qiyin", "levelLabel": "Sal qiyinroq", "question": "150 ning 12% i nechaga teng?", "answer": "18"},
    ],
    "gcd_lcm": [
        {"level": "oson", "levelLabel": "Oson", "question": "EKUB(6, 9) nechaga teng?", "answer": "3"},
        {"level": "ortacha", "levelLabel": "O'rtacha", "question": "EKUB(18, 24) nechaga teng?", "answer": "6"},
        {"level": "qiyin", "levelLabel": "Sal qiyinroq", "question": "EKUK(12, 18) nechaga teng?", "answer": "36"},
    ],
    "linear_eq": [
        {"level": "oson", "levelLabel": "Oson", "question": "x + 7 = 15 tenglamadan x ni toping:", "answer": "8"},
        {"level": "ortacha", "levelLabel": "O'rtacha", "question": "3x - 5 = 16 tenglamadan x ni toping:", "answer": "7"},
        {"level": "qiyin", "levelLabel": "Sal qiyinroq", "question": "5x - 4 = 2x + 14 tenglamadan x ni toping:", "answer": "6"},
    ],
    "quadratic_eq": [
        {"level": "oson", "levelLabel": "Oson", "question": "x² = 36 tenglamaning musbat ildizini yozing:", "answer": "6"},
        {"level": "ortacha", "levelLabel": "O'rtacha", "question": "x² - 7x + 12 = 0 tenglamaning katta ildizini yozing:", "answer": "4"},
        {"level": "qiyin", "levelLabel": "Sal qiyinroq", "question": "x² - 2x - 15 = 0 tenglamaning kichik ildizini yozing:", "answer": "-3"},
    ],
    "arithmetic": [
        {"level": "oson", "levelLabel": "Oson", "question": "14 + 8 - 5 = ?", "answer": "17"},
        {"level": "ortacha", "levelLabel": "O'rtacha", "question": "6 + 4 × 3 = ?", "answer": "18"},
        {"level": "qiyin", "levelLabel": "Sal qiyinroq", "question": "(18 + 6) ÷ 3 + 7 = ?", "answer": "15"},
    ],
}


def _build_3step_plan(
    question,
    title,
    subject,
    step1_lines,
    step1_speech,
    step1_sub,
    step2_lines,
    step2_speech,
    step2_sub,
    step3_lines,
    step3_speech,
    step3_sub,
    result_box,
    verified_answer,
    kind,
    prompt_facts,
    verify_meta=None,
):
    """Unified builder for 3-step pedagogical plan + textbook reference + progressive practice."""
    tb = TEXTBOOK_KB.get(kind, TEXTBOOK_KB["arithmetic"])
    practice = _PRACTICE_BANK.get(kind, _PRACTICE_BANK["arithmetic"])
    s2_lines = list(step2_lines or [])
    if verified_answer and not any(isinstance(l, dict) and l.get("type") == "result" for l in s2_lines):
        s2_lines.append({"label": "To'g'ri natija:", "text": f"{verified_answer} ✅", "type": "result"})
    s2_speech = str(step2_speech or "").strip()
    if verified_answer and "aniq javob" not in s2_speech.lower() and f"javob — {verified_answer}".lower() not in s2_speech.lower():
        s2_speech = f"{s2_speech} Demak, aniq javob — {verified_answer}!"
    plan = {
        "topic": question,
        "title": title,
        "subject": subject,
        "boardType": "equation",
        "textbook": tb,
        "practice": practice,
        "steps": [
            {
                "step": 1,
                "totalSteps": 3,
                "stepTitle": "1-qadam: Mavzu qoidasi va savol tahlili",
                "speech": step1_speech,
                "subtitle": step1_sub,
                "boardType": "equation",
                "lines": step1_lines,
            },
            {
                "step": 2,
                "totalSteps": 3,
                "stepTitle": "2-qadam: Aniq yechish va o'xshash misollar",
                "speech": s2_speech,
                "subtitle": step2_sub,
                "boardType": "equation",
                "lines": s2_lines,
            },
            {
                "step": 3,
                "totalSteps": 3,
                "stepTitle": "3-qadam: Tekshirish, xato tahlili va yakuniy javob",
                "speech": step3_speech,
                "subtitle": step3_sub,
                "boardType": "equation",
                "lines": step3_lines,
                "resultBox": result_box,
            },
        ],
    }
    return {
        "matched": True,
        "kind": kind,
        "verified_answer": str(verified_answer),
        "prompt_facts": prompt_facts,
        "verify_meta": verify_meta or {},
        "fallback_plan": plan,
    }


def _mistake_intro(user_ans, correct_val, why_wrong):
    if user_ans and _norm(user_ans).lower() != _norm(correct_val).lower():
        return (
            f"Endi xatoingizni tekshiramiz: siz «{user_ans}» variantini belgilagansiz. {why_wrong} ",
            [
                {"label": "Siz belgilagan (xato):", "text": f"❌ {user_ans}", "type": "wrong"},
                {"label": "Xato sababi:", "text": why_wrong},
            ],
            f"🎯 Shuni belgilang: {correct_val} ✅",
            f"Belgilash kerak: ✅ {correct_val}",
        )
    return (
        "",
        [],
        f"🎯 Javob: {correct_val} ✅",
        f"Yakuniy javob: {correct_val} ✅",
    )


def _unique_digit_sample(length, avoid_num, target_idx, target_digit, seed_digits):
    """Build a natural integer of given length with distinct digits so no place is ambiguous."""
    pool = [d for d in seed_digits if d != target_digit]
    digits = []
    pos_from_left = length - 1 - target_idx
    p_idx = 0
    for i in range(length):
        if i == pos_from_left:
            digits.append(target_digit)
        else:
            d = pool[p_idx % len(pool)]
            p_idx += 1
            if i == 0 and d == 0:
                d = 9
            digits.append(d)
    val = "".join(str(x) for x in digits)
    if val == str(avoid_num):
        # Swap two non-target digits cleanly
        digits[-1] = (digits[-1] + 2) % 10 or 7
        val = "".join(str(x) for x in digits)
    return val


def _describe_places(num_str):
    """Return right-to-left place breakdown for a positive integer string."""
    rev = num_str[::-1]
    items = []
    expanded = []
    for i, ch in enumerate(rev):
        canon = PLACE_DEFS[i][1] if i < len(PLACE_DEFS) else f"10^{i}"
        short = canon[:-3] if canon.endswith("lar") else canon
        pow10 = 10 ** i
        items.append((i + 1, short, ch, pow10))
        expanded.append(f"{ch}·{pow10}")
    visual = " | ".join(f"{ch} ({sh}, {pos}-o'rin)" for pos, sh, ch, _ in items)
    expanded_str = " + ".join(reversed(expanded))
    spoken = ", ".join(
        f"o'ngdan {ORDINAL_WORDS.get(pos, f'{pos}-oʻrin')} {ch} — bu {sh} xonasi"
        for pos, sh, ch, _ in items
    )
    return items, visual, expanded_str, spoken


# ==============================================================================
# 1. PLACE VALUE & NATURAL NUMBERS SOLVER
# ==============================================================================
def _solve_place_value(q, q_norm, user_ans, correct_ans, subject, lesson):
    place_info = _find_place_info(q_norm)
    m_num = re.search(
        r"\b(\d{2,9})\s*(?:soni(?:da|dagi|ning)?|da|dagi|ning)?\s*(?:.*?(?:raqam|xonasi|xona|soni|nechta|qaysi))",
        q_norm,
        re.I,
    )
    if not (place_info and m_num):
        m_num = re.search(
            r"(?:birlik|o'nlik|onlik|yuzlik|minglik).*?\b(\d{2,9})\b",
            q_norm,
            re.I,
        )
    if place_info and m_num:
        num_str = m_num.group(1)
        idx, canon, label, pow10 = place_info
        rev = num_str[::-1]
        digit_at_idx = rev[idx] if idx < len(rev) else "0"
        total_units_count = str(int(num_str) // (10 ** idx))
        ask_total_units = bool(re.search(rf"{re.escape(canon.split()[-1])}\s+soni\b", q_norm, re.I)) and not re.search(r"raqam|xonasi", q_norm, re.I)

        use_total = False
        if ask_total_units and correct_ans and _norm(correct_ans) == total_units_count and total_units_count != digit_at_idx:
            use_total = True

        ans_val = total_units_count if use_total else digit_at_idx
        target_pos = idx + 1
        ord_word = ORDINAL_WORDS.get(target_pos, f"{target_pos}-o'rin")
        short_place = canon[:-3] if canon.endswith("lar") else canon

        items, visual_rtl, expanded_str, spoken_rtl = _describe_places(num_str)

        if use_total:
            rule_line = f"{num_str} ichida jami {total_units_count} ta to'liq {short_place} ({10**idx}) bor"
            step1_speech = (
                f"Assalomu alaykum! Keling, «{num_str}» sonida jami nechta to'liq {short_place} borligini juda oddiy qilib tushunib olamiz. "
                f"Biror sonda jami nechta {short_place} borligini topish uchun shu sonni {10**idx} ga bo'lish va butun qismini olish kifoya!"
            )
            ex1 = str(int(num_str) + 230)
            ex1_ans = str(int(ex1) // (10 ** idx))
            ex2 = str(max(100, int(num_str) + 1410))
            ex2_ans = str(int(ex2) // (10 ** idx))
            step2_speech = (
                f"{num_str} ni {10**idx} ga bo'lsak, butun qismi {total_units_count} chiqadi. Demak, bu sonda jami {total_units_count} ta {short_place} bor! "
                f"Endi ikkita o'xshash misol ko'ramiz: {ex1} sonida {10**idx} ga bo'lsak jami {ex1_ans} ta {short_place}, {ex2} sonida esa {ex2_ans} ta {short_place} bo'ladi."
            )
            step2_lines = [
                {"label": "Asosiy yechim:", "text": f"{num_str} ÷ {10**idx} = {total_units_count} ta to'liq {short_place}", "highlight": True},
                {"label": "1-o'xshash misol:", "text": f"{ex1} → jami {ex1_ans} ta {short_place} ({ex1} ÷ {10**idx})"},
                {"label": "2-o'xshash misol:", "text": f"{ex2} → jami {ex2_ans} ta {short_place} ({ex2} ÷ {10**idx})"},
                {"label": "To'g'ri natija:", "text": f"{ans_val} ✅", "type": "result"},
            ]
            step3_check = f"{total_units_count} × {10**idx} = {int(total_units_count)*(10**idx)} (≤ {num_str}) ✅"
            prompt_facts = (
                f"Savol: {num_str} sonida jami {canon} soni.\n"
                f"To'liq bo'linma: {num_str} // {10**idx} = {total_units_count}.\n"
                f"O'xshash misollar: {ex1} -> {ex1_ans}; {ex2} -> {ex2_ans}."
            )
        else:
            rule_line = f"O'ngdan sanaymiz: 1-birlik, 2-o'nlik, 3-yuzlik, 4-minglik. {short_place.capitalize()} = o'ngdan {target_pos}-o'rin!"
            step1_speech = (
                f"Assalomu alaykum! Bugun natural sonlarning xona birliklarini juda oson va aniq qilib o'rganamiz. "
                f"Yodda tuting: har qanday sonda xonalar doim o'ng tomondan chapga qarab sanaladi — "
                f"1-o'rin birliklar, 2-o'rin o'nliklar, 3-o'rin yuzliklar, 4-o'rin esa mingliklar xonasidir! "
                f"Bizdan «{num_str}» sonidagi {canon} raqamini, ya'ni o'ngdan aynan {ord_word}dagi raqamni topish so'ralgan."
            )

            L = max(len(num_str), idx + 1)
            ex1_d = 7 if digit_at_idx != "7" else 8
            ex2_d = 4 if digit_at_idx != "4" else 6
            ex1 = _unique_digit_sample(L, num_str, idx, ex1_d, [3, 2, 1, 5, 9, 6, 8])
            ex2 = _unique_digit_sample(L, num_str, idx, ex2_d, [0, 9, 8, 5, 2, 1, 3])
            _, ex1_vis, ex1_exp, _ = _describe_places(ex1)
            _, ex2_vis, ex2_exp, _ = _describe_places(ex2)

            step2_speech = (
                f"Endi «{num_str}» sonini o'ngdan chapga sanaymiz: {spoken_rtl}. "
                f"Demak, bu sonning {canon} xonasi aniq {ans_val} ga teng — to'g'ri javob: {ans_val}! "
                f"Yozma yoyilmasi: {num_str} = {expanded_str}. "
                f"Tekshirish uchun 2 ta o'xshash misol: {ex1} sonida {short_place} raqami {ex1_d}; "
                f"{ex2} sonida esa {short_place} raqami {ex2_d}. Shunday qilib, aniq javob — {ans_val}!"
            )
            step2_lines = [
                {"label": "O'ngdan sanash:", "text": visual_rtl, "highlight": True},
                {"label": "Xona yoyilmasi:", "text": f"{num_str} = {expanded_str} → {short_place} = {ans_val}"},
                {"label": "1-o'xshash misol:", "text": f"{ex1} → {short_place} = {ex1_d}"},
                {"label": "2-o'xshash misol:", "text": f"{ex2} → {short_place} = {ex2_d}"},
                {"label": "To'g'ri natija:", "text": f"{ans_val} ✅", "type": "result"},
            ]
            step3_check = f"O'ngdan {target_pos}-o'rin ({label}) = {ans_val} | {num_str} = {expanded_str} ✅"
            prompt_facts = (
                f"MAJBURIY ANIQ HISOB (Python tekshiruvi — raqamlarni ZINHOR o'zgartirma!):\n"
                f"- Son: {num_str}. So'ralgan xona: {canon} = O'NGDAN {target_pos}-o'rin ({ord_word}).\n"
                f"- O'ngdan chapga xonalar: {spoken_rtl}.\n"
                f"- Yoyilma: {num_str} = {expanded_str}.\n"
                f"- Aniq javob: {ans_val}.\n"
                f"- Tasdiqlangan 1-o'xshash misol: {ex1} -> {short_place} = {ex1_d} (o'ngdan {target_pos}-o'rin).\n"
                f"- Tasdiqlangan 2-o'xshash misol: {ex2} -> {short_place} = {ex2_d} (o'ngdan {target_pos}-o'rin)."
            )

        why_wrong = (
            f"«{user_ans}» raqami boshqa xonaga tegishli — {canon} xonasi har doim o'ngdan {target_pos}-o'rinda joylashadi, u yerda esa {ans_val} turibdi."
        )
        m_speech, m_lines, res_box, step3_sub = _mistake_intro(user_ans, ans_val, why_wrong)
        step3_speech = (
            f"{m_speech}"
            f"Tekshiramiz: {step3_check.replace(' ✅', '')}. "
            f"Har qanday natural sonda avval o'ng chekkadan boshlab 1-birlik, 2-o'nlik, 3-yuzlik, 4-minglik deb sanasangiz hech qachon adashmaysiz! "
            f"Demak, to'g'ri javob — {ans_val}!"
        )
        step3_lines = m_lines + [
            {"label": "Tekshirish:", "text": step3_check},
            {"label": "Belgilash kerak:" if user_ans else "Yakuniy javob:", "text": f"✅ {ans_val}", "type": "result"},
        ]
        return _build_3step_plan(
            question=q,
            title=f"{lesson}: Xona birliklari ({num_str})",
            subject=subject,
            step1_lines=[
                {"label": "Savol:", "text": q, "highlight": True},
                {"label": "Oltin qoida:", "text": rule_line, "highlight": True},
                {"label": "Berilgan son:", "text": f"{num_str} ({len(num_str)} xonali son)"},
            ],
            step1_speech=step1_speech,
            step1_sub=rule_line,
            step2_lines=step2_lines,
            step2_speech=step2_speech,
            step2_sub=f"{num_str} da {canon} = {ans_val} | {ex1} -> {ex1_d if not use_total else ex1_ans}",
            step3_lines=step3_lines,
            step3_speech=step3_speech,
            step3_sub=step3_sub,
            result_box=res_box,
            verified_answer=ans_val,
            kind="place_value",
            prompt_facts=prompt_facts,
            verify_meta={
                "num_str": num_str,
                "target_pos": target_pos,
                "target_canon": canon,
                "target_short": short_place,
                "expected_digit": ans_val,
                "use_total": use_total,
            },
        )

    # Zero count in a number: "1000 sonida nechta nol bor?"
    m_zero = re.search(r"\b(\d+)\s+soni\w*\s+nechta\s+nol\s+bor", q_norm, re.I)
    if m_zero:
        num_str = m_zero.group(1)
        z_cnt = num_str.count("0")
        ex1, ex2 = "100", "50000"
        ex1_z, ex2_z = ex1.count("0"), ex2.count("0")
        why_wrong = f"«{user_ans}» xato, chunki «{num_str}» yozuvidagi faqat 0 raqamlarini bittalab sanash kerak (jami {z_cnt} ta)."
        m_speech, m_lines, res_box, step3_sub = _mistake_intro(user_ans, str(z_cnt), why_wrong)
        prompt_facts = f"Son: {num_str}, tarkibidagi nol raqamlari soni: {z_cnt}. O'xshash misollar: {ex1} -> {ex1_z} ta, {ex2} -> {ex2_z} ta."
        return _build_3step_plan(
            question=q,
            title=f"{lesson}: Sondagi nollar soni",
            subject=subject,
            step1_lines=[
                {"label": "Savol:", "text": q, "highlight": True},
                {"label": "Qoida:", "text": "Sondagi har bir '0' raqamini chapdan o'ngga sanaymiz", "highlight": True},
            ],
            step1_speech=f"Assalomu alaykum! Keling, «{num_str}» sonida nechta nol raqami borligini bittalab sanab chiqamiz. Sonda qancha nol yozilgan bo'lsa, hammasini birma-bir sanash kerak.",
            step1_sub=f"{num_str} yozuvidagi 0 raqamlarini sanash",
            step2_lines=[
                {"label": "Raqamlar:", "text": f"{num_str} → raqamlari: {' - '.join(num_str)} ({z_cnt} ta nol)", "highlight": True},
                {"label": "1-o'xshash misol:", "text": f"{ex1} sonida {ex1_z} ta nol bor"},
                {"label": "2-o'xshash misol:", "text": f"{ex2} sonida {ex2_z} ta nol bor"},
            ],
            step2_speech=f"«{num_str}» sonining raqamlari: {', '.join(num_str)}. Sanasak, aynan {z_cnt} ta nol bor! O'xshash misollar: {ex1} sonida {ex1_z} ta nol, {ex2} sonida esa {ex2_z} ta nol bor.",
            step2_sub=f"{num_str} da {z_cnt} ta nol",
            step3_lines=m_lines + [
                {"label": "Tekshirish:", "text": f"{num_str} tarkibida 0 raqami {z_cnt} marta qatnashgan ✅"},
                {"label": "Belgilash kerak:" if user_ans else "Natija:", "text": f"✅ {z_cnt}", "type": "result"},
            ],
            step3_speech=f"{m_speech}Tekshirib ko'rsak, {num_str} yozuvida haqiqatan {z_cnt} ta nol mavjud. To'g'ri javob — {z_cnt}!",
            step3_sub=step3_sub,
            result_box=res_box,
            verified_answer=str(z_cnt),
            kind="zero_count",
            prompt_facts=prompt_facts,
        )

    # Rounding: "3476 ni yuzliklarga yaxlitlang"
    m_round = re.search(r"\b(\d+)\s*(?:ni|sonini)?\s*(o'nlik|onlik|yuzlik|minglik)(?:larga|gacha)?\s*yaxlit", q_norm, re.I)
    if m_round:
        n = int(m_round.group(1))
        place_w = m_round.group(2).lower()
        step_unit = 10 if "nlik" in place_w else 100 if "yuz" in place_w else 1000
        next_digit = (n // (step_unit // 10)) % 10
        rounded = ((n // step_unit) + (1 if next_digit >= 5 else 0)) * step_unit
        action_desc = f"{next_digit} ≥ 5 bo'lgani uchun 1 qo'shiladi" if next_digit >= 5 else f"{next_digit} < 5 bo'lgani uchun o'zgarmaydi"
        ex1 = n + 100 + (step_unit // 2)
        ex1_r = ((ex1 // step_unit) + (1 if ((ex1 // (step_unit // 10)) % 10) >= 5 else 0)) * step_unit
        ex2 = max(step_unit, n - (step_unit // 5))
        ex2_r = ((ex2 // step_unit) + (1 if ((ex2 // (step_unit // 10)) % 10) >= 5 else 0)) * step_unit
        why_wrong = f"Yaxlitlashda ko'rsatilgan xonadan o'ngdagi raqam ({next_digit}) tekshiriladi: {action_desc}."
        m_speech, m_lines, res_box, step3_sub = _mistake_intro(user_ans, str(rounded), why_wrong)
        prompt_facts = (
            f"Son: {n}, yaxlitlash xonasi: {place_w} ({step_unit}), keyingi raqam: {next_digit} ({action_desc}), javob: {rounded}.\n"
            f"O'xshash misollar: {ex1} -> {ex1_r}; {ex2} -> {ex2_r}."
        )
        return _build_3step_plan(
            question=q,
            title=f"{n}: {place_w.capitalize()}larga yaxlitlash",
            subject=subject,
            step1_lines=[
                {"label": "Savol:", "text": q, "highlight": True},
                {"label": "Yaxlitlash qoidasi:", "text": "Keyingi raqam 0..4 bo'lsa o'zgarmaydi; 5..9 bo'lsa +1 ortadi!", "highlight": True},
            ],
            step1_speech=(
                f"Assalomu alaykum! Sonni {place_w}larga yaxlitlash uchun undan o'ngda turgan keyingi raqamga qaraymiz: "
                f"agar u 5, 6, 7, 8 yoki 9 bo'lsa oldingi xonani 1 taga oshiramiz; 0, 1, 2, 3 yoki 4 bo'lsa o'z holida qoldiramiz, qolgan raqamlar 0 bo'ladi."
            ),
            step1_sub=f"Yaxlitlash xonasi: {place_w} ({step_unit})",
            step2_lines=[
                {"label": "Tekshiruv raqami:", "text": f"Keyingi raqam = {next_digit} → {action_desc}", "highlight": True},
                {"label": "Asosiy yechim:", "text": f"{n} ≈ {rounded}", "type": "result"},
                {"label": "1-o'xshash misol:", "text": f"{ex1} ≈ {ex1_r}"},
                {"label": "2-o'xshash misol:", "text": f"{ex2} ≈ {ex2_r}"},
            ],
            step2_speech=(
                f"{n} sonida kerakli xonadan keyingi raqam {next_digit} ga teng — {action_desc}, o'ng tarafi nollarga aylanadi. Demak, {n} ning yaxlitlangan qiymati {rounded}! "
                f"O'xshash misollar: {ex1} sonini yaxlitlasak {ex1_r}, {ex2} sonini yaxlitlasak {ex2_r} hosil bo'ladi."
            ),
            step2_sub=f"{n} ≈ {rounded}",
            step3_lines=m_lines + [
                {"label": "Tekshirish:", "text": f"{n} soniga eng yaqin {step_unit} lik = {rounded} ✅"},
                {"label": "Belgilash kerak:" if user_ans else "Natija:", "text": f"✅ {rounded}", "type": "result"},
            ],
            step3_speech=f"{m_speech}Tekshirsak, {n} ga eng yaqin {place_w} soni {rounded} dir. To'g'ri javob — {rounded}!",
            step3_sub=step3_sub,
            result_box=res_box,
            verified_answer=str(rounded),
            kind="rounding",
            prompt_facts=prompt_facts,
        )

    return None


# ==============================================================================
# 2. PERCENTAGES, GCD/LCM, DISTANCE, GEOMETRY
# ==============================================================================
def _solve_percent_gcd_geom(q, q_norm, user_ans, correct_ans, subject, lesson):
    # A. Distance on number line: A(x) va B(y)
    m_dist = re.search(
        r"([A-Za-z])\s*\(\s*(-?\d+(?:[.,]\d+)?)\s*\).*?([A-Za-z])\s*\(\s*(-?\d+(?:[.,]\d+)?)\s*\).*?masofa",
        q_norm,
        re.I,
    ) or re.search(
        r"masofa.*?([A-Za-z])\s*\(\s*(-?\d+(?:[.,]\d+)?)\s*\).*?([A-Za-z])\s*\(\s*(-?\d+(?:[.,]\d+)?)\s*\)",
        q_norm,
        re.I,
    )
    if m_dist:
        p1, v1s, p2, v2s = m_dist.group(1).upper(), m_dist.group(2), m_dist.group(3).upper(), m_dist.group(4)
        v1 = Fraction(v1s.replace(",", "."))
        v2 = Fraction(v2s.replace(",", "."))
        big, small = max(v1, v2), min(v1, v2)
        dist = big - small
        d_str = _fmt_num_plain(dist)
        ex1_a, ex1_b = 2, 9
        ex2_a, ex2_b = -3, 5
        why_wrong = f"Masofa koordinataning o'zi emas, ikki nuqta orasidagi qadamlar soni: { _fmt_num_plain(big) } - ({ _fmt_num_plain(small) }) = {d_str}."
        m_speech, m_lines, res_box, step3_sub = _mistake_intro(user_ans, correct_ans or d_str, why_wrong)
        prompt_facts = (
            f"Nuqtalar: {p1}({_fmt_num_plain(v1)}), {p2}({_fmt_num_plain(v2)}). "
            f"Formula: d = |{p2} - {p1}| = {_fmt_num_plain(big)} - ({_fmt_num_plain(small)}) = {d_str}. "
            f"O'xshash misollar: C(2) va D(9) -> 7; M(-3) va N(5) -> 8."
        )
        return _build_3step_plan(
            question=q,
            title=f"{lesson}: Sonlar nurida masofa",
            subject=subject,
            step1_lines=[
                {"label": "Berilgan:", "text": f"{p1}({_fmt_num_plain(v1)}) va {p2}({_fmt_num_plain(v2)})"},
                {"label": "Formula:", "text": f"d = |{p2} - {p1}| = Katta koordinata - Kichik koordinata", "highlight": True},
            ],
            step1_speech=(
                f"Assalomu alaykum! Sonlar nurida ikki nuqta orasidagi masofani topish uchun doim katta koordinatadan kichik koordinatani ayiramiz. "
                f"Masofa hech qachon manfiy bo'lmaydi! Bizda {p1} nuqta {_fmt_num_plain(v1)} da, {p2} nuqta esa {_fmt_num_plain(v2)} da joylashgan."
            ),
            step1_sub=f"d = |{p2} - {p1}| = {_fmt_num_plain(big)} - ({_fmt_num_plain(small)})",
            step2_lines=[
                {"label": "Asosiy yechim:", "text": f"d = {_fmt_num_plain(big)} - ({_fmt_num_plain(small)}) = {d_str} birlik", "highlight": True},
                {"label": "1-o'xshash misol:", "text": f"C({ex1_a}) va D({ex1_b}) → {ex1_b} - {ex1_a} = {ex1_b - ex1_a}"},
                {"label": "2-o'xshash misol:", "text": f"M({ex2_a}) va N({ex2_b}) → {ex2_b} - ({ex2_a}) = {ex2_b - ex2_a}"},
            ],
            step2_speech=(
                f"Hisoblaymiz: {_fmt_num_plain(big)} dan {_fmt_num_plain(small)} ni ayirsak, {d_str} birlik masofa hosil bo'ladi. "
                f"O'xshash misollar: C(2) va D(9) orasida 9 minus 2 teng 7 birlik bor; manfiy sonlar uchun M(-3) va N(5) orasida 5 minus (-3) teng 8 birlik bor!"
            ),
            step2_sub=f"d = {d_str} birlik",
            step3_lines=m_lines + [
                {"label": "Tekshirish:", "text": f"{_fmt_num_plain(small)} + {d_str} = {_fmt_num_plain(big)} ✅"},
                {"label": "Belgilash kerak:" if user_ans else "Natija:", "text": f"✅ {correct_ans or d_str}", "type": "result"},
            ],
            step3_speech=f"{m_speech}Tekshiramiz: {_fmt_num_plain(small)} ga {d_str} ni qo'shsak {_fmt_num_plain(big)} chiqadi. Demak, to'g'ri javob — {correct_ans or d_str}!",
            step3_sub=step3_sub,
            result_box=res_box,
            verified_answer=d_str,
            kind="number_line_dist",
            prompt_facts=prompt_facts,
        )

    # B. Percentage of number: "A ning P% / P foizi"
    m_pct = re.search(r"(\d+(?:[.,]\d+)?)\s*(?:ning|dan|sonining)\s*(\d+(?:[.,]\d+)?)\s*(?:%|foiz)", q_norm, re.I)
    if m_pct and not re.search(r"teng|osh|kamay|chegirma", q_norm, re.I):
        a = Fraction(m_pct.group(1).replace(",", "."))
        p = Fraction(m_pct.group(2).replace(",", "."))
        res = a * p / 100
        a_s, p_s, r_s = _fmt_num_plain(a), _fmt_num_plain(p), _fmt_num_plain(res)
        ex1_a, ex1_p = 200, 15
        ex2_a, ex2_p = 80, 25
        why_wrong = f"{a_s} ning {p_s}% ini topish uchun ({a_s} × {p_s}) ÷ 100 hisoblanadi, natija {r_s} bo'ladi."
        m_speech, m_lines, res_box, step3_sub = _mistake_intro(user_ans, correct_ans or r_s, why_wrong)
        prompt_facts = (
            f"{a_s} ning {p_s}% i = ({a_s} * {p_s}) / 100 = {r_s}. "
            f"O'xshash misollar: 200 ning 15% = 30; 80 ning 25% = 20."
        )
        return _build_3step_plan(
            question=q,
            title=f"{a_s} ning {p_s}% foizini topish",
            subject=subject,
            step1_lines=[
                {"label": "Berilgan:", "text": f"Butun son A = {a_s}, Foiz P = {p_s}%"},
                {"label": "Formula:", "text": f"Natija = ({a_s} × {p_s}) ÷ 100", "highlight": True},
            ],
            step1_speech=(
                f"Assalomu alaykum! Foiz degani yuzdan bir ulush degani, ya'ni 1% = 1/100 qism. "
                f"Sonning foizini topish uchun sonni berilgan foizga ko'paytirib, 100 ga bo'lamiz!"
            ),
            step1_sub=f"1% = 1/100 → ({a_s} × {p_s}) ÷ 100",
            step2_lines=[
                {"label": "Asosiy yechim:", "text": f"({a_s} × {p_s}) ÷ 100 = {_fmt_num_plain(a * p)} ÷ 100 = {r_s}", "highlight": True},
                {"label": "1-o'xshash misol:", "text": f"{ex1_a} ning {ex1_p}% = ({ex1_a}×{ex1_p})÷100 = 30"},
                {"label": "2-o'xshash misol:", "text": f"{ex2_a} ning {ex2_p}% = ({ex2_a}×{ex2_p})÷100 = 20"},
            ],
            step2_speech=(
                f"Hisoblaymiz: {a_s} ni {p_s} ga ko'paytirsak {_fmt_num_plain(a * p)}, endi 100 ga bo'lsak aniq {r_s} chiqadi! "
                f"O'xshash misollar: 200 ning 15 foizi (200×15)÷100 = 30; 80 ning 25 foizi esa 80 ning choragi, ya'ni 20 ga teng."
            ),
            step2_sub=f"{a_s} ning {p_s}% = {r_s}",
            step3_lines=m_lines + [
                {"label": "Tekshirish:", "text": f"{r_s} ÷ {a_s} × 100% = {p_s}% ✅"},
                {"label": "Belgilash kerak:" if user_ans else "Natija:", "text": f"✅ {correct_ans or r_s}", "type": "result"},
            ],
            step3_speech=f"{m_speech}Tekshiramiz: {r_s} soni {a_s} ning rostdan ham {p_s} foizini tashkil qiladi. Javob — {correct_ans or r_s}!",
            step3_sub=step3_sub,
            result_box=res_box,
            verified_answer=r_s,
            kind="percentage",
            prompt_facts=prompt_facts,
        )

    # C. EKUB / EKUK
    m_gcd = re.search(r"\b(EKUB|EKUK)\s*\(\s*(\d+)\s*[,;va\s]+\s*(\d+)\s*\)|(\d+)\s+va\s+(\d+)\s+ning\s+(EKUB|EKUK)", q_norm, re.I)
    if m_gcd:
        if m_gcd.group(1):
            kind_k, a_i, b_i = m_gcd.group(1).upper(), int(m_gcd.group(2)), int(m_gcd.group(3))
        else:
            kind_k, a_i, b_i = m_gcd.group(6).upper(), int(m_gcd.group(4)), int(m_gcd.group(5))
        if a_i > 0 and b_i > 0:
            val = math.gcd(a_i, b_i) if kind_k == "EKUB" else (a_i * b_i) // math.gcd(a_i, b_i)
            rule_txt = "Umumiy eng katta bo'luvchi — ikkala son ham qoldiqsiz bo'linadigan eng katta son" if kind_k == "EKUB" else "Eng kichik umumiy karrali — ikkala songa ham qoldiqsiz bo'linadigan eng kichik son"
            ex1 = (12, 18)
            ex1_v = math.gcd(*ex1) if kind_k == "EKUB" else (ex1[0] * ex1[1]) // math.gcd(*ex1)
            ex2 = (15, 20)
            ex2_v = math.gcd(*ex2) if kind_k == "EKUB" else (ex2[0] * ex2[1]) // math.gcd(*ex2)
            why_wrong = f"{kind_k}({a_i}, {b_i}) = {val}, chunki {'ikkalasini boʻluvchi eng katta son' if kind_k=='EKUB' else 'ikkalasiga boʻlinuvchi eng kichik son'} shu."
            m_speech, m_lines, res_box, step3_sub = _mistake_intro(user_ans, str(val), why_wrong)
            prompt_facts = f"{kind_k}({a_i}, {b_i}) = {val}. O'xshash: {kind_k}(12,18)={ex1_v}; {kind_k}(15,20)={ex2_v}."
            return _build_3step_plan(
                question=q,
                title=f"{kind_k}({a_i}, {b_i}) ni topish",
                subject=subject,
                step1_lines=[
                    {"label": "Berilgan:", "text": f"Sonlar: {a_i} va {b_i}"},
                    {"label": "Qoida:", "text": rule_txt, "highlight": True},
                ],
                step1_speech=f"Assalomu alaykum! Keling, {a_i} va {b_i} sonlarining {kind_k} qiymatini topamiz. {rule_txt}.",
                step1_sub=rule_txt,
                step2_lines=[
                    {"label": "Asosiy yechim:", "text": f"{kind_k}({a_i}, {b_i}) = {val}", "highlight": True},
                    {"label": "1-o'xshash misol:", "text": f"{kind_k}(12, 18) = {ex1_v}"},
                    {"label": "2-o'xshash misol:", "text": f"{kind_k}(15, 20) = {ex2_v}"},
                ],
                step2_speech=f"Hisoblasak, {kind_k}({a_i}, {b_i}) = {val} chiqadi. O'xshash misollar: 12 va 18 uchun {ex1_v}; 15 va 20 uchun {ex2_v}.",
                step2_sub=f"{kind_k}({a_i}, {b_i}) = {val}",
                step3_lines=m_lines + [
                    {"label": "Tekshirish:", "text": f"EKUB × EKUK = {a_i} × {b_i} = {a_i * b_i} ✅"},
                    {"label": "Belgilash kerak:" if user_ans else "Natija:", "text": f"✅ {val}", "type": "result"},
                ],
                step3_speech=f"{m_speech}Tekshirish formulasi EKUB ko'paytirilgan EKUK teng a ko'paytirilgan b bilan tasdiqlanadi. Javob — {val}!",
                step3_sub=step3_sub,
                result_box=res_box,
                verified_answer=str(val),
                kind="gcd_lcm",
                prompt_facts=prompt_facts,
            )

    return None


# ==============================================================================
# 3. ALGEBRAIC EQUATIONS & QUADRATICS
# ==============================================================================
def _solve_equation(q, q_norm, user_ans, correct_ans, subject, lesson):
    # Clean equation extraction
    clean_eq = re.sub(r"[?？!！]", "", q_norm)
    clean_eq = re.split(r"(?:→|->|bo'lsa|tenglamani|yeching|toping|yech|x\s*=)", clean_eq, maxsplit=1)[0].strip()

    # A. Quadratic: ax^2 + bx + c = 0
    m_quad = re.match(r"^([+-]?\d*)\s*x\s*\^?\s*2\s*([+-]\s*\d*)\s*x\s*([+-]\s*\d+)\s*=\s*0$", clean_eq, re.I)
    if m_quad:
        def _pc(s):
            s = re.sub(r"\s+", "", s or "")
            return 1 if s in ("", "+") else (-1 if s == "-" else int(s))
        a = _pc(m_quad.group(1))
        b = _pc(m_quad.group(2))
        c = int(re.sub(r"\s+", "", m_quad.group(3)))
        D = b * b - 4 * a * c
        if D >= 0 and a != 0:
            sq = math.isqrt(D)
            if sq * sq == D:
                x1 = Fraction(-b + sq, 2 * a)
                x2 = Fraction(-b - sq, 2 * a)
                x1_s, x2_s = _fmt_num_plain(x1), _fmt_num_plain(x2)
                small_x, big_x = (_fmt_num_plain(min(x1, x2)), _fmt_num_plain(max(x1, x2)))
                final_ans = correct_ans or (f"x₁ = {x1_s}, x₂ = {x2_s}" if x1 != x2 else x1_s)
                if "kichik" in q_norm.lower():
                    target_val = small_x
                elif "katta" in q_norm.lower():
                    target_val = big_x
                else:
                    target_val = final_ans
                prompt_facts = (
                    f"Kvadrat tenglama: {clean_eq}. a={a}, b={b}, c={c}. "
                    f"D = ({b})^2 - 4·({a})·({c}) = {D}, √D = {sq}. Ildizlar: x1={x1_s}, x2={x2_s}. Maqsad javob: {target_val}."
                )
                why_wrong = f"Diskriminant D = {D} va ildizlar x₁ = {x1_s}, x₂ = {x2_s} bo'ladi."
                m_speech, m_lines, res_box, step3_sub = _mistake_intro(user_ans, target_val, why_wrong)
                return _build_3step_plan(
                    question=q,
                    title=f"{clean_eq}: Kvadrat tenglama yechimi",
                    subject=subject,
                    step1_lines=[
                        {"label": "Tenglama:", "text": f"{clean_eq}  (a={a}, b={b}, c={c})"},
                        {"label": "Formula:", "text": "D = b² - 4ac;  x = (-b ± √D) / (2a)", "highlight": True},
                    ],
                    step1_speech=(
                        f"Assalomu alaykum! Keling, {clean_eq} kvadrat tenglamasini diskriminant formulasi bilan juda aniq yechamiz. "
                        f"Avval koeffitsiyentlarni yozamiz: a = {a}, b = {b}, c = {c}. So'ng D = b² - 4ac ni hisoblaymiz."
                    ),
                    step1_sub=f"a={a}, b={b}, c={c}; D = b² - 4ac",
                    step2_lines=[
                        {"label": "Diskriminant:", "text": f"D = ({b})² - 4·({a})·({c}) = {D},  √D = {sq}", "highlight": True},
                        {"label": "Ildizlar:", "text": f"x₁ = {x1_s},  x₂ = {x2_s}", "type": "result"},
                        {"label": "O'xshash misol:", "text": "x² - 5x + 6 = 0 → D=1 → x₁=3, x₂=2"},
                    ],
                    step2_speech=(
                        f"Hisoblaymiz: D = {b*b} - {4*a*c} = {D}, ildiz osti D = {sq}. "
                        f"Formulaga qo'ysak, birinchi ildiz x₁ = {x1_s}, ikkinchi ildiz x₂ = {x2_s} chiqadi. "
                        f"O'xshash misol: x² - 5x + 6 = 0 da D = 25 - 24 = 1, ildizlar esa 3 va 2 dir!"
                    ),
                    step2_sub=f"D={D} | x₁={x1_s}, x₂={x2_s}",
                    step3_lines=m_lines + [
                        {"label": "Vieta tekshiruvi:", "text": f"x₁+x₂ = {_fmt_num_plain(x1+x2)} = {-b}/{a}; x₁·x₂ = {_fmt_num_plain(x1*x2)} = {c}/{a} ✅"},
                        {"label": "Belgilash kerak:" if user_ans else "Natija:", "text": f"✅ {target_val}", "type": "result"},
                    ],
                    step3_speech=f"{m_speech}Vieta teoremasi bilan tekshirsak to'liq to'g'ri chiqadi. To'g'ri javob — {target_val}!",
                    step3_sub=step3_sub,
                    result_box=res_box,
                    verified_answer=target_val,
                    kind="quadratic_eq",
                    prompt_facts=prompt_facts,
                )

    # B. Linear equation: ax + b = cx + d  or  ax + b = c  or  k(x+b)=c
    m_lin = re.match(
        r"^([+-]?\d*)\s*([a-zA-Z])\s*([+-]\s*\d+)?\s*=\s*([+-]?\d*)\s*(?:([a-zA-Z])\s*)?([+-]\s*\d+)?$",
        clean_eq,
    )
    if m_lin:
        v = m_lin.group(2)
        if m_lin.group(5) and m_lin.group(5) != v:
            return None
        def _pcoeff(s):
            s = re.sub(r"\s+", "", s or "")
            return 1 if s in ("", "+") else (-1 if s == "-" else int(s))
        def _pconst(s):
            return int(re.sub(r"\s+", "", s or "0"))
        a = _pcoeff(m_lin.group(1))
        b = _pconst(m_lin.group(3))
        if m_lin.group(5):
            c = _pcoeff(m_lin.group(4))
            d = _pconst(m_lin.group(6))
        else:
            if not m_lin.group(4) and not m_lin.group(6):
                return None
            c = 0
            d = _pconst(m_lin.group(4)) + _pconst(m_lin.group(6))
        net_a = a - c
        net_rhs = d - b
        if net_a != 0:
            ans = Fraction(net_rhs, net_a)
            ans_s = _fmt_num_plain(ans)
            lhs_check = a * ans + b
            ex1_rhs = 3 * 4 + 5
            ex2_rhs = 2 * 5 - 1
            why_wrong = f"Tenglik belgisidan o'tkazishda ishora teskarisiga o'zgaradi; {net_a}{v} = {net_rhs} → {v} = {ans_s}."
            m_speech, m_lines, res_box, step3_sub = _mistake_intro(user_ans, correct_ans or ans_s, why_wrong)
            prompt_facts = (
                f"Tenglama: {clean_eq}. Noma'lumlar chapga, sonlar o'ngga: {net_a}{v} = {net_rhs}, demak {v} = {ans_s}. "
                f"Tekshiruv: chap tomon = {_fmt_num_plain(lhs_check)}. O'xshash misollar: 3x+5=17 -> x=4; 2x-1=9 -> x=5."
            )
            return _build_3step_plan(
                question=q,
                title=f"{clean_eq}: Chiziqli tenglama yechimi",
                subject=subject,
                step1_lines=[
                    {"label": "Berilgan:", "text": clean_eq},
                    {"label": "Qoida:", "text": "Had tenglikning narigi tomoniga teskari ishora bilan o'tadi!", "highlight": True},
                ],
                step1_speech=(
                    f"Assalomu alaykum! Keling, {clean_eq} chiziqli tenglamasini dona-dona qilib yechamiz. "
                    f"Asosiy qoida: tenglikning bir tomonidan ikkinchi tomoniga o'tgan har qanday hadning ishorasi qarama-qarshisiga o'zgaradi!"
                ),
                step1_sub=f"Noma'lumlarni chapga, sonlarni o'ngga yig'amiz",
                step2_lines=[
                    {"label": "Soddalashtirish:", "text": f"{net_a}{v} = {net_rhs}", "highlight": True},
                    {"label": "Asosiy yechim:", "text": f"{v} = {net_rhs} ÷ ({net_a}) = {ans_s}", "type": "result"},
                    {"label": "1-o'xshash misol:", "text": f"3x + 5 = {ex1_rhs} → 3x = 12 → x = 4"},
                    {"label": "2-o'xshash misol:", "text": f"2x - 1 = {ex2_rhs} → 2x = 10 → x = 5"},
                ],
                step2_speech=(
                    f"Soddalashtirsak: {net_a}{v} = {net_rhs} bo'ladi. Endi {net_rhs} ni {net_a} ga bo'lsak, {v} = {ans_s} chiqadi! "
                    f"O'xshash misollar: 3x + 5 = 17 da 3x = 12 ya'ni x = 4; 2x - 1 = 9 da esa 2x = 10 ya'ni x = 5!"
                ),
                step2_sub=f"{v} = {ans_s}",
                step3_lines=m_lines + [
                    {"label": "Tekshirish:", "text": f"{v} = {ans_s} qo'yilsa ikki tomon ham {_fmt_num_plain(lhs_check)} ga teng ✅"},
                    {"label": "Belgilash kerak:" if user_ans else "Natija:", "text": f"✅ {correct_ans or ans_s}", "type": "result"},
                ],
                step3_speech=f"{m_speech}{v} o'rniga {ans_s} qo'yib tekshirsak, tenglikning ikki tomoni ham {_fmt_num_plain(lhs_check)} bo'lib to'g'ri chiqadi. Javob — {correct_ans or ans_s}!",
                step3_sub=step3_sub,
                result_box=res_box,
                verified_answer=ans_s,
                kind="linear_eq",
                prompt_facts=prompt_facts,
            )

    return None


# ==============================================================================
# 4. SAFE AST ARITHMETIC & FRACTIONS EVALUATOR (STEP-BY-STEP)
# ==============================================================================
def _eval_fraction_ast(expr_str):
    """Safely evaluate arithmetic / fraction expression into exact Fraction + trace."""
    norm = expr_str.replace("×", "*").replace("·", "*").replace("÷", "/").replace(":", "/").replace("^", "**")
    norm = norm.replace(",", ".")
    # Handle integer/decimal tokens cleanly as Fractions
    if not re.fullmatch(r"[0-9+\-*/().\s]+", norm):
        return None
    if not re.search(r"[+\-*/]", norm):
        return None
    tree = ast.parse(norm, mode="eval")
    steps_trace = []

    bin_ops = {
        ast.Add: ("+", operator.add),
        ast.Sub: ("-", operator.sub),
        ast.Mult: ("×", operator.mul),
        ast.Div: ("÷", operator.truediv),
        ast.Pow: ("^", operator.pow),
    }

    def _eval_node(node):
        if isinstance(node, ast.Expression):
            return _eval_node(node.body)
        if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):
            return Fraction(str(node.value))
        if isinstance(node, ast.UnaryOp):
            v = _eval_node(node.operand)
            if isinstance(node.op, ast.USub):
                return -v
            if isinstance(node.op, ast.UAdd):
                return v
            raise ValueError("Unsupported unary op")
        if isinstance(node, ast.BinOp):
            op_type = type(node.op)
            if op_type not in bin_ops:
                raise ValueError("Unsupported bin op")
            sym, fn = bin_ops[op_type]
            lval = _eval_node(node.left)
            rval = _eval_node(node.right)
            if op_type is ast.Div and rval == 0:
                raise ZeroDivisionError("Division by zero")
            if op_type is ast.Pow:
                if rval.denominator != 1 or abs(rval.numerator) > 20:
                    raise ValueError("Exponent too large")
                res = lval ** rval.numerator
            else:
                res = fn(lval, rval)
            steps_trace.append(f"{_fmt_num_plain(lval)} {sym} {_fmt_num_plain(rval)} = {_fmt_num_plain(res)}")
            return res
        raise ValueError("Unsupported AST node")

    val = _eval_node(tree)
    return val, steps_trace


def _solve_arithmetic(q, q_norm, user_ans, correct_ans, subject, lesson):
    clean = re.sub(r"[?？!！]", "", q_norm)
    clean = re.sub(r"=\s*$", "", clean).strip()
    try:
        res_pair = _eval_fraction_ast(clean)
    except Exception:
        return None
    if not res_pair:
        return None
    val, trace = res_pair
    ans_s = _fmt_num_plain(val)
    ans_rich = _fmt_frac(val)
    steps_txt = "; ".join(f"{i+1}-amal: {t}" for i, t in enumerate(trace))
    why_wrong = f"Amallar tartibi: avval qavs va daraja, so'ng × va ÷, oxirida + va - bajariladi → {ans_s}."
    m_speech, m_lines, res_box, step3_sub = _mistake_intro(user_ans, correct_ans or ans_s, why_wrong)
    prompt_facts = f"Ifoda: {clean}. Bosqichlar: {steps_txt}. Aniq javob: {ans_rich}."
    step2_lines = [{"label": f"{i+1}-amal:", "text": t, "highlight": True} for i, t in enumerate(trace[:3])]
    step2_lines.append({"label": "To'g'ri natija:", "text": f"{ans_rich} ✅", "type": "result"})
    return _build_3step_plan(
        question=q,
        title=f"{clean}: Aniq hisoblash",
        subject=subject,
        step1_lines=[
            {"label": "Ifoda:", "text": clean, "highlight": True},
            {"label": "Amallar tartibi:", "text": "1) Qavslar  2) Ko'paytirish/Bo'lish  3) Qo'shish/Ayirish", "highlight": True},
        ],
        step1_speech=(
            f"Assalomu alaykum! Keling, «{clean}» ifodasini amallar tartibiga qat'iy rioya qilib hisoblaymiz. "
            f"Avval qavslar, keyin ko'paytirish va bo'lish, oxirida qo'shish va ayirish chapdan o'ngga bajariladi."
        ),
        step1_sub=f"Ifoda: {clean}",
        step2_lines=step2_lines,
        step2_speech=f"Hisoblaymiz: {steps_txt.replace(';', '.')}. Shunda natija {ans_s} ga teng bo'ladi!",
        step2_sub=f"{clean} = {ans_s}",
        step3_lines=m_lines + [
            {"label": "Tekshirish:", "text": f"Amallar tartibi to'liq tekshirildi: {clean} = {ans_s} ✅"},
            {"label": "Belgilash kerak:" if user_ans else "Natija:", "text": f"✅ {correct_ans or ans_s}", "type": "result"},
        ],
        step3_speech=f"{m_speech}Har bir qadamni qayta tekshirsak, yakuniy javob aniq {ans_s} chiqadi!",
        step3_sub=step3_sub,
        result_box=res_box,
        verified_answer=ans_s,
        kind="arithmetic",
        prompt_facts=prompt_facts,
    )


# ==============================================================================
# 4B. CONSECUTIVE NATURAL NUMBERS, SEQUENCES & N-DIGIT NUMBERS
# ==============================================================================
def _solve_natural_sequences(q, q_norm, user_ans, correct_ans, subject, lesson):
    low = q_norm.lower()

    # 1. "5 ta ketma-ket natural sonning eng kichigi 12 bo'lsa, eng kattasi nechchi?"
    m_consec = re.search(
        r"(\d+)\s*ta\s*ketma-ket\s*(?:natural\s*)?son(?:ning|dan)?.*?(eng\s*kichig?i|kichigi|eng\s*kattasi|kattasi)\s*(\d+)\s*bo['`’ʻʼ]?lsa.*?(eng\s*kattasi|kattasi|eng\s*kichig?i|kichigi)",
        low,
    )
    if m_consec:
        cnt = int(m_consec.group(1))
        given_role = m_consec.group(2)
        given_val = int(m_consec.group(3))
        ask_role = m_consec.group(4)
        if 2 <= cnt <= 100 and ("kichik" in given_role or "kichig" in given_role) and "katta" in ask_role:
            jumps = cnt - 1
            ans = given_val + jumps
            seq_list = list(range(given_val, ans + 1)) if cnt <= 10 else [given_val, given_val + 1, "...", ans - 1, ans]
            seq_disp = ", ".join(str(x) for x in seq_list)
            seq_tts = "; ".join(str(x) for x in seq_list)
            ex1_n, ex1_s = max(2, cnt - 1), 7
            ex1_e = ex1_s + (ex1_n - 1)
            ex2_n, ex2_s = cnt + 1, 20
            ex2_e = ex2_s + (ex2_n - 1)
            trap_wrong = given_val + cnt
            why_wrong = (
                f"Ko'pchilik {given_val} + {cnt} = {trap_wrong} deb adashadi, lekin {given_val} dan {trap_wrong} gacha sanasak {cnt + 1} ta son chiqadi. "
                f"1-son {given_val} allaqachon berilgani uchun yana faqat {cnt} − 1 = {jumps} qadam qo'shiladi: {given_val} + {jumps} = {ans}."
            )
            m_speech, m_lines, res_box, step3_sub = _mistake_intro(user_ans, correct_ans or str(ans), why_wrong)
            prompt_facts = (
                f"Savol: {cnt} ta ketma-ket natural son, eng kichigi = {given_val}.\n"
                f"Qator: {seq_disp}. Qadamlar soni: {cnt} - 1 = {jumps}. Javob: {given_val} + {jumps} = {ans}.\n"
                f"O'xshash 1: {ex1_n} ta ketma-ket, eng kichigi {ex1_s} -> {ex1_s} + ({ex1_n}-1) = {ex1_e}.\n"
                f"O'xshash 2: {ex2_n} ta ketma-ket, eng kichigi {ex2_s} -> {ex2_s} + ({ex2_n}-1) = {ex2_e}."
            )
            return _build_3step_plan(
                question=q,
                title=f"{lesson}: Ketma-ket natural sonlar ({cnt} ta)",
                subject=subject,
                step1_lines=[
                    {"label": "Berilgan:", "text": f"Jami {cnt} ta ketma-ket son, eng kichigi = {given_val}"},
                    {"label": "Nima uchun (n-1)?", "text": f"1-son ({given_val}) bor → yana {cnt} - 1 = {jumps} ta qadam (+1) qo'shiladi", "highlight": True},
                    {"label": "Formula:", "text": f"Eng katta = Eng kichik + ({cnt} - 1) = {given_val} + {jumps}", "highlight": True},
                ],
                step1_speech=(
                    f"Assalomu alaykum! Keling, {cnt} ta ketma-ket natural sondan eng kattasini juda sodda va tushunarli yo'l bilan topamiz. "
                    f"Ketma-ket natural sonlarda har bir keyingi son oldingisidan bir birlikka katta bo'ladi. "
                    f"Diqqat qiling: birinchi son, ya'ni {given_val} allaqachon tayyor! Shuning uchun oxirgi songacha yetib borishga {cnt} ta emas, {cnt} ayiruv 1, ya'ni {jumps} ta qadam qo'shamiz!"
                ),
                step1_sub=f"Eng kichigi {given_val}, yana {cnt}-1={jumps} qadam yuramiz",
                step2_lines=[
                    {"label": "Ketma-ket qator:", "text": f"{seq_disp} (jami {cnt} ta son)", "highlight": True},
                    {"label": "Asosiy hisob:", "text": f"{given_val} + ({cnt} - 1) = {given_val} + {jumps} = {ans}"},
                    {"label": "1-o'xshash misol:", "text": f"{ex1_n} ta son, kichigi {ex1_s} → {ex1_s} + ({ex1_n}-1) = {ex1_e}"},
                    {"label": "2-o'xshash misol:", "text": f"{ex2_n} ta son, kichigi {ex2_s} → {ex2_s} + ({ex2_n}-1) = {ex2_e}"},
                ],
                step2_speech=(
                    f"Endi sonlarni bittalab yozib sanaymiz: {seq_tts}. Ko'rib turganingizdek, jami {cnt} ta son bo'ldi va eng kattasi aniq {ans}! "
                    f"Formula bilan ham xuddi shunday: {given_val} qo'shuv ({cnt} ayiruv 1), teng {given_val} qo'shuv {jumps}, teng {ans}. "
                    f"Endi ikkita o'xshash misol ko'ramiz. Birinchi misol: {ex1_n} ta ketma-ket sonning eng kichigi {ex1_s} bo'lsa, {ex1_s} ga {ex1_n - 1} qo'shamiz, eng kattasi {ex1_e}. "
                    f"Ikkinchi misol: {ex2_n} ta ketma-ket sonning eng kichigi {ex2_s} bo'lsa, {ex2_s} ga {ex2_n - 1} qo'shamiz, eng kattasi {ex2_e}!"
                ),
                step2_sub=f"{seq_disp} → javob {ans}",
                step3_lines=m_lines + [
                    {"label": "Tekshirish:", "text": f"Sanasak ({seq_disp}) → rostdan ham {cnt} ta son, oxirgisi {ans} ✅"},
                    {"label": "Belgilash kerak:" if user_ans else "Yakuniy javob:", "text": f"✅ {correct_ans or ans}", "type": "result"},
                ],
                step3_speech=(
                    f"{m_speech}"
                    f"Qayta sanab tekshirsak ({seq_tts}) — rostdan ham {cnt} ta son chiqadi va oxirgisi {ans} dir. Demak, to'g'ri javob — {correct_ans or ans}!"
                ),
                step3_sub=step3_sub,
                result_box=res_box,
                verified_answer=str(ans),
                kind="consec_natural",
                prompt_facts=prompt_facts,
            )

        if 2 <= cnt <= 100 and "katta" in given_role and ("kichik" in ask_role or "kichig" in ask_role):
            jumps = cnt - 1
            ans = given_val - jumps
            if ans >= 1:
                seq_list = list(range(ans, given_val + 1)) if cnt <= 10 else [ans, ans + 1, "...", given_val - 1, given_val]
                seq_disp = ", ".join(str(x) for x in seq_list)
                seq_tts = "; ".join(str(x) for x in seq_list)
                why_wrong = f"Eng kattasi {given_val} berilgan bo'lsa, {cnt} − 1 = {jumps} qadam orqaga qaytamiz: {given_val} − {jumps} = {ans}."
                m_speech, m_lines, res_box, step3_sub = _mistake_intro(user_ans, correct_ans or str(ans), why_wrong)
                prompt_facts = f"{cnt} ta ketma-ket son, eng kattasi {given_val} -> {given_val} - ({cnt}-1) = {ans}. Qator: {seq_disp}."
                return _build_3step_plan(
                    question=q,
                    title=f"{lesson}: Ketma-ket sonning eng kichigi",
                    subject=subject,
                    step1_lines=[
                        {"label": "Berilgan:", "text": f"Jami {cnt} ta son, eng kattasi = {given_val}"},
                        {"label": "Formula:", "text": f"Eng kichik = Eng katta - ({cnt} - 1) = {given_val} - {jumps}", "highlight": True},
                    ],
                    step1_speech=f"Assalomu alaykum! {cnt} ta ketma-ket natural sonning eng kattasi {given_val} bo'lsa, eng kichigini topish uchun {cnt} ayiruv 1, ya'ni {jumps} ta qadam orqaga qaytamiz.",
                    step1_sub=f"{given_val} - ({cnt}-1)",
                    step2_lines=[
                        {"label": "Ketma-ket qator:", "text": seq_disp, "highlight": True},
                        {"label": "Asosiy hisob:", "text": f"{given_val} - {jumps} = {ans}", "type": "result"},
                        {"label": "1-o'xshash misol:", "text": "4 ta son, kattasi 15 → 15 - 3 = 12"},
                        {"label": "2-o'xshash misol:", "text": "5 ta son, kattasi 30 → 30 - 4 = 26"},
                    ],
                    step2_speech=f"Hisoblaymiz: {given_val} ayiruv {jumps} teng {ans}. Qatorni yozsak: {seq_tts}. O'xshash misollar: 4 ta sondan eng kattasi 15 bo'lsa kichigi 12; 5 ta sondan kattasi 30 bo'lsa kichigi 26!",
                    step2_sub=f"{seq_disp} → eng kichigi {ans}",
                    step3_lines=m_lines + [
                        {"label": "Tekshirish:", "text": f"{ans} + ({cnt}-1) = {given_val} ✅"},
                        {"label": "Belgilash kerak:" if user_ans else "Yakuniy javob:", "text": f"✅ {correct_ans or ans}", "type": "result"},
                    ],
                    step3_speech=f"{m_speech}Tekshiramiz: {ans} ga {jumps} ni qo'shsak yana {given_val} chiqadi. To'g'ri javob — {correct_ans or ans}!",
                    step3_sub=step3_sub,
                    result_box=res_box,
                    verified_answer=str(ans),
                    kind="consec_natural",
                    prompt_facts=prompt_facts,
                )

    # 2. Next/Previous natural number: "99 dan keyin qaysi son keladi" / "999 dan keyingi son"
    m_next = re.search(r"\b(\d+)\s*dan\s*(keyin(?:gi)?|oldin(?:gi)?)\b", low)
    if m_next:
        n = int(m_next.group(1))
        is_next = "keyin" in m_next.group(2)
        ans = n + 1 if is_next else max(0, n - 1)
        op_s = "+" if is_next else "-"
        why_wrong = f"{n} dan {'keyingi' if is_next else 'oldingi'} son har doim 1 birlik {'katta' if is_next else 'kichik'} bo'ladi: {n} {op_s} 1 = {ans}."
        m_speech, m_lines, res_box, step3_sub = _mistake_intro(user_ans, correct_ans or str(ans), why_wrong)
        prompt_facts = f"{n} dan {'keyin' if is_next else 'oldin'} = {n} {op_s} 1 = {ans}. O'xshash: 99 -> 100; 999 -> 1000."
        return _build_3step_plan(
            question=q,
            title=f"{lesson}: {'Keyingi' if is_next else 'Oldingi'} natural son",
            subject=subject,
            step1_lines=[
                {"label": "Berilgan son:", "text": str(n)},
                {"label": "Qoida:", "text": f"Har bir {'keyingi' if is_next else 'oldingi'} natural son {op_s}1 ga farq qiladi", "highlight": True},
            ],
            step1_speech=f"Assalomu alaykum! Natural sonlar qatorida har bir keyingi son oldingisidan 1 taga ortib boradi. Bizga {n} berilgan, demak {'1 qoʻshamiz' if is_next else '1 ayiramiz'}.",
            step1_sub=f"{n} {op_s} 1",
            step2_lines=[
                {"label": "Asosiy yechim:", "text": f"{n} {op_s} 1 = {ans}", "highlight": True},
                {"label": "1-o'xshash misol:", "text": f"99 dan keyingi son: 99 + 1 = 100"},
                {"label": "2-o'xshash misol:", "text": f"999 dan keyingi son: 999 + 1 = 1000"},
            ],
            step2_speech=f"Hisoblaymiz: {n} {op_s} 1 = {ans}. O'xshash misollar: 99 dan keyin 100 keladi; 999 dan keyin esa 1000 keladi!",
            step2_sub=f"{n} {op_s} 1 = {ans}",
            step3_lines=m_lines + [
                {"label": "Tekshirish:", "text": f"{n} va {ans} yonma-yon natural sonlar ✅"},
                {"label": "Belgilash kerak:" if user_ans else "Natija:", "text": f"✅ {ans}", "type": "result"},
            ],
            step3_speech=f"{m_speech}Demak to'g'ri javob — {ans}!",
            step3_sub=step3_sub,
            result_box=res_box,
            verified_answer=str(ans),
            kind="next_prev_natural",
            prompt_facts=prompt_facts,
        )

    return None


# ==============================================================================
# PUBLIC API: ANALYZE & POST-VERIFY
# ==============================================================================
def analyze_problem(question, user_ans="", correct_ans="", options=None, course_name="", lesson_name=""):
    """Analyze a question deterministically with Python before calling or verifying LLM."""
    q = str(question or "").strip()
    if not q:
        return {"matched": False}
    q_norm = _norm(q)
    u_norm = str(user_ans or "").strip()
    c_norm = str(correct_ans or "").strip()
    subject = str(course_name or "Matematika").strip() or "Matematika"
    lesson = str(lesson_name or "Aniq tahlil").strip() or "Aniq tahlil"

    for solver in (_solve_place_value, _solve_natural_sequences, _solve_percent_gcd_geom, _solve_equation, _solve_arithmetic):
        res = solver(q, q_norm, u_norm, c_norm, subject, lesson)
        if res:
            return res

    return {"matched": False}


def _extract_plan_text(plan):
    chunks = [plan.get("title", "")]
    for st in plan.get("steps") or []:
        chunks.append(st.get("stepTitle", ""))
        chunks.append(st.get("speech", ""))
        chunks.append(st.get("subtitle", ""))
        chunks.append(st.get("resultBox", ""))
        for ln in st.get("lines") or []:
            if isinstance(ln, dict):
                chunks.append(f"{ln.get('label', '')} {ln.get('text', '')}")
            else:
                chunks.append(str(ln))
    return _norm(" ".join(chunks))


def verify_or_heal_plan(plan, analysis, expected_correct=""):
    """Verify an LLM-generated plan against Python's deterministic math analysis.

    Catches positional off-by-one hallucinations (e.g., claiming 5 in 5060 is 3rd from right)
    or wrong similar-example calculations (e.g., claiming 7321 -> minglik = 3) in <2ms.
    """
    if not isinstance(plan, dict):
        return plan, {"verified": False, "healed": False}

    # Strip helper field if model returned it
    plan.pop("selfCheck", None)

    if not analysis or not analysis.get("matched"):
        # Even without deterministic solver, ensure final result matches expected_correct if non-empty
        return plan, {"verified": False, "healed": False}

    full_txt = _extract_plan_text(plan)
    low_txt = full_txt.lower()
    kind = analysis.get("kind")
    meta = analysis.get("verify_meta") or {}
    healed_reason = None

    if kind == "place_value":
        target_pos = meta.get("target_pos", 0)
        target_canon = meta.get("target_canon", "")
        target_short = meta.get("target_short", "")
        use_total = meta.get("use_total", False)

        # 1. Catch wrong ordinal position claim (e.g. "o'ngdan uchinchi" when target_pos == 4)
        wrong_pos_words = {
            1: r"(?:o'ngdan\s+(?:ikkinchi|uchinchi|to'rtinchi|2-|3-|4-))",
            2: r"(?:o'ngdan\s+(?:birinchi|uchinchi|to'rtinchi|1-|3-|4-))",
            3: r"(?:o'ngdan\s+(?:birinchi|ikkinchi|to'rtinchi|1-|2-|4-))",
            4: r"(?:o'ngdan\s+(?:birinchi|ikkinchi|uchinchi|1-|2-|3-))",
        }
        right_pos_words = {
            1: r"(?:birinchi|1-)",
            2: r"(?:ikkinchi|2-)",
            3: r"(?:uchinchi|3-)",
            4: r"(?:to'rtinchi|4-)",
        }
        if not use_total and target_pos in wrong_pos_words:
            for sent in re.split(r"[.!?\n]+", low_txt):
                if not (target_short and target_short in sent and re.search(wrong_pos_words[target_pos], sent)):
                    continue
                # Check if any individual clause mixes target_short with wrong ordinal
                clauses = re.split(r"[,;:]+", sent)
                bad_clause = any(
                    target_short in cl and re.search(wrong_pos_words[target_pos], cl) and not re.search(right_pos_words[target_pos], cl)
                    for cl in clauses
                )
                # Or full sentence has NO mention of the correct ordinal near target_short
                missing_right_ordinal = not re.search(right_pos_words[target_pos], sent)
                if bad_clause or missing_right_ordinal:
                    healed_reason = f"Wrong right-to-left position claim in: '{sent.strip()}'"
                    break

        # 2. Catch ANY number -> place = digit mismatch (including AI's similar examples!)
        if not healed_reason and not use_total:
            pat1_grp = re.compile(
                r"\b(\d{2,9})\s*(?:→|->|:|\(|-)?\s*(o'n\s*mingliklar|o'n\s*minglik|yuz\s*mingliklar|yuz\s*minglik|birliklar|birlik|o'nliklar|o'nlik|yuzliklar|yuzlik|mingliklar|minglik)\b\s*(?:xonasi\s*)?(?:raqami\s*)?(?:=|→|->|:|teng|bu)?\s*(\d)\b",
                re.I,
            )
            pat2 = re.compile(
                r"\b(\d{2,9})\s*(?:soni(?:da|dagi|ning)?|da|dagi|ning)\s+(o'n\s*mingliklar|o'n\s*minglik|yuz\s*mingliklar|yuz\s*minglik|birliklar|birlik|o'nliklar|o'nlik|yuzliklar|yuzlik|mingliklar|minglik)\s+(?:xonasi\s*)?(?:raqami\s*)?(?:=|→|->|:|teng|bu)?\s*(\d)\b",
                re.I,
            )
            for pat in (pat1_grp, pat2):
                for m in pat.finditer(low_txt):
                    n_s, p_word, claimed_d = m.group(1), m.group(2).lower(), m.group(3)
                    p_info = _find_place_info(p_word)
                    if p_info:
                        p_idx = p_info[0]
                        rev = n_s[::-1]
                        actual_d = rev[p_idx] if p_idx < len(rev) else "0"
                        if claimed_d != actual_d:
                            healed_reason = f"Math error in example: {n_s} {p_word} is {actual_d}, not {claimed_d}"
                            break
                if healed_reason:
                    break

    # 3. Verify final answer presence against Python verified_answer (and test expected_correct)
    expected = _norm(expected_correct or analysis.get("verified_answer", "")).strip()
    steps = plan.get("steps") or []
    if not healed_reason and expected and steps:
        last_step = steps[-1]
        last_txt = _norm(
            f"{last_step.get('resultBox', '')} {last_step.get('subtitle', '')} {last_step.get('speech', '')}"
        ).lower()
        exp_num = re.search(r"-?\d+(?:[.,/]\d+)?", expected)
        check_tok = exp_num.group(0) if exp_num else expected.lower()
        if check_tok and check_tok not in last_txt:
            healed_reason = f"Final step did not state expected verified answer '{expected}'"

    if healed_reason:
        return analysis["fallback_plan"], {"verified": True, "healed": True, "reason": healed_reason}
    fb = analysis.get("fallback_plan") or {}
    if isinstance(fb, dict):
        if not plan.get("textbook") and fb.get("textbook"):
            plan["textbook"] = fb["textbook"]
        if not plan.get("practice") and fb.get("practice"):
            plan["practice"] = fb["practice"]
    return plan, {"verified": True, "healed": False}


def _handle_request(req):
    action = req.get("action", "analyze")
    if action == "analyze":
        return {
            "id": req.get("id"),
            "ok": True,
            "result": analyze_problem(
                req.get("question", ""),
                req.get("userAns", ""),
                req.get("correctAns", ""),
                req.get("options") or [],
                req.get("courseName", ""),
                req.get("lessonName", ""),
            ),
        }
    if action == "verify":
        fixed_plan, meta = verify_or_heal_plan(
            req.get("plan"),
            req.get("analysis"),
            req.get("expectedCorrect", ""),
        )
        return {"id": req.get("id"), "ok": True, "plan": fixed_plan, "meta": meta}
    return {"id": req.get("id"), "ok": False, "error": f"Unknown action: {action}"}


def _run_worker():
    for raw_line in sys.stdin:
        line = raw_line.strip()
        if not line:
            continue
        req_id = None
        try:
            req = json.loads(line)
            req_id = req.get("id")
            resp = _handle_request(req)
        except Exception as exc:
            resp = {"id": req_id, "ok": False, "error": str(exc)}
        sys.stdout.write(json.dumps(resp, ensure_ascii=False) + "\n")
        sys.stdout.flush()


if __name__ == "__main__":
    if "--worker" in sys.argv:
        _run_worker()
    else:
        payload = json.loads(sys.stdin.read() or "{}")
        sys.stdout.write(json.dumps(_handle_request(payload), ensure_ascii=False))
        sys.stdout.flush()
