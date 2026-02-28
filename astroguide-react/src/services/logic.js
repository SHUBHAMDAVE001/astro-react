// Simple deterministic answer generator (placeholder astrology engine)
function hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = (hash << 5) - hash + str.charCodeAt(i);
        hash |= 0;
    }
    return hash;
}

const TEMPLATES = [
    "The current alignment of Saturn and Jupiter suggests a period of quiet but steady growth. Trust slow progress over sudden leaps.",
    "Your chart shows a strong lunar influence. Over the next lunar cycle, emotional clarity will guide your decisions.",
    "There is a gentle tension between your sun sign and your rising sign right now. Use it to ask better questions, not to seek perfect answers.",
    "A favorable Venus transit brings opportunities around relationships and creativity. Stay open to new conversations.",
    "The stars point toward a learning phase. Each challenge you face soon will become a key piece of your long‑term path.",
];

export function generateAnswer(question) {
    const index = Math.abs(hashCode(question)) % TEMPLATES.length;
    return TEMPLATES[index];
}
