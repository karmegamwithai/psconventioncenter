export interface EnquiryCardData {
  referenceCode?: string;
  clientName: string;
  phoneNumber: string;
  email?: string;
  eventCategory?: string;
  eventDate?: string;
  hallSelection?: string;
  guestRoomRequirement?: string;
  expectedGuests?: number;
  message: string;
  submissionDate: string;
  status: string;
  isContactOnly?: boolean;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (val: HTMLImageElement | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(val);
    };
    const timer = setTimeout(() => finish(null), 4000);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => finish(img);
    img.onerror = () => finish(null);
    img.src = src;
  });
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = (text || 'No additional message provided.').split(/\r?\n/);
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }
    let currentLine = words[0];
    for (let i = 1; i < words.length; i++) {
      const testLine = `${currentLine} ${words[i]}`;
      if (ctx.measureText(testLine).width <= maxWidth) {
        currentLine = testLine;
      } else {
        lines.push(currentLine);
        currentLine = words[i];
      }
    }
    lines.push(currentLine);
  }
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function generateEnquirySummaryImage(
  data: EnquiryCardData
): Promise<{ dataUrl: string; blob: Blob }> {
  const width = 1080;
  const padding = 68;
  const innerWidth = width - padding * 2;

  // Measure message height dynamically so the complete message is never truncated
  const measureCanvas = document.createElement('canvas');
  const measureCtx = measureCanvas.getContext('2d');
  if (!measureCtx) {
    throw new Error('Canvas 2D context is not available in this browser.');
  }
  measureCtx.font = '400 28px "Outfit", "Urbanist", Arial, sans-serif';
  const messageLines = wrapText(measureCtx, data.message || 'No additional message provided.', innerWidth - 96);

  const lineHeight = 42;
  const messageBoxHeight = Math.max(150, messageLines.length * lineHeight + 76);

  const detailFields: Array<{ label: string; value: string }> = [
    { label: 'CLIENT NAME', value: data.clientName || 'N/A' },
    { label: 'PHONE NUMBER', value: data.phoneNumber || 'N/A' },
  ];
  if (data.email) detailFields.push({ label: 'EMAIL ADDRESS', value: data.email });
  if (data.eventCategory) detailFields.push({ label: 'EVENT CATEGORY', value: data.eventCategory });
  if (data.eventDate) detailFields.push({ label: 'EVENT DATE', value: data.eventDate });
  if (data.hallSelection) detailFields.push({ label: 'HALL SELECTION', value: data.hallSelection });
  if (data.guestRoomRequirement) detailFields.push({ label: 'GUEST ROOMS', value: data.guestRoomRequirement });
  if (data.expectedGuests && data.expectedGuests > 0) {
    detailFields.push({ label: 'EXPECTED GUESTS', value: String(data.expectedGuests) });
  }
  detailFields.push({ label: 'SUBMITTED ON', value: data.submissionDate });
  detailFields.push({ label: 'STATUS', value: (data.status || 'PENDING').toUpperCase() });

  const rowsCount = Math.ceil(detailFields.length / 2);
  const detailsHeight = rowsCount * 102 + 24;
  const height = Math.max(1350, 410 + detailsHeight + messageBoxHeight + 170);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to initialize canvas rendering context.');
  }

  // Background — luxury matte charcoal black with subtle vertical depth
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#0E0E0E');
  bgGrad.addColorStop(0.5, '#141414');
  bgGrad.addColorStop(1, '#090909');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Outer fine gold frame
  ctx.strokeStyle = 'rgba(197, 164, 93, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, width - 56, height - 56);

  ctx.strokeStyle = 'rgba(197, 164, 93, 0.22)';
  ctx.lineWidth = 1;
  ctx.strokeRect(40, 40, width - 80, height - 80);

  // Top gold accent bar
  ctx.fillStyle = '#C5A45D';
  ctx.fillRect(28, 28, width - 56, 8);

  // Header Logo
  const logo = await loadImage('/assets/aistudio/Padmasena_white_logo_9419547d.png');
  let cursorY = 76;
  if (logo) {
    const logoHeight = 76;
    const logoWidth = (logo.width / Math.max(1, logo.height)) * logoHeight;
    ctx.drawImage(logo, (width - logoWidth) / 2, cursorY, logoWidth, logoHeight);
    cursorY += logoHeight + 22;
  }

  // Brand title
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 40px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('PADMASENA CONVENTION CENTER', width / 2, cursorY + 12);
  cursorY += 36;

  ctx.fillStyle = '#C5A45D';
  ctx.font = '600 18px "Outfit", Arial, sans-serif';
  ctx.fillText(
    data.isContactOnly ? 'CLIENT CONTACT ENQUIRY SUMMARY' : 'BOOKING ENQUIRY SUMMARY',
    width / 2,
    cursorY + 18
  );
  cursorY += 48;

  // Gold divider
  ctx.strokeStyle = 'rgba(197, 164, 93, 0.4)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padding + 60, cursorY);
  ctx.lineTo(width - padding - 60, cursorY);
  ctx.stroke();
  cursorY += 34;

  // Prominent Reference Number Badge
  const refBoxW = 540;
  const refBoxH = 88;
  drawRoundedRect(ctx, (width - refBoxW) / 2, cursorY, refBoxW, refBoxH, 4);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#C5A45D';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#6B7280';
  ctx.font = '700 14px "Outfit", Arial, sans-serif';
  ctx.fillText('BOOKING REFERENCE NUMBER', width / 2, cursorY + 28);

  ctx.fillStyle = '#111111';
  ctx.font = '700 34px "Courier New", monospace';
  ctx.fillText(data.referenceCode || 'CONTACT ENQUIRY', width / 2, cursorY + 68);
  cursorY += refBoxH + 40;

  // White elevated details card
  drawRoundedRect(ctx, padding, cursorY, innerWidth, detailsHeight, 6);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#C5A45D';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = 'left';
  const colW = (innerWidth - 72) / 2;
  detailFields.forEach((field, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const fx = padding + 36 + col * (colW + 16);
    const fy = cursorY + 42 + row * 100;

    ctx.fillStyle = '#8A6F32';
    ctx.font = '700 14px "Outfit", Arial, sans-serif';
    ctx.fillText(field.label, fx, fy);

    ctx.fillStyle = '#141414';
    ctx.font = '600 24px "Outfit", Arial, sans-serif';
    const maxFieldWidth = colW - 18;
    const displayVal =
      ctx.measureText(field.value).width > maxFieldWidth
        ? `${field.value.slice(0, 26)}...`
        : field.value;
    ctx.fillText(displayVal, fx, fy + 34);

    if (row < rowsCount - 1) {
      ctx.strokeStyle = '#ECE7DA';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padding + 36, fy + 56);
      ctx.lineTo(width - padding - 36, fy + 56);
      ctx.stroke();
    }
  });

  cursorY += detailsHeight + 32;

  // Message panel
  drawRoundedRect(ctx, padding, cursorY, innerWidth, messageBoxHeight, 6);
  ctx.fillStyle = '#FAF8F2';
  ctx.fill();
  ctx.strokeStyle = 'rgba(197, 164, 93, 0.7)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Left gold bar accent
  ctx.fillStyle = '#C5A45D';
  ctx.fillRect(padding, cursorY, 8, messageBoxHeight);

  ctx.fillStyle = '#8A6F32';
  ctx.font = '700 15px "Outfit", Arial, sans-serif';
  ctx.fillText('CLIENT MESSAGE', padding + 42, cursorY + 38);

  ctx.fillStyle = '#1B1B1B';
  ctx.font = '400 28px "Outfit", "Urbanist", Arial, sans-serif';
  messageLines.forEach((line, idx) => {
    ctx.fillText(line, padding + 42, cursorY + 84 + idx * lineHeight);
  });

  cursorY += messageBoxHeight + 48;

  // Footer
  ctx.textAlign = 'center';
  ctx.strokeStyle = 'rgba(197, 164, 93, 0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padding, cursorY);
  ctx.lineTo(width - padding, cursorY);
  ctx.stroke();

  ctx.fillStyle = '#C5A45D';
  ctx.font = '600 19px "Outfit", Arial, sans-serif';
  ctx.fillText('Palur Village, Chengalpattu District, Tamil Nadu - 603101', width / 2, cursorY + 40);

  ctx.fillStyle = '#D4D4D4';
  ctx.font = '500 17px "Outfit", Arial, sans-serif';
  ctx.fillText('Phone: +91 93846 91753  |  enquiry@psconventioncenter.com', width / 2, cursorY + 72);

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Failed to render PNG'))), 'image/png');
  });

  return { dataUrl, blob };
}

export function buildWhatsAppPrefilledText(data: EnquiryCardData): string {
  const lines = [
    '*PADMASENA CONVENTION CENTER*',
    data.isContactOnly ? '_Client Contact Enquiry Summary_' : '_Booking Enquiry Summary_',
    '',
    data.referenceCode ? `*Reference No:* ${data.referenceCode}` : '',
    `*Client Name:* ${data.clientName}`,
    `*Phone:* ${data.phoneNumber}`,
    data.email ? `*Email:* ${data.email}` : '',
    data.eventCategory ? `*Event Category:* ${data.eventCategory}` : '',
    data.eventDate ? `*Event Date:* ${data.eventDate}` : '',
    data.hallSelection ? `*Hall Selection:* ${data.hallSelection}` : '',
    data.guestRoomRequirement ? `*Guest Rooms:* ${data.guestRoomRequirement}` : '',
    data.expectedGuests && data.expectedGuests > 0 ? `*Expected Guests:* ${data.expectedGuests}` : '',
    `*Status:* ${(data.status || 'PENDING').toUpperCase()}`,
    `*Submitted:* ${data.submissionDate}`,
    '',
    '*Message:*',
    data.message || 'No additional message provided.',
  ].filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''));

  return lines.join('\n');
}
