import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

// The source argument is optional: optimized assets are committed for normal builds.
const sourceIndex = process.argv.indexOf("--trilinea-source");
if (sourceIndex !== -1) {
    if (!process.argv[sourceIndex + 1]) throw new Error("Provide the source render path.");
    await mkdir("public/projects", { recursive: true });
    await sharp(resolve(process.argv[sourceIndex + 1]))
        .resize({ width: 1400, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile("public/projects/trilinea.webp");
}

await mkdir("public/social", { recursive: true });
const cards = [
    ["financial-rag", "Financial RAG API", "Answers with context. Sources you can inspect."],
    ["code-review-agent", "Code Review Agent", "A small agent. An inspectable review loop."],
    ["opencode-voice-input", "OpenCode Voice Input", "From spoken thought to a working prompt."],
    ["trilinea", "Trilinea Arquitectura", "Interactive spaces. Thoughtful engineering."],
];

for (const [slug, title, subtitle] of cards) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#1c1918"/><circle cx="1070" cy="190" r="290" fill="none" stroke="#464038"/><circle cx="1070" cy="190" r="235" fill="none" stroke="#464038"/><rect x="72" y="70" width="68" height="68" rx="20" fill="#b7a3d8"/><text x="86" y="115" font-family="sans-serif" font-size="34" fill="#1c1918">ao.</text><text x="72" y="235" font-family="monospace" font-size="18" fill="#b7a3d8">ANDRES OBISPO CALLA / SELECTED WORK</text><text x="68" y="345" font-family="sans-serif" font-weight="600" font-size="${title.length > 22 ? 66 : 78}" fill="#e6ddd1">${title}</text><text x="72" y="405" font-family="sans-serif" font-size="29" fill="#b9afa2">${subtitle}</text><path d="M72 513h1056" stroke="#494139"/><text x="72" y="557" font-family="monospace" font-size="18" fill="#bfae98">SOFTWARE + AI SYSTEMS</text></svg>`;
    await sharp(Buffer.from(svg)).png().toFile(`public/social/${slug}.png`);
}

const portfolioCard = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#f3efe8"/><text x="80" y="118" font-family="Instrument Serif, Georgia, serif" font-size="42" fill="#1c1916">ao</text><text x="128" y="118" font-family="Instrument Serif, Georgia, serif" font-size="42" fill="#2f4a3c">.</text><text x="156" y="104" font-family="Geist, Arial, sans-serif" font-size="20" font-weight="500" fill="#1c1916">Andres Obispo Calla</text><text x="156" y="128" font-family="Geist, Arial, sans-serif" font-size="13" letter-spacing="1.1" fill="#6b645c">SOFTWARE ENGINEER</text><text x="80" y="268" font-family="Instrument Serif, Georgia, serif" font-size="112" fill="#1c1916">Software</text><text x="80" y="372" font-family="Instrument Serif, Georgia, serif" font-style="italic" font-size="112" fill="#1c1916">Engineer</text><text x="418" y="372" font-family="Instrument Serif, Georgia, serif" font-style="italic" font-size="112" fill="#2f4a3c">.</text><text x="80" y="438" font-family="Geist, Arial, sans-serif" font-size="28" fill="#6b645c">I build reliable systems that integrate AI where it solves a real problem, from</text><text x="80" y="478" font-family="Geist, Arial, sans-serif" font-size="28" fill="#6b645c">data and model evaluation to backend integration.</text><line x1="80" y1="528" x2="1120" y2="528" stroke="#ddd5c8"/><text x="80" y="568" font-family="Instrument Serif, Georgia, serif" font-style="italic" font-size="24" fill="#1c1916">Engineering is the foundation. AI is the focus.</text></svg>`;
await sharp(Buffer.from(portfolioCard)).png().toFile("public/social/portfolio-2027.png");
console.log("Optimized project imagery and social cards are ready.");
