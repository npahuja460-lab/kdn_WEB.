import {
  BANNER_ASSETS,
  BANNER_SERVICES,
  FORMAT_SPECS,
  type BannerConfig,
} from '../types/banner';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  alignX = 0.5,
  alignY = 0.5,
  zoom = 1
) {
  const imgRatio = img.width / img.height;
  const boxRatio = dw / dh;

  let sw = img.width;
  let sh = img.height;
  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio;
  } else {
    sh = img.width / boxRatio;
  }

  sw /= zoom;
  sh /= zoom;

  const sx = Math.max(0, Math.min(img.width - sw, (img.width - sw) * alignX));
  const sy = Math.max(0, Math.min(img.height - sh, (img.height - sh) * alignY));

  ctx.save();
  ctx.beginPath();
  ctx.rect(dx, dy, dw, dh);
  ctx.clip();
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  ctx.restore();
}

function drawOwnerCutout(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  heightRatio = 0.96
) {
  const targetH = dh * heightRatio;
  const ratio = img.width / img.height;
  let drawH = targetH;
  let drawW = drawH * ratio;

  if (drawW > dw * 0.96) {
    drawW = dw * 0.96;
    drawH = drawW / ratio;
  }

  const drawX = dx + (dw - drawW) / 2;
  const drawY = dy + dh - drawH;

  ctx.save();
  ctx.beginPath();
  ctx.rect(dx, dy, dw, dh);
  ctx.clip();
  ctx.shadowColor = 'rgba(27,41,57,0.28)';
  ctx.shadowBlur = Math.round(dw * 0.05);
  ctx.shadowOffsetY = Math.round(dh * 0.015);
  ctx.drawImage(img, drawX, drawY, drawW, drawH);
  ctx.restore();
}

function drawKdnEmblem(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  isLight: boolean
) {
  const s = size / 64;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  const gold = '#C5A45B';
  const frameColor = isLight ? '#24364B' : '#FFFFFF';
  const sidePillar = isLight ? '#24364B' : '#F1EDE3';

  ctx.strokeStyle = frameColor;
  ctx.globalAlpha = isLight ? 0.9 : 0.8;
  ctx.lineWidth = 2.2;
  ctx.strokeRect(4, 4, 56, 56);
  ctx.globalAlpha = 1;

  ctx.beginPath();
  ctx.moveTo(15, 31);
  ctx.lineTo(32, 16);
  ctx.lineTo(49, 31);
  ctx.strokeStyle = gold;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = sidePillar;
  ctx.fillRect(20, 31, 6.5, 16.5);
  ctx.fillStyle = gold;
  ctx.fillRect(28.75, 24, 6.5, 23.5);
  ctx.fillStyle = sidePillar;
  ctx.fillRect(37.5, 34, 6.5, 13.5);

  ctx.beginPath();
  ctx.moveTo(14, 48);
  ctx.lineTo(50, 48);
  ctx.strokeStyle = frameColor;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  ctx.restore();
}

function drawCornerBrackets(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const m = w * 0.012;
  const len = w * 0.02;
  ctx.save();
  ctx.strokeStyle = 'rgba(197,164,91,0.8)';
  ctx.lineWidth = Math.max(2, w * 0.0016);

  ctx.beginPath();
  ctx.moveTo(m, m + len);
  ctx.lineTo(m, m);
  ctx.lineTo(m + len, m);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(w - m - len, m);
  ctx.lineTo(w - m, m);
  ctx.lineTo(w - m, m + len);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(m, h - m - len);
  ctx.lineTo(m, h - m);
  ctx.lineTo(m + len, h - m);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(w - m - len, h - m);
  ctx.lineTo(w - m, h - m);
  ctx.lineTo(w - m, h - m - len);
  ctx.stroke();
  ctx.restore();
}

function drawOwnerBackdrop(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  isLight: boolean
) {
  const rg = ctx.createRadialGradient(
    x + w * 0.5,
    y + h * 0.58,
    w * 0.05,
    x + w * 0.5,
    y + h * 0.58,
    w * 0.85
  );
  if (isLight) {
    rg.addColorStop(0, '#E5DFD2');
    rg.addColorStop(0.55, '#D9D2C4');
    rg.addColorStop(1, '#C9C2B3');
  } else {
    rg.addColorStop(0, '#334A65');
    rg.addColorStop(0.6, '#24364B');
    rg.addColorStop(1, '#192635');
  }
  ctx.fillStyle = rg;
  ctx.fillRect(x, y, w, h);
}

export async function exportBannerAsPng(config: BannerConfig): Promise<void> {
  if ('fonts' in document) {
    await document.fonts.ready;
  }

  const spec = FORMAT_SPECS[config.format];
  const W = spec.width;
  const H = spec.height;
  const isLight = config.theme === 'light';
  const isWide = config.format === '16:9' || config.format === '21:9';
  const isSquare = config.format === '1:1';

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize canvas context');
  }

  const [constructionImg, pvcImg, ownerImg] = await Promise.all([
    loadImage(BANNER_ASSETS.constructionPanel),
    loadImage(BANNER_ASSETS.pvcPanel),
    loadImage(BANNER_ASSETS.ownerPortrait),
  ]);

  const ownerDisplay = config.ownerName.trim() || 'SAGAR';
  const phoneDisplay = config.phoneNumber.trim();
  const cityDisplay = config.city.trim();

  ctx.fillStyle = isLight ? '#FFFFFF' : '#24364B';
  ctx.fillRect(0, 0, W, H);

  if (isWide) {
    const headerH = Math.round(H * 0.175);
    const footerH = Math.round(H * 0.115);
    const serviceH = Math.round(H * 0.095);
    const stageH = H - headerH - serviceH - footerH;
    const stageY = headerH;
    const serviceY = stageY + stageH;
    const footerY = serviceY + serviceH;
    const padX = W * 0.032;

    // Header
    ctx.fillStyle = isLight ? '#FFFFFF' : '#1D2D3F';
    ctx.fillRect(0, 0, W, headerH);
    ctx.fillStyle = isLight ? 'rgba(36,54,75,0.1)' : 'rgba(255,255,255,0.12)';
    ctx.fillRect(0, headerH - 2, W, 2);

    const logoSize = W * 0.045;
    drawKdnEmblem(ctx, padX, (headerH - logoSize) / 2, logoSize, isLight);

    const textX = padX + logoSize + W * 0.014;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.font = `700 ${config.format === '21:9' ? W * 0.0265 : W * 0.03}px "Cinzel", Georgia, serif`;
    ctx.fillStyle = isLight ? '#24364B' : '#FFFFFF';
    ctx.fillText(config.companyName, textX, headerH * 0.44);

    ctx.font = `500 ${config.format === '21:9' ? W * 0.0098 : W * 0.0108}px "Manrope", sans-serif`;
    ctx.fillStyle = isLight ? '#525863' : '#DCE2E8';
    ctx.fillText(config.parentCompany, textX, headerH * 0.72);

    ctx.textAlign = 'right';
    ctx.font = `700 ${config.format === '21:9' ? W * 0.0108 : W * 0.0118}px "Manrope", sans-serif`;
    ctx.fillStyle = isLight ? '#24364B' : '#DFC78B';
    ctx.fillText(config.tagline, W - padX, headerH * 0.42);

    ctx.font = `500 ${config.format === '21:9' ? W * 0.0078 : W * 0.0084}px "Manrope", sans-serif`;
    ctx.fillStyle = isLight ? '#525863' : '#DCE2E8';
    ctx.fillText(
      (cityDisplay
        ? `BUILDING CONSTRUCTION · PVC INTERIOR · ${cityDisplay}`
        : 'COMPLETE BUILDING CONSTRUCTION · PVC INTERIOR & HOME FINISHING'
      ).toUpperCase(),
      W - padX,
      headerH * 0.67
    );

    // 3-panel visual stage
    const w1 = Math.round(W * (1.06 / 3));
    const w2 = Math.round(W * (1.06 / 3));
    const w3 = W - w1 - w2;

    drawCoverImage(ctx, constructionImg, 0, stageY, w1, stageH, 0.5, 0.62, 1.0);
    const s1 = ctx.createLinearGradient(0, stageY + stageH * 0.55, 0, stageY + stageH);
    s1.addColorStop(0, 'rgba(27,41,57,0)');
    s1.addColorStop(1, 'rgba(27,41,57,0.82)');
    ctx.fillStyle = s1;
    ctx.fillRect(0, stageY + stageH * 0.55, w1, stageH * 0.45);

    drawCoverImage(ctx, pvcImg, w1, stageY, w2, stageH, 0.5, 0.5, 1.0);
    const s2 = ctx.createLinearGradient(0, stageY + stageH * 0.55, 0, stageY + stageH);
    s2.addColorStop(0, 'rgba(27,41,57,0)');
    s2.addColorStop(1, 'rgba(27,41,57,0.8)');
    ctx.fillStyle = s2;
    ctx.fillRect(w1, stageY + stageH * 0.55, w2, stageH * 0.45);

    drawOwnerBackdrop(ctx, w1 + w2, stageY, w3, stageH, isLight);
    drawOwnerCutout(ctx, ownerImg, w1 + w2, stageY, w3, stageH, 0.96);

    const s3 = ctx.createLinearGradient(0, stageY + stageH * 0.68, 0, stageY + stageH);
    s3.addColorStop(0, 'rgba(36,54,75,0)');
    s3.addColorStop(1, 'rgba(36,54,75,0.92)');
    ctx.fillStyle = s3;
    ctx.fillRect(w1 + w2, stageY + stageH * 0.68, w3, stageH * 0.32);

    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    const sepW = Math.max(2, W * 0.0018);
    ctx.fillRect(w1 - sepW / 2, stageY, sepW, stageH);
    ctx.fillRect(w1 + w2 - sepW / 2, stageY, sepW, stageH);

    if (config.showPanelLabels) {
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.font = `600 ${W * 0.0076}px "Manrope", sans-serif`;
      ctx.fillStyle = '#DFC78B';
      ctx.fillText('01 · COMPLETE BUILDING CONSTRUCTION', W * 0.016, stageY + stageH - W * 0.028);
      ctx.font = `700 ${W * 0.0116}px "Manrope", sans-serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('Brickwork, Cement & RCC Structure', W * 0.016, stageY + stageH - W * 0.0125);

      ctx.font = `600 ${W * 0.0076}px "Manrope", sans-serif`;
      ctx.fillStyle = '#DFC78B';
      ctx.fillText('02 · PVC INTERIOR & HOME FINISHING', w1 + W * 0.016, stageY + stageH - W * 0.028);
      ctx.font = `700 ${W * 0.0116}px "Manrope", sans-serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('Modern Ceiling & Wall Panels', w1 + W * 0.016, stageY + stageH - W * 0.0125);
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `700 ${W * 0.0102}px "Cinzel", Georgia, serif`;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(ownerDisplay.toUpperCase(), w1 + w2 + w3 / 2, stageY + stageH - W * 0.023);
    ctx.font = `500 ${W * 0.0072}px "Manrope", sans-serif`;
    ctx.fillStyle = '#DFC78B';
    ctx.fillText(config.ownerRole, w1 + w2 + w3 / 2, stageY + stageH - W * 0.012);

    // Service bar
    ctx.fillStyle = isLight ? '#F1EDE3' : '#1E2E40';
    ctx.fillRect(0, serviceY, W, serviceH);
    ctx.fillStyle = isLight ? 'rgba(36,54,75,0.1)' : 'rgba(255,255,255,0.12)';
    ctx.fillRect(0, serviceY, W, 2);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${config.format === '21:9' ? W * 0.0108 : W * 0.0116}px "Cinzel", Georgia, serif`;
    ctx.fillStyle = isLight ? '#24364B' : '#FFFFFF';
    ctx.fillText(
      'COMPLETE BUILDING CONSTRUCTION  |  PVC INTERIOR & HOME FINISHING',
      W / 2,
      serviceY + serviceH * 0.36
    );
    ctx.font = `500 ${config.format === '21:9' ? W * 0.0084 : W * 0.009}px "Manrope", sans-serif`;
    ctx.fillStyle = isLight ? '#525863' : '#DCE2E8';
    ctx.fillText(BANNER_SERVICES.join('   ◆   '), W / 2, serviceY + serviceH * 0.72);

    // Footer CTA bar
    ctx.fillStyle = isLight ? '#24364B' : '#182534';
    ctx.fillRect(0, footerY, W, footerH);
    ctx.fillStyle = 'rgba(197,164,91,0.45)';
    ctx.fillRect(0, footerY, W, 2);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${config.format === '21:9' ? W * 0.0118 : W * 0.0128}px "Cinzel", Georgia, serif`;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(config.closingLine.toUpperCase(), padX, footerY + footerH / 2);

    const ctaText = phoneDisplay ? `${phoneDisplay}  |  Book Project` : config.ctaLabel;
    ctx.font = `700 ${config.format === '21:9' ? W * 0.0086 : W * 0.0094}px "Manrope", sans-serif`;
    const btnW = ctx.measureText(ctaText).width + W * 0.036;
    const btnH = footerH * 0.54;
    const btnX = W - padX - btnW;
    const btnY = footerY + (footerH - btnH) / 2;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(btnX, btnY, btnW, btnH);
    ctx.strokeStyle = 'rgba(197,164,91,0.7)';
    ctx.lineWidth = 2;
    ctx.strokeRect(btnX, btnY, btnW, btnH);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#24364B';
    ctx.fillText(ctaText, btnX + btnW / 2, btnY + btnH / 2 + 1);
  } else {
    // 4:5 Social Poster & 1:1 Square Ad
    const headerH = Math.round(H * (isSquare ? 0.19 : 0.18));
    const upperH = Math.round(H * (isSquare ? 0.36 : 0.37));
    const footerH = Math.round(H * (isSquare ? 0.15 : 0.145));
    const lowerH = H - headerH - upperH - footerH;
    const upperY = headerH;
    const lowerY = upperY + upperH;
    const footerY = lowerY + lowerH;

    ctx.fillStyle = isLight ? '#FFFFFF' : '#1D2D3F';
    ctx.fillRect(0, 0, W, headerH);

    const logoSize = isSquare ? W * 0.058 : W * 0.068;
    const titleSize = isSquare ? W * 0.045 : W * 0.052;
    ctx.font = `700 ${titleSize}px "Cinzel", Georgia, serif`;
    const titleW = ctx.measureText(config.companyName).width;
    const gap = W * 0.02;
    const startX = (W - (logoSize + gap + titleW)) / 2;
    const centerRowY = headerH * 0.42;

    drawKdnEmblem(ctx, startX, centerRowY - logoSize / 2, logoSize, isLight);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isLight ? '#24364B' : '#FFFFFF';
    ctx.fillText(config.companyName, startX + logoSize + gap, centerRowY - titleSize * 0.12);

    ctx.font = `500 ${isSquare ? W * 0.017 : W * 0.019}px "Manrope", sans-serif`;
    ctx.fillStyle = isLight ? '#525863' : '#DCE2E8';
    ctx.fillText(config.parentCompany, startX + logoSize + gap, centerRowY + titleSize * 0.42);

    ctx.textAlign = 'center';
    ctx.font = `700 ${isSquare ? W * 0.0165 : W * 0.0185}px "Manrope", sans-serif`;
    ctx.fillStyle = isLight ? '#24364B' : '#DFC78B';
    ctx.fillText(config.tagline, W / 2, headerH * 0.78);

    const halfW = Math.round(W / 2);
    drawCoverImage(ctx, constructionImg, 0, upperY, halfW, upperH, 0.5, 0.62, 1.0);
    drawCoverImage(ctx, pvcImg, halfW, upperY, W - halfW, upperH, 0.5, 0.5, 1.0);

    const upperScrim = ctx.createLinearGradient(0, upperY + upperH * 0.55, 0, upperY + upperH);
    upperScrim.addColorStop(0, 'rgba(27,41,57,0)');
    upperScrim.addColorStop(1, 'rgba(27,41,57,0.8)');
    ctx.fillStyle = upperScrim;
    ctx.fillRect(0, upperY + upperH * 0.55, W, upperH * 0.45);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillRect(halfW - 1.5, upperY, 3, upperH);

    if (config.showPanelLabels) {
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.font = `600 ${W * 0.0135}px "Manrope", sans-serif`;
      ctx.fillStyle = '#DFC78B';
      ctx.fillText('BUILDING CONSTRUCTION', W * 0.025, upperY + upperH - W * 0.02);
      ctx.fillText('PVC INTERIOR & FINISHING', halfW + W * 0.025, upperY + upperH - W * 0.02);
    }

    const leftW = Math.round(W * 0.57);
    const rightW = W - leftW;
    ctx.fillStyle = isLight ? '#F1EDE3' : '#1E2E40';
    ctx.fillRect(0, lowerY, leftW, lowerH);
    ctx.fillStyle = isLight ? 'rgba(36,54,75,0.1)' : 'rgba(255,255,255,0.12)';
    ctx.fillRect(0, lowerY, W, 2);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    const sx = W * 0.04;
    ctx.font = `700 ${isSquare ? W * 0.0185 : W * 0.0215}px "Cinzel", Georgia, serif`;
    ctx.fillStyle = isLight ? '#24364B' : '#FFFFFF';
    ctx.fillText('OUR CORE SERVICES', sx, lowerY + lowerH * 0.16);

    const bulletFont = isSquare ? W * 0.0175 : W * 0.02;
    ctx.font = `600 ${bulletFont}px "Manrope", sans-serif`;
    ctx.fillStyle = isLight ? '#30343B' : '#FFFFFF';
    BANNER_SERVICES.forEach((service, i) => {
      const by = lowerY + lowerH * (0.34 + i * 0.135);
      ctx.save();
      ctx.translate(sx + W * 0.008, by + bulletFont * 0.52);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#C5A45B';
      ctx.fillRect(-4.5, -4.5, 9, 9);
      ctx.restore();
      ctx.fillText(service, sx + W * 0.024, by);
    });

    if (cityDisplay) {
      ctx.font = `500 ${isSquare ? W * 0.0135 : W * 0.0155}px "Manrope", sans-serif`;
      ctx.fillStyle = isLight ? '#525863' : '#DCE2E8';
      ctx.fillText(`SERVING ${cityDisplay.toUpperCase()}`, sx, lowerY + lowerH * 0.87);
    }

    drawOwnerBackdrop(ctx, leftW, lowerY, rightW, lowerH, isLight);
    drawOwnerCutout(ctx, ownerImg, leftW, lowerY, rightW, lowerH, 0.96);
    const owScrim = ctx.createLinearGradient(0, lowerY + lowerH * 0.68, 0, lowerY + lowerH);
    owScrim.addColorStop(0, 'rgba(36,54,75,0)');
    owScrim.addColorStop(1, 'rgba(36,54,75,0.92)');
    ctx.fillStyle = owScrim;
    ctx.fillRect(leftW, lowerY + lowerH * 0.68, rightW, lowerH * 0.32);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillRect(leftW - 1.5, lowerY, 3, lowerH);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `700 ${isSquare ? W * 0.0155 : W * 0.018}px "Cinzel", Georgia, serif`;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(ownerDisplay.toUpperCase(), leftW + rightW / 2, lowerY + lowerH - W * 0.032);
    ctx.font = `500 ${isSquare ? W * 0.011 : W * 0.0122}px "Manrope", sans-serif`;
    ctx.fillStyle = '#DFC78B';
    ctx.fillText(config.ownerRole, leftW + rightW / 2, lowerY + lowerH - W * 0.015);

    ctx.fillStyle = isLight ? '#24364B' : '#182534';
    ctx.fillRect(0, footerY, W, footerH);
    ctx.fillStyle = 'rgba(197,164,91,0.45)';
    ctx.fillRect(0, footerY, W, 2);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${isSquare ? W * 0.02 : W * 0.0225}px "Cinzel", Georgia, serif`;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(config.closingLine.toUpperCase(), W / 2, footerY + footerH * 0.32);

    const ctaText = phoneDisplay ? `${phoneDisplay}  |  Book Project` : config.ctaLabel;
    ctx.font = `700 ${isSquare ? W * 0.0165 : W * 0.0185}px "Manrope", sans-serif`;
    const btnW = Math.min(W * 0.86, ctx.measureText(ctaText).width + W * 0.08);
    const btnH = footerH * 0.36;
    const btnX = (W - btnW) / 2;
    const btnY = footerY + footerH * 0.54;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(btnX, btnY, btnW, btnH);
    ctx.strokeStyle = 'rgba(197,164,91,0.7)';
    ctx.lineWidth = 2;
    ctx.strokeRect(btnX, btnY, btnW, btnH);
    ctx.fillStyle = '#24364B';
    ctx.fillText(ctaText, W / 2, btnY + btnH / 2 + 1);
  }

  ctx.strokeStyle = isLight ? 'rgba(48,52,59,0.12)' : 'rgba(197,164,91,0.3)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, W - 2, H - 2);

  if (config.showCornerFrame) {
    drawCornerBrackets(ctx, W, H);
  }

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  const safeFormat = config.format.replace(':', 'x');
  link.download = `kdn-craft-${config.theme}-${safeFormat}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function buildPromotionalCaption(config: BannerConfig): string {
  const lines = [
    config.companyName,
    config.parentCompany,
    '',
    config.tagline,
    '',
    'COMPLETE BUILDING CONSTRUCTION | PVC INTERIOR & HOME FINISHING',
    ...BANNER_SERVICES.map((s) => `• ${s}`),
    '',
    config.closingLine,
  ];
  if (config.phoneNumber.trim()) {
    lines.push(`Call Now: ${config.phoneNumber.trim()}`);
  }
  if (config.city.trim()) {
    lines.push(`Location: ${config.city.trim()}`);
  }
  lines.push('Book Your Construction Project Today.');
  return lines.join('\n');
}
