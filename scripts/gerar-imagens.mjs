// Gera, a partir da logo oficial:
//   app/icon.png e app/apple-icon.png  (favicon: só o losango com o "A", de public/imagens/logo-icone.png)
//   public/imagens/og.jpg  (1200x630, imagem de compartilhamento, com public/imagens/logo.png)
// Rode com `npm run gerar-imagens` sempre que trocar a logo.
import sharp from "sharp";

const AZUL = "#0B3A8C";
const AZUL_ESCURO = "#071F4D";
const AMARELO = "#FFC20E";

const logoPath = "public/imagens/logo.png"; // logo completa, fundo transparente
const iconePath = "public/imagens/logo-icone.png"; // losango com o "A", quadrado e transparente

// Favicon: losango em fundo transparente.
await sharp(iconePath).resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile("app/icon.png");

// Ícone da Apple: losango em fundo azul-escuro, com respiro.
const icone140 = await sharp(iconePath).resize(140, 140, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: AZUL_ESCURO } })
  .composite([{ input: icone140, left: 20, top: 20 }])
  .flatten({ background: AZUL_ESCURO })
  .png()
  .toFile("app/apple-icon.png");

// Faixa de pedestre no pé da imagem
const faixa = Array.from({ length: 16 }, (_, i) =>
  `<rect x="${i * 80}" y="586" width="44" height="44" fill="#ffffff" fill-opacity="0.12"/>`,
).join("");

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="brilho" cx="0.85" cy="0.2" r="0.7">
      <stop offset="0" stop-color="#1b5cc4" stop-opacity="0.9"/>
      <stop offset="1" stop-color="${AZUL}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="${AZUL}"/>
  <rect width="1200" height="630" fill="url(#brilho)"/>
  ${faixa}
  <rect x="80" y="318" width="150" height="10" rx="5" fill="${AMARELO}"/>
  <text x="80" y="400" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-weight="800" font-size="52" fill="#ffffff">CNH de carro e moto em Ipatinga/MG</text>
  <text x="80" y="465" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-weight="500" font-size="28" fill="#ffffff" fill-opacity="0.85">Av. Macapá, 655 · Veneza  ·  WhatsApp (31) 2300-0023</text>
</svg>`;

const logoOg = await sharp(logoPath).resize({ width: 560 }).png().toBuffer();
await sharp(Buffer.from(ogSvg))
  .composite([{ input: logoOg, left: 64, top: 56 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile("public/imagens/og.jpg");

console.log("favicon, apple-icon e og.jpg gerados");
