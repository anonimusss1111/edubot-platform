"""
Uzbek Speech Text Normalizer for Neural TTS (MadinaNeural & SardorNeural).
Converts raw numbers, decimals, fractions, ordinals, math formulas, units,
chemical formulas, Greek symbols, and isolated variables into crystal-clear
spoken Uzbek text without altering how text is displayed on screen.
"""

import re

_UNITS = ["", "bir", "ikki", "uch", "to'rt", "besh", "olti", "yetti", "sakkiz", "to'qqiz"]
_TENS = ["", "o'n", "yigirma", "o'ttiz", "qirq", "ellik", "oltmish", "yetmish", "sakson", "to'qson"]
_SCALES = [
    "",
    "ming",
    "million",
    "milliard",
    "trillion",
    "kvadrillion",
]

_MONTHS_UZ = {
    1: "yanvar",
    2: "fevral",
    3: "mart",
    4: "aprel",
    5: "may",
    6: "iyun",
    7: "iyul",
    8: "avgust",
    9: "sentabr",
    10: "oktabr",
    11: "noyabr",
    12: "dekabr",
}

_LETTER_NAMES_UZ = {
    "b": "be",
    "c": "se",
    "d": "de",
    "f": "ef",
    "g": "ge",
    "h": "ash",
    "j": "je",
    "k": "ka",
    "l": "el",
    "m": "em",
    "n": "en",
    "p": "pe",
    "q": "ku",
    "r": "er",
    "s": "es",
    "t": "te",
    "v": "ve",
    "w": "dubl-ve",
    "x": "iks",
    "y": "igrek",
    "z": "zet",
}

_CHEM_ELEMENT_NAMES = {
    "H": "ash",
    "C": "se",
    "O": "o",
    "N": "en",
    "S": "es",
    "P": "pe",
    "K": "kaliy",
    "F": "ftor",
    "I": "yod",
    "Cl": "xlor",
    "Na": "natriy",
    "Ca": "kalsiy",
    "Fe": "temir",
    "Cu": "mis",
    "Mg": "magniy",
    "Al": "alyuminiy",
    "Zn": "rux",
    "Ag": "kumush",
    "Au": "oltin",
}

_SUBSCRIPT_MAP = str.maketrans("₀₁₂₃₄₅₆₇₈₉", "0123456789")
_SUPERSCRIPT_MAP = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹", "0123456789")

_GREEK_MAP = {
    "π": " pi ",
    "α": " alfa ",
    "β": " beta ",
    "γ": " gamma ",
    "δ": " delta ",
    "Δ": " delta ",
    "θ": " teta ",
    "λ": " lyambda ",
    "μ": " myu ",
    "σ": " sigma ",
    "φ": " fi ",
    "ω": " omega ",
    "Ω": " om ",
}

_APOSTROPHE_CHARS = "'‘’ʻʼ"
_LETTER_WORD_CHARS = r"A-Za-zÄÖÜäöüßÀ-ÿ"
_GUARD_L = rf"(?<![{_LETTER_WORD_CHARS}0-9{_APOSTROPHE_CHARS}-])"
_GUARD_R = rf"(?![{_LETTER_WORD_CHARS}0-9{_APOSTROPHE_CHARS}-])"


def _three_digits_to_uz(n: int, explicit_one_hundred: bool = False) -> str:
    parts = []
    h = n // 100
    rem = n % 100
    if h > 0:
        if h == 1 and not explicit_one_hundred:
            parts.append("yuz")
        else:
            parts.append(f"{_UNITS[h]} yuz")
    t = rem // 10
    u = rem % 10
    if t > 0:
        parts.append(_TENS[t])
    if u > 0:
        parts.append(_UNITS[u])
    return " ".join(parts)


def num_to_uz(n: int) -> str:
    """Convert any integer to Uzbek words."""
    if n == 0:
        return "nol"
    if n < 0:
        return "minus " + num_to_uz(-n)

    if n >= 10 ** 18:
        # Fallback for extraordinarily large digit strings: read digit by digit
        return " ".join(_UNITS[int(d)] if d != "0" else "nol" for d in str(n))

    groups = []
    temp = n
    while temp > 0:
        groups.append(temp % 1000)
        temp //= 1000

    parts = []
    has_higher = len(groups) > 1
    for idx in range(len(groups) - 1, -1, -1):
        val = groups[idx]
        if val == 0:
            continue
        scale = _SCALES[idx]
        # Inside numbers >= 1000, "bir yuz" sounds clearer than bare "yuz"
        chunk = _three_digits_to_uz(val, explicit_one_hundred=(has_higher and idx < len(groups) - 1))
        if scale:
            parts.append(f"{chunk} {scale}")
        else:
            parts.append(chunk)
    return " ".join(parts)


def num_to_uz_ordinal(n: int) -> str:
    """Convert integer to Uzbek ordinal (1 -> birinchi, 2 -> ikkinchi, 50 -> elliginchi)."""
    if n < 0:
        return "minus " + num_to_uz_ordinal(-n)
    base = num_to_uz(n)
    words = base.split(" ")
    last = words[-1]
    if last == "ellik":
        words[-1] = "elliginchi"
    elif last[-1] in ("i", "a", "o", "u", "e"):
        words[-1] = last + "nchi"
    else:
        words[-1] = last + "inchi"
    return " ".join(words)


def num_to_uz_ablative(n: int) -> str:
    """Convert integer to Uzbek ablative for denominators (4 -> to'rtdan)."""
    return num_to_uz(n) + "dan"


def decimal_to_uz(int_str: str, frac_str: str) -> str:
    """Convert decimal string like 4.5 or 0.05 to Uzbek words."""
    int_val = int(int_str)
    int_word = num_to_uz(int_val)

    # Trim trailing unimportant zeros only if > 2 digits? Actually keep exact precision up to 6
    if not frac_str:
        return int_word

    if set(frac_str) == {"0"}:
        return f"{int_word} butun nol"

    denom_words = {
        1: "o'ndan",
        2: "yuzdan",
        3: "mingdan",
        4: "o'n mingdan",
        5: "yuz mingdan",
        6: "milliondan",
    }
    length = len(frac_str)
    if length in denom_words:
        frac_val = int(frac_str)
        return f"{int_word} butun {denom_words[length]} {num_to_uz(frac_val)}"

    # Long decimals (>6 digits): read digits cleanly
    digits = " ".join("nol" if d == "0" else _UNITS[int(d)] for d in frac_str[:10])
    return f"{int_word} butun nuqta {digits}"


def _number_token_to_uz(raw_num: str) -> str:
    s = raw_num.strip()
    if not s:
        return s
    neg = False
    if s.startswith("-") or s.startswith("−"):
        neg = True
        s = s[1:].strip()

    if "." in s or "," in s:
        sep = "." if "." in s else ","
        parts = s.split(sep, 1)
        if parts[0].isdigit() and parts[1].isdigit():
            res = decimal_to_uz(parts[0], parts[1])
            return f"minus {res}" if neg else res

    if s.isdigit():
        res = num_to_uz(int(s))
        return f"minus {res}" if neg else res
    return raw_num


def _strip_emojis_and_markdown(text: str) -> str:
    # Convert backtick apostrophes inside Uzbek words BEFORE stripping markdown backticks
    text = re.sub(r"([A-Za-z])`([A-Za-z])", r"\1'\2", text)
    text = re.sub(r"([A-Za-z])´([A-Za-z])", r"\1'\2", text)

    # Preserve mathematical symbols/arrows that live inside dingbats/emoji blocks
    text = text.replace("➜", " => ").replace("➤", " => ").replace("→", " => ").replace("⇒", " => ")
    text = text.replace("➕", " + ").replace("➖", " - ").replace("➗", " ÷ ").replace("✖", " × ")

    # Strip genuine HTML tags only (never strip math expressions like x < 5 ... x > 2)
    text = re.sub(r"</?[a-zA-Z][a-zA-Z0-9]*(?:\s+[^<>]*)?/?>", " ", text)

    # Strip markdown formatting
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    text = re.sub(r"__([^_]+)__", r"\1", text)
    text = re.sub(r"[*`~#]", "", text)
    text = re.sub(r"^\s*[-+•▪●■□◆★]\s+", "", text, flags=re.MULTILINE)

    # Remove emojis & variation selectors
    text = re.sub(
        r"[\U00010000-\U0010ffff\u2600-\u27bf\u2300-\u23ff\u2b00-\u2bff\ufe0e\ufe0f\u200d]",
        " ",
        text,
    )
    return text


def clean_generic_tts(text: str) -> str:
    """Cleanup for non-Uzbek voices (e.g. de-DE) without translating numbers to Uzbek."""
    if not text:
        return ""
    text = _strip_emojis_and_markdown(text)
    text = re.sub(r"[«»„“”\"]", " ", text)
    text = re.sub(r"\s*[—–]\s*", ", ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def _expand_chemical_formulas(text: str) -> str:
    # Explicit common ASCII chemical formulas (with optional leading stoichiometric number, e.g. 6H2O)
    ascii_chem = {
        "H2O": "ash ikki o",
        "CO2": "se o ikki",
        "H2SO4": "ash ikki es o to'rt",
        "C6H12O6": "se olti ash o'n ikki o olti",
        "NH3": "en ash uch",
        "CH4": "se ash to'rt",
        "NaCl": "natriy xlor",
        "O2": "o ikki",
        "N2": "en ikki",
        "H2": "ash ikki",
        "Cl2": "xlor ikki",
    }
    for formula, spoken in ascii_chem.items():
        text = re.sub(rf"\b(\d*){formula}\b", lambda m, sp=spoken: f" {(m.group(1) + ' ') if m.group(1) else ''}{sp} ", text)

    # Subscripted chemical formulas like H₂O, 6CO₂, C₆H₁₂O₆, N₂, 6O₂
    chem_sub_pattern = re.compile(
        r"\b(\d*)((?:[A-Z][a-z]?[₀₁₂₃₄₅₆₇₈₉]*){1,6})\b"
    )

    def repl_chem(m: re.Match) -> str:
        coeff = m.group(1)
        tok = m.group(2)
        if not any(ch in "₀₁₂₃₄₅₆₇₈₉" for ch in tok):
            return m.group(0)
        pieces = re.findall(r"([A-Z][a-z]?)([₀₁₂₃₄₅₆₇₈₉]*)", tok)
        if not pieces or "".join(a + b for a, b in pieces) != tok:
            return m.group(0)
        if not all(el in _CHEM_ELEMENT_NAMES for el, _ in pieces):
            return m.group(0)
        out = []
        if coeff:
            out.append(num_to_uz(int(coeff)))
        for el, sub in pieces:
            out.append(_CHEM_ELEMENT_NAMES[el])
            if sub:
                num_str = sub.translate(_SUBSCRIPT_MAP)
                out.append(num_to_uz(int(num_str)))
        return " " + " ".join(out) + " "

    return chem_sub_pattern.sub(repl_chem, text)


def normalize_uzbek_for_tts(text: str) -> str:
    """
    Convert any Uzbek educational text (including numbers, math formulas,
    equations, fractions, decimals, units, roots, exponents, symbols, and
    variables) into crystal-clear spoken Uzbek.
    """
    if not text:
        return ""

    # 1. Strip emojis, HTML, markdown, fix backtick apostrophes
    text = _strip_emojis_and_markdown(text)

    # Normalize Unicode minus / non-breaking hyphen / figure dash to ASCII hyphen-minus
    text = text.replace("−", "-").replace("\u2011", "-").replace("\u2010", "-").replace("\u2012", "-")

    # Normalize newlines into pauses if no ending punctuation
    text = re.sub(r"([A-Za-z0-9\u02bb\u02bc'‘’ʻʼ%°])\s*\n+\s*", r"\1. ", text)
    text = re.sub(r"\n+", " ", text)

    # Normalize quotes and dashes
    text = re.sub(r"[«»„“”\"]", " ", text)
    text = re.sub(r"\s*[—–]\s*", ", ", text)

    # 1.5. Roman numerals before Uzbek section/century words (e.g. XXI asr, IV chorak, II bob)
    _roman_map = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100}

    def _roman_to_int(r: str) -> int:
        total, prev = 0, 0
        for ch in reversed(r):
            val = _roman_map[ch]
            total += -val if val < prev else val
            prev = val
        return total

    text = re.sub(
        rf"\b(X{{1,3}}(?:IX|IV|V?I{{0,3}})|IX|IV|V?I{{1,3}}|XL|L)\b(?=\s+(?:asr|bob|qism|sinf|chorak|daraja|guruh|bosqich|tur|mavzu|bo[{_APOSTROPHE_CHARS}]?lim)\b)",
        lambda m: num_to_uz_ordinal(_roman_to_int(m.group(1))),
        text,
    )

    # List numbering at start of sentence/line: "1) Formula" -> "birinchi, Formula"
    text = re.sub(
        r"(?:(?<=^)|(?<=[.!?\n]\s))(\d+)\)\s*",
        lambda m: f"{num_to_uz_ordinal(int(m.group(1)))}, ",
        text,
    )

    # Scientific acronyms & absolute value & currency & factorial
    text = re.sub(
        r"\bEKUB\s*\(\s*(\d+)\s*[,;]\s*(\d+)\s*\)",
        lambda m: f"{num_to_uz(int(m.group(1)))} va {num_to_uz(int(m.group(2)))} ning eng katta umumiy bo'luvchisi",
        text,
    )
    text = re.sub(
        r"\bEKUK\s*\(\s*(\d+)\s*[,;]\s*(\d+)\s*\)",
        lambda m: f"{num_to_uz(int(m.group(1)))} va {num_to_uz(int(m.group(2)))} ning eng kichik umumiy karralisi",
        text,
    )
    text = re.sub(r"\bEKUB\b", "eng katta umumiy bo'luvchi", text)
    text = re.sub(r"\bEKUK\b", "eng kichik umumiy karrali", text)
    text = re.sub(r"\bpH\b", "pe ash", text)
    text = re.sub(r"\bDNK\b", "de en ka", text)
    text = re.sub(r"\bRNK\b", "er en ka", text)

    text = re.sub(r"\$\s*(-?\d+(?:[.,]\d+)?)", lambda m: f"{_number_token_to_uz(m.group(1))} dollar", text)
    text = re.sub(r"(-?\d+(?:[.,]\d+)?)\s*\$", lambda m: f"{_number_token_to_uz(m.group(1))} dollar", text)
    text = re.sub(r"€\s*(-?\d+(?:[.,]\d+)?)", lambda m: f"{_number_token_to_uz(m.group(1))} yevro", text)
    text = re.sub(r"(-?\d+(?:[.,]\d+)?)\s*€", lambda m: f"{_number_token_to_uz(m.group(1))} yevro", text)

    text = re.sub(
        r"\|([a-zA-Z0-9]|[^\s|][^|]{0,28}[^\s|])\|",
        lambda m: f" modul {m.group(1).strip()} ",
        text,
    )
    text = re.sub(r"\b(\d+)!(?=\s*[=+\-*/×÷<>])", lambda m: f"{num_to_uz(int(m.group(1)))} faktorial", text)

    for sym_char, sym_word in [
        ("∑", " yig'indisi "),
        ("∈", " tegishli "),
        ("∉", " tegishli emas "),
        ("⊂", " qism to'plam "),
        ("∪", " birlashma "),
        ("∩", " kesishma "),
        ("∅", " bo'sh to'plam "),
        ("⊥", " perpendikulyar "),
        ("∥", " parallel "),
        ("∠", " burchak "),
        ("△", " uchburchak "),
    ]:
        text = text.replace(sym_char, sym_word)

    # 2. Chemical formulas before general subscripts
    text = _expand_chemical_formulas(text)

    # Separate word+number tokens like "Misol1", "Misol2", "Qadam1" -> "Misol 1" (skip ALL-CAPS chem codes like NO2/SO2)
    text = re.sub(
        rf"\b([A-Z][a-z{_APOSTROPHE_CHARS}]+|[a-z{_APOSTROPHE_CHARS}]{{2,}})(\d+)\b",
        r"\1 \2",
        text,
    )

    # 3. Variable subscripts: x₁, x₂, x_1, a₁ -> x 1 (later expanded to "iks bir")
    text = re.sub(
        r"([a-zA-Z])_([0-9]+)",
        lambda m: f"{m.group(1)} {m.group(2)}",
        text,
    )
    text = re.sub(
        r"([a-zA-Z])([₀₁₂₃₄₅₆₇₈₉]+)",
        lambda m: f"{m.group(1)} {m.group(2).translate(_SUBSCRIPT_MAP)}",
        text,
    )
    # Any remaining unicode subscripts
    text = text.translate(_SUBSCRIPT_MAP)

    # 4. Dates DD.MM.YYYY -> Uzbek spoken date
    def repl_date(m: re.Match) -> str:
        d, mo, y = int(m.group(1)), int(m.group(2)), int(m.group(3))
        if 1 <= d <= 31 and 1 <= mo <= 12:
            return f"{num_to_uz_ordinal(d)} {_MONTHS_UZ[mo]} {num_to_uz_ordinal(y)} yil"
        return m.group(0)

    text = re.sub(r"\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b", repl_date, text)

    # 5. Space-separated or comma-separated thousands (e.g. 1 000 000 or 1,000,000)
    text = re.sub(
        r"\b(\d{1,3}(?:,\d{3}){2,})\b",
        lambda m: m.group(1).replace(",", ""),
        text,
    )
    text = re.sub(
        r"\b(\d{1,3}(?: \d{3})+)\b",
        lambda m: m.group(1).replace(" ", ""),
        text,
    )

    # 5b. Protect integer lists, parenthesized pairs, and hyphen-separated digits
    # so decimals NEVER eat sequences like "12,13,14,15,16" or "1, 2, 3, 4" or "5-0-6-0"
    text = re.sub(
        r"\b(-?\d+(?:\s*,\s*-?\d+){2,})\b",
        lambda m: re.sub(r"\s*,\s*", "; ", m.group(1)),
        text,
    )
    text = re.sub(
        r"\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)",
        r"(\1; \2)",
        text,
    )
    text = re.sub(
        r"\b(\d{2,}),(\d{2,})\b",
        lambda m: f"{m.group(1)}; {m.group(2)}"
        if (not m.group(2).startswith("0") and (0 < int(m.group(2)) - int(m.group(1)) <= 4 or len(m.group(2)) != 2))
        else m.group(0),
        text,
    )
    # Hyphen-separated single digits like "5-0-6-0" -> "5; 0; 6; 0" (not subtraction!)
    text = re.sub(
        r"(?<!\d)\b(\d(?:-\d){2,})\b(?!\d)",
        lambda m: m.group(1).replace("-", "; "),
        text,
    )
    # Add clean audible pauses between spaced numbers separated by commas: "12, 13" -> "12; 13" (keep unspaced decimal "3,5")
    text = re.sub(r"(?<=\b\d)\s*,\s+(?=-?\d+\b)", "; ", text)

    # 6. Units with numbers (MUST run before general variables & fractions!)
    # km/soat and m/s
    text = re.sub(
        r"(-?\d+(?:[.,]\d+)?)\s*km\s*/\s*soat\b",
        lambda m: f"{_number_token_to_uz(m.group(1))} kilometr soatiga",
        text,
        flags=re.IGNORECASE,
    )
    text = re.sub(
        r"(-?\d+(?:[.,]\d+)?)\s*m\s*/\s*s(?:ek)?\b",
        lambda m: f"{_number_token_to_uz(m.group(1))} metr sekundiga",
        text,
        flags=re.IGNORECASE,
    )
    # Area & Volume units: m², sm², km², m³, sm³
    area_vol_units = [
        (r"km(?:\^2|²)", "kvadrat kilometr"),
        (r"sm(?:\^2|²)", "kvadrat santimetr"),
        (r"mm(?:\^2|²)", "kvadrat millimetr"),
        (r"dm(?:\^2|²)", "kvadrat detsimetr"),
        (r"m(?:\^2|²)", "kvadrat metr"),
        (r"sm(?:\^3|³)", "kub santimetr"),
        (r"dm(?:\^3|³)", "kub detsimetr"),
        (r"m(?:\^3|³)", "kub metr"),
    ]
    for pat, label in area_vol_units:
        text = re.sub(
            rf"(-?\d+(?:[.,]\d+)?)\s*{pat}\b",
            lambda m, lbl=label: f"{_number_token_to_uz(m.group(1))} {lbl}",
            text,
            flags=re.IGNORECASE,
        )

    # Temperature and degrees
    text = re.sub(
        r"(-?\d+(?:[.,]\d+)?)\s*°\s*[CcSs]\b",
        lambda m: f"{_number_token_to_uz(m.group(1))} daraja selsiy",
        text,
    )
    text = re.sub(
        r"(-?\d+(?:[.,]\d+)?)\s*°\s*[Ff]\b",
        lambda m: f"{_number_token_to_uz(m.group(1))} daraja farengeyt",
        text,
    )
    text = re.sub(
        r"(-?\d+(?:[.,]\d+)?)\s*°",
        lambda m: f"{_number_token_to_uz(m.group(1))} gradus",
        text,
    )
    text = text.replace("°", " gradus ")

    # Percentages
    text = re.sub(
        r"(-?\d+(?:[.,]\d+)?)\s*%",
        lambda m: f"{_number_token_to_uz(m.group(1))} foiz",
        text,
    )
    text = text.replace("%", " foiz ")

    # Standard scalar units (only if not followed by algebra operator like 5m + 2)
    scalar_units = {
        "km": "kilometr",
        "sm": "santimetr",
        "mm": "millimetr",
        "dm": "detsimetr",
        "kg": "kilogramm",
        "mg": "milligramm",
        "ml": "millilitr",
        "sek": "sekund",
        "min": "minut",
        "daq": "daqiqa",
        "soat": "soat",
    }
    unit_keys = "|".join(sorted(scalar_units.keys(), key=len, reverse=True))
    text = re.sub(
        rf"(-?\d+(?:[.,]\d+)?)\s*({unit_keys})\b",
        lambda m: f"{_number_token_to_uz(m.group(1))} {scalar_units[m.group(2).lower()]}",
        text,
        flags=re.IGNORECASE,
    )
    # Single-letter units (m, g, l, s) with space before them and NOT followed by operator
    short_units = {"m": "metr", "g": "gramm", "l": "litr", "s": "sekund"}
    text = re.sub(
        r"(-?\d+(?:[.,]\d+)?)\s+(m|g|l|s)\b(?![\s]*(?:[=+\-*/^²³]|va\b))",
        lambda m: f"{_number_token_to_uz(m.group(1))} {short_units[m.group(2).lower()]}",
        text,
    )

    # 7. Math functions
    text = re.sub(r"\barcsin\b", " arksinus ", text, flags=re.IGNORECASE)
    text = re.sub(r"\barccos\b", " arkkosinus ", text, flags=re.IGNORECASE)
    text = re.sub(r"\barctg\b|\barctan\b", " arktangens ", text, flags=re.IGNORECASE)
    text = re.sub(r"\bsin\b", " sinus ", text, flags=re.IGNORECASE)
    text = re.sub(r"\bcos\b", " kosinus ", text, flags=re.IGNORECASE)
    text = re.sub(r"\bctg\b|\bcot\b", " kotangens ", text, flags=re.IGNORECASE)
    text = re.sub(r"\btg\b|\btan\b", " tangens ", text, flags=re.IGNORECASE)
    text = re.sub(r"\bln\b", " natural logarifm ", text, flags=re.IGNORECASE)
    text = re.sub(r"\blog\b", " logarifm ", text, flags=re.IGNORECASE)
    text = re.sub(r"\bsqrt\s*\(", " ildiz ostida (", text, flags=re.IGNORECASE)
    text = re.sub(r"\bsqrt\b", " ildiz ostida ", text, flags=re.IGNORECASE)

    # 8. Roots: ∛ and √
    text = re.sub(r"∛\s*", " kub ildiz ostida ", text)
    text = re.sub(r"√\s*", " ildiz ostida ", text)

    # 9. Greek letters
    for g_char, g_word in _GREEK_MAP.items():
        text = text.replace(g_char, g_word)

    # 10. Powers & Exponents (unicode superscripts & caret ^)
    text = text.replace("²", " kvadrat ")
    text = text.replace("³", " kub ")

    def repl_unicode_sup(m: re.Match) -> str:
        digits = m.group(1).translate(_SUPERSCRIPT_MAP)
        return f" ning {num_to_uz_ordinal(int(digits))} darajasi "

    text = re.sub(r"([⁰¹⁴⁵⁶⁷⁸⁹]+)", repl_unicode_sup, text)

    text = re.sub(r"\^\s*2\b", " kvadrat ", text)
    text = re.sub(r"\^\s*3\b", " kub ", text)
    text = re.sub(
        r"\^\s*\(?\s*(-?\d+)\s*\)?",
        lambda m: f" ning {num_to_uz_ordinal(int(m.group(1)))} darajasi ",
        text,
    )
    text = re.sub(
        r"\^\s*([a-zA-Z])",
        lambda m: f" ning {m.group(1)} darajasi ",
        text,
    )
    text = text.replace("^", " darajasi ")

    # 11. Uzbek Ordinals (1-qadam, 2-daraja, 2026-yil, 3-chi, 10-A)
    text = re.sub(
        r"\b(\d+)-(?:inchi|nchi|chi)\b",
        lambda m: num_to_uz_ordinal(int(m.group(1))),
        text,
        flags=re.IGNORECASE,
    )
    text = re.sub(
        rf"\b(\d+)-([a-zA-Z{_APOSTROPHE_CHARS}]{{2,}})",
        lambda m: f"{num_to_uz_ordinal(int(m.group(1)))} {m.group(2)}",
        text,
    )
    text = re.sub(
        r"\b(\d+)-([a-zA-Z])\b",
        lambda m: f"{num_to_uz_ordinal(int(m.group(1)))} {m.group(2)}",
        text,
    )

    # 12. Time HH:MM (no spaces around :)
    text = re.sub(
        r"\b([01]?\d|2[0-3]):([0-5]\d)\b",
        lambda m: f"{num_to_uz(int(m.group(1)))} {('nol ' + num_to_uz(int(m.group(2)))) if int(m.group(2)) < 10 and int(m.group(2)) > 0 else ('nol nol' if int(m.group(2)) == 0 else num_to_uz(int(m.group(2))))}",
        text,
    )

    # 13. Implicit multiplication before splitting numbers/vars
    # Preserve Uzbek attached number suffixes like "2ta", "5ta" -> "2 ta"
    text = re.sub(r"\b(\d+)\s*(ta|ga|da|dan|ni|ning)\b", r"\1 \2", text, flags=re.IGNORECASE)

    # e.g. 2(x + 1) or 2(0) -> 2 ko'paytirilgan (x + 1)
    text = re.sub(r"(\d)\s*\(", r"\1 ko'paytirilgan (", text)

    # e.g. 2x, 5a, 4ac, 2xy -> space-separated tokens ("2 x", "4 a c")
    def repl_num_vars(m: re.Match) -> str:
        num_part = m.group(1)
        vars_part = m.group(2)
        if len(vars_part) == 1:
            return f"{num_part} {vars_part}"
        # Multi-var cluster like 4ac, 2xy, 3ab (only up to 3 chars and not common suffixes)
        return f"{num_part} " + " ".join(vars_part)

    text = re.sub(
        r"\b(\d+(?:[.,]\d+)?)\s*([a-zA-Z]{1,3})\b(?![a-zA-Z])",
        lambda m: repl_num_vars(m)
        if m.group(2).lower() not in {"ta", "ga", "da", "ni", "dan", "va", "bu", "u", "oy", "yil", "kun"}
        and (len(m.group(2)) == 1 or set(m.group(2).lower()).issubset(set("abcxyzmnkpqt")))
        else m.group(0),
        text,
    )
    # Letter followed by digit (e.g. A1, A2, B1, B2, C1, D2) -> "A 1", "B 2"
    text = re.sub(r"\b([A-Za-z])(\d+)\b", r"\1 \2", text)
    # 2-letter consonant-only math/physics tokens (no vowels: vt, mc, kx, dx, dy, xy, yz, bc, gt)
    text = re.sub(
        rf"{_GUARD_L}([bcdfghjklmnpqrstvwxyz]{{2}}){_GUARD_R}",
        lambda m: " ".join(m.group(1))
        if m.group(1).lower() not in {"km", "sm", "mm", "dm", "kg", "mg", "ml", "vs", "gr", "ts"}
        else m.group(0),
        text,
    )
    # Algebra pairs adjacent to math ops/powers (ax², bx, cx, ma in F=ma, ab in (a+b)/ab)
    text = re.sub(
        rf"{_GUARD_L}(ax|bx|cx|ab|ac|ma){_GUARD_R}(?=\s*(?:[=+\-*/^²³]|kvadrat|kub|darajasi))|(?<=[=+\-*/^])\s*{_GUARD_L}(ax|bx|cx|ab|ac|ma){_GUARD_R}",
        lambda m: " " + " ".join(m.group(1) or m.group(2)) + " ",
        text,
    )

    # 14. Fractions and Division
    # Proper numeric fractions without spaces: 3/4, 1/2, 2/5 -> "to'rtdan uch"
    def repl_frac(m: re.Match) -> str:
        a_str, b_str = m.group(1), m.group(2)
        a_val, b_val = int(a_str), int(b_str)
        if b_val == 0:
            return f"{num_to_uz(a_val)} bo'lingan nol"
        if a_val < b_val and b_val <= 100:
            return f"{num_to_uz_ablative(b_val)} {num_to_uz(a_val)}"
        return f"{num_to_uz(a_val)} bo'lingan {num_to_uz(b_val)}"

    text = re.sub(r"(?<![/\w])(\d+)/(\d+)(?![/\w])", repl_frac, text)
    # Word/word slash in prose (e.g. qo'shish/ayirish) -> "yoki" instead of "taqsim"
    text = re.sub(
        rf"([{_LETTER_WORD_CHARS}{_APOSTROPHE_CHARS}]{{2,}})\s*/\s*([{_LETTER_WORD_CHARS}{_APOSTROPHE_CHARS}]{{2,}})",
        r"\1 yoki \2",
        text,
    )
    # Spaced numeric or algebraic division: 12 / 4, x / 2, (a+b)/2
    text = re.sub(r"\s*/\s*", " taqsim ", text)
    text = re.sub(r"\s*÷\s*", " bo'lingan ", text)
    # Division with colon when spaces around colon: "12 : 4"
    text = re.sub(r"(\d|\))\s+:\s+(\d|\()", r"\1 bo'lingan \2", text)

    # 15. Operators, Comparisons, Arrows
    text = re.sub(r"\s*(?:=>|⇒|➜|→)\s*", ", demak, ", text)
    text = re.sub(r"\s*(?:<=>|⇔|↔)\s*", " aynan teng ", text)
    text = re.sub(r"\s*(?:≠|!=)\s*", " teng emas ", text)
    text = re.sub(r"\s*≈\s*", " taqriban teng ", text)
    text = re.sub(r"\s*(?:≤|<=)\s*", " kichik yoki teng ", text)
    text = re.sub(r"\s*(?:≥|>=)\s*", " katta yoki teng ", text)
    text = re.sub(r"\s*<\s*", " kichik ", text)
    text = re.sub(r"\s*>\s*", " katta ", text)
    text = re.sub(r"\s*±\s*", " plyus minus ", text)
    text = re.sub(r"\s*={1,3}\s*", ", teng ", text)
    text = re.sub(r"\s*[×·*]\s*", " ko'paytirilgan ", text)
    text = re.sub(r"\s*\+\s*", " qo'shuv ", text)
    text = text.replace("∞", " cheksizlik ")

    # 16. Minus sign: subtraction vs negative number vs compound word hyphen
    # A) Subtraction between math operands:
    #    Left side: digit, single letter variable, ), ], or power words
    #    Right side: digit, single letter variable, (, [, or math words
    math_right = r"(?:\d|\(|\[|ildiz|sinus|kosinus|tangens|kotangens|logarifm|pi\b|[a-zA-Z]\b)"
    text = re.sub(
        rf"(\d|\)|\]|kvadrat|kub|darajasi|pi)\s*-\s*(?={math_right})",
        r"\1 ayiruv ",
        text,
    )
    # Also single variable minus something: "x - 5", "a - b" (careful not to touch "e-tibor")
    text = re.sub(
        rf"(?<![{_LETTER_WORD_CHARS}{_APOSTROPHE_CHARS}-])([a-zA-Z])\s+-\s+(?={math_right})",
        r"\1 ayiruv ",
        text,
    )
    # Compact single-var minus: "a-b", "x-1" (not multi-letter words!)
    text = re.sub(
        rf"(?<![{_LETTER_WORD_CHARS}{_APOSTROPHE_CHARS}-])([a-zA-Z])-(?=\d|\(|[a-zA-Z]\b)",
        r"\1 ayiruv ",
        text,
    )

    # B) Unary minus before numbers or variables: "-5", "(-1)", "teng -12", ", -1"
    text = re.sub(
        r"(^|[\s(\[:,])-(?=\d)",
        r"\1minus ",
        text,
    )
    text = re.sub(
        r"(^|[\s(\[:,])-(?=[a-zA-Z]\b)",
        r"\1minus ",
        text,
    )

    # 17. Convert all remaining decimals & integers to Uzbek words (no regex backtracking)
    def repl_num_or_chain(m: re.Match) -> str:
        tok = m.group(0)
        if "," in tok or "." in tok:
            sep = "," if "," in tok else "."
            parts = tok.split(sep)
            if len(parts) == 2 and all(p.isdigit() for p in parts):
                return decimal_to_uz(parts[0], parts[1])
            return "; ".join(num_to_uz(int(p)) for p in parts if p.isdigit())
        return num_to_uz(int(tok))

    text = re.sub(r"\b\d+(?:[.,]\d+)*\b", repl_num_or_chain, text)

    # 18. Expand isolated single consonant letters / math variables
    # Guard strictly against letters touching apostrophes (o'n, g'oya, a'lo) or hyphens
    letter_keys = "|".join(_LETTER_NAMES_UZ.keys())
    text = re.sub(
        rf"{_GUARD_L}({letter_keys}){_GUARD_R}",
        lambda m: _LETTER_NAMES_UZ[m.group(1).lower()],
        text,
        flags=re.IGNORECASE,
    )

    # 19. Replace parentheses & brackets with clean natural pauses
    text = re.sub(r"[(\[\{]", ", ", text)
    text = re.sub(r"[)\]\}]", ", ", text)

    # 20. Final punctuation & whitespace polish
    text = re.sub(r"\s*,\s*(?:,\s*)+", ", ", text)
    text = re.sub(r"([.!?])\s*,+", r"\1 ", text)
    text = re.sub(r",+\s*([.!?])", r"\1", text)
    text = re.sub(r"^\s*[,;:]+\s*", "", text)
    text = re.sub(r"\s+([.,!?;:])", r"\1", text)
    text = re.sub(r"\s+", " ", text).strip()

    # 21. Upgrade Uzbek phoneme apostrophes so Edge TTS pronounces authentic oʻ / gʻ and glottal stops
    text = re.sub(r"([oOgG])['‘’ʻʼ]", "\\1\u02bb", text)
    text = re.sub(r"([A-Za-z])['‘’]([A-Za-z])", "\\1\u02bc\\2", text)

    # Human coaching prosody: add a pause only where punctuation is missing.
    text = re.sub(r"\bGapiring\b(?![,.!?])", "Gapiring,", text)
    text = re.sub(r"\bQayta\s+aniqroq ayting\b", "Qayta, aniqroq ayting", text)
    text = re.sub(r"\bSuhbatga tayyor\b(?![,.!?])", "Suhbatga tayyor.", text)

    return text
