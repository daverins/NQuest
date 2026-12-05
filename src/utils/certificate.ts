export interface CertificatePayload {
  learnerName: string;
  awardTitle: string;
  subtitle: string;
  starsLabel: string;
  dateLabel: string;
  accentHex: string;
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  fillStyle: string,
  strokeStyle: string
) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = fillStyle;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = strokeStyle;
  ctx.stroke();
}

export function renderCertificateDataUrl(payload: CertificatePayload): string {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1130;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const safeName = payload.learnerName.trim().slice(0, 40) || 'Neema';

  // Soft storybook parchment background
  const bgGrad = ctx.createLinearGradient(0, 0, 1600, 1130);
  bgGrad.addColorStop(0, '#FFFDF7');
  bgGrad.addColorStop(0.5, '#F9F5FF');
  bgGrad.addColorStop(1, '#FFF9E8');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1600, 1130);

  // Outer purple border
  ctx.strokeStyle = '#6D35D8';
  ctx.lineWidth = 22;
  ctx.strokeRect(42, 42, 1516, 1046);

  // Inner golden frame
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 8;
  ctx.strokeRect(72, 72, 1456, 986);

  // Corner decorative stars
  drawStar(ctx, 118, 118, 26, 12, '#FFD166', '#D97706');
  drawStar(ctx, 1482, 118, 26, 12, '#FFD166', '#D97706');
  drawStar(ctx, 118, 1012, 26, 12, '#FFD166', '#D97706');
  drawStar(ctx, 1482, 1012, 26, 12, '#FFD166', '#D97706');

  // Top crest ribbon
  ctx.fillStyle = payload.accentHex || '#6D35D8';
  ctx.beginPath();
  ctx.roundRect(530, 125, 540, 64, 32);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 28px Nunito, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText("NEEMA'S MATHS QUEST", 800, 167);

  // Certificate headline
  ctx.fillStyle = '#2E1A5E';
  ctx.font = '700 66px Fredoka, Nunito, system-ui, sans-serif';
  ctx.fillText('Certificate of Achievement', 800, 290);

  ctx.fillStyle = '#5B4B8A';
  ctx.font = '700 28px Nunito, system-ui, sans-serif';
  ctx.fillText('THIS PROUDLY CERTIFIES THAT', 800, 365);

  // Learner Name
  ctx.fillStyle = '#6D35D8';
  ctx.font = '700 84px Fredoka, Nunito, system-ui, sans-serif';
  ctx.fillText(safeName, 800, 480);

  // Decorative underline
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(430, 512);
  ctx.lineTo(1170, 512);
  ctx.stroke();

  // Award description
  ctx.fillStyle = '#1D1A3F';
  ctx.font = '700 34px Nunito, system-ui, sans-serif';
  ctx.fillText('has joyfully mastered and completed', 800, 590);

  ctx.fillStyle = payload.accentHex || '#6D35D8';
  ctx.font = '700 54px Fredoka, Nunito, system-ui, sans-serif';
  ctx.fillText(payload.awardTitle, 800, 675);

  ctx.fillStyle = '#4B4568';
  ctx.font = '600 28px Nunito, system-ui, sans-serif';
  ctx.fillText(payload.subtitle, 800, 730);

  // Three golden celebration stars
  drawStar(ctx, 710, 815, 32, 15, '#FFD166', '#D97706');
  drawStar(ctx, 800, 802, 40, 18, '#FFD166', '#D97706');
  drawStar(ctx, 890, 815, 32, 15, '#FFD166', '#D97706');

  ctx.fillStyle = '#92400E';
  ctx.font = '700 26px Nunito, system-ui, sans-serif';
  ctx.fillText(payload.starsLabel, 800, 890);

  // Footer signature lines
  ctx.strokeStyle = '#C4B5FD';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(220, 965);
  ctx.lineTo(540, 965);
  ctx.moveTo(1060, 965);
  ctx.lineTo(1380, 965);
  ctx.stroke();

  ctx.fillStyle = '#5B4B8A';
  ctx.font = '700 24px Nunito, system-ui, sans-serif';
  ctx.fillText('Mimi the Butterfly', 380, 948);
  ctx.font = '600 20px Nunito, system-ui, sans-serif';
  ctx.fillText('Quest Guide', 380, 998);

  ctx.fillStyle = '#5B4B8A';
  ctx.font = '700 24px Nunito, system-ui, sans-serif';
  ctx.fillText(payload.dateLabel, 1220, 948);
  ctx.font = '600 20px Nunito, system-ui, sans-serif';
  ctx.fillText('Date Awarded', 1220, 998);

  return canvas.toDataURL('image/png');
}

export function downloadCertificatePng(payload: CertificatePayload, filenameBase: string): void {
  const dataUrl = renderCertificateDataUrl(payload);
  if (!dataUrl) return;
  const link = document.createElement('a');
  const safeFile = filenameBase.toLowerCase().replace(/[^a-z0-9-_]+/g, '-');
  link.download = `${safeFile}-certificate.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
