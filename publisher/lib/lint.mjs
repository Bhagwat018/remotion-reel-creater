// Editable list of SEBI-banned investment-advice / promise phrases (case-insensitive).
export const BANNED_PHRASES = [
  { label: "apply karo", regex: /\bapply\s+karo\b/i },
  { label: "apply kar do", regex: /\bapply\s+kar\s+do\b/i },
  { label: "mat apply karo", regex: /\bmat\s+apply\s+karo\b/i },
  { label: "avoid", regex: /\bavoid\b/i },
  { label: "skip karo", regex: /\bskip\s+karo\b/i },
  { label: "buy", regex: /\bbuy\b/i },
  { label: "sell", regex: /\bsell\b/i },
  { label: "hold", regex: /\bhold\b/i },
  { label: "invest karo", regex: /\binvest\s+karo\b/i },
  { label: "khareedo/becho", regex: /\b(khareedo|becho)\b/i },
  { label: "target (price)", regex: /\btarget\b/i },
  { label: "guaranteed", regex: /\bguaranteed\b/i },
  { label: "sure shot", regex: /\bsure\s+shot\b/i },
  { label: "multibagger", regex: /\bmultibagger\b/i },
  { label: "jackpot", regex: /\bjackpot\b/i },
  { label: "listing gain pakka/sure", regex: /\blisting\s+gain\s+(pakka|sure)\b/i },
  { label: "safe IPO", regex: /\bsafe\s+ipo\b/i },
  { label: "best IPO", regex: /\bbest\s+ipo\b/i },
  { label: "top IPO", regex: /\btop\s+ipo\b/i },
  { label: "double paisa/money", regex: /\bdouble\s+(paisa|money)\b/i },
  { label: "pakka profit/munafa", regex: /\bpakka\s+(profit|munafa)\b/i },
  { label: "risk free", regex: /\brisk[\s-]+free\b/i },
  { label: "loss nahi", regex: /\bloss\s+nahi\b/i }
];

export function lintMetadata({ title = "", description = "", tags = [] } = {}) {
  const errors = [];
  const warnings = [];

  const cleanTitle = String(title || "").trim();
  const cleanDesc = String(description || "");
  const tagsList = Array.isArray(tags)
    ? tags.map((t) => String(t).trim()).filter(Boolean)
    : String(tags || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

  if (!cleanTitle) {
    errors.push("Title khaali nahi ho sakta.");
  } else if (cleanTitle.length > 100) {
    errors.push(`Title 100 characters se zyada hai (${cleanTitle.length}/100).`);
  }

  if (cleanDesc.length > 4800) {
    errors.push(`Description 4800 characters se zyada hai (${cleanDesc.length}/4800).`);
  }

  const combined = `${cleanTitle}\n${cleanDesc}\n${tagsList.join(" ")}`;

  for (const item of BANNED_PHRASES) {
    const match = combined.match(item.regex);
    if (match) {
      errors.push(`SEBI-banned phrase mila: "${match[0]}" (${item.label}). Ise hatao.`);
    }
  }

  const handleMatch = combined.match(/@[a-zA-Z0-9._-]+/);
  if (handleMatch) {
    errors.push(`"@handle" allowed nahi hai ("${handleMatch[0]}" mila). Sirf "Tech With GenZ" likho.`);
  }

  const descHashtags = cleanDesc.match(/#[a-zA-Z0-9_]+/g) || [];
  if (descHashtags.length > 5) {
    errors.push(`Description mein 5 se zyada hashtags hain (${descHashtags.length}/5).`);
  }

  const hasSebi = /\bsebi\b/i.test(cleanDesc);
  const hasAdviceNahi = /(advice\s+nahi|not\s+investment\s+advice)/i.test(cleanDesc);
  if (!hasSebi || !hasAdviceNahi) {
    errors.push('Description mein SEBI disclaimer zaroori hai ("SEBI" aur "advice nahi" ya "not investment advice" dono hone chahiye).');
  }

  if (!/source\s*:/i.test(cleanDesc)) {
    warnings.push('Description mein "Source:" line missing hai (e.g. Source: RHP / NSE).');
  }

  return {
    ok: errors.length === 0,
    errors,
    warnings
  };
}
