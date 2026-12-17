import sharp from 'sharp';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<g font-family="Noto Naskh Arabic" font-weight="700" direction="rtl" text-anchor="start" fill="#ffffff">
<text x="1140" y="191" font-size="84" stroke="#fff" stroke-width="1.2">رؤيتي ورسالتي</text>
<text x="1140" y="299" font-size="86" stroke="#e7434d" stroke-width="1.2" fill="#e7434d">وأهدافي</text>
<text x="1140" y="397" font-size="40">من المعرفة إلى الفهم المنضبط</text>
<text x="1140" y="446" font-size="36" fill="#e2e2e4">ومن جودة القرار إلى أثر قابل للتحقق</text>
<text x="1140" y="513" font-size="48" stroke="#fff" stroke-width=".65">د. ياسر قطب</text>
<text x="1140" y="557" font-size="28" fill="#d8d9dd">مؤسس منصة الرصد الاستراتيجي YK7</text>
</g>
<g font-family="DejaVu Serif" text-anchor="end" font-weight="bold">
<text x="1140" y="83" font-size="36" fill="#e74a52">YK7</text>
<text x="1140" y="609" font-size="22" fill="#f05a63">dryasserkotb.com</text></g></svg>`;
await sharp(Buffer.from(svg),{density:216}).resize(1200,630).png().toFile('scripts/vision-preview-type.png');
