import { jsPDF } from 'jspdf';
import { autoTable } from 'jspdf-autotable';
import Chart from 'chart.js/auto';
import {
  PdfReportData,
  STATUS_COLORS,
  formatBookingDates,
  formatBookingStatusLabel,
} from './adminAnalyticsUtils';

function loadLogoDataUrl(src: string): Promise<string | null> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (val: string | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(val);
    };
    const timer = setTimeout(() => finish(null), 4000);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const c = document.createElement('canvas');
        c.width = img.width;
        c.height = img.height;
        const ctx = c.getContext('2d');
        if (!ctx) return finish(null);
        ctx.drawImage(img, 0, 0);
        finish(c.toDataURL('image/png'));
      } catch {
        finish(null);
      }
    };
    img.onerror = () => finish(null);
    img.src = src;
  });
}

async function renderChartToPng(
  width: number,
  height: number,
  config: any
): Promise<string | null> {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  let chart: Chart | null = null;
  try {
    chart = new Chart(ctx, {
      ...config,
      options: {
        ...config.options,
        responsive: false,
        animation: false,
      },
    });
    await new Promise((r) => setTimeout(r, 40));
    return canvas.toDataURL('image/png', 1.0);
  } catch (err) {
    console.error('[pdfReportGenerator] Chart render failed:', err);
    return null;
  } finally {
    chart?.destroy();
  }
}

export async function generateBookingAnalyticsPdf(report: PdfReportData): Promise<void> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;

  // Header Banner (matte black with gold accent strip)
  doc.setFillColor(18, 18, 18);
  doc.rect(0, 0, pageWidth, 34, 'F');
  doc.setFillColor(197, 164, 93);
  doc.rect(0, 34, pageWidth, 1.5, 'F');

  const logoDataUrl = await loadLogoDataUrl('/assets/aistudio/Padmasena_white_logo_9419547d.png');
  if (logoDataUrl) {
    doc.addImage(logoDataUrl, 'PNG', margin, 7, 28, 18);
  }

  const textStartX = logoDataUrl ? margin + 33 : margin;
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('PADMASENA CONVENTION CENTER', textStartX, 14);

  doc.setTextColor(197, 164, 93);
  doc.setFontSize(10);
  doc.text('Booking Analytics Report', textStartX, 20.5);

  doc.setTextColor(220, 220, 220);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(`Period: ${report.periodLabel}`, textStartX, 27);
  doc.text(
    `Generated: ${new Date(report.generatedAt).toLocaleString('en-IN')}`,
    pageWidth - margin,
    27,
    { align: 'right' }
  );

  // Summary KPI Row
  let y = 43;
  doc.setTextColor(24, 24, 24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Summary Overview', margin, y);
  y += 5;

  const kpis = [
    { label: 'Total Bookings', value: String(report.summary.totalBookings) },
    { label: 'Confirmed', value: String(report.summary.confirmedBookings) },
    { label: 'Pending', value: String(report.summary.pendingBookings) },
    { label: 'Rejected', value: String(report.summary.rejectedBookings) },
    { label: 'Cancelled', value: String(report.summary.cancelledBookings) },
  ];
  const cardGap = 3;
  const cardW = (pageWidth - margin * 2 - cardGap * (kpis.length - 1)) / kpis.length;
  kpis.forEach((kpi, idx) => {
    const x = margin + idx * (cardW + cardGap);
    doc.setFillColor(250, 248, 242);
    doc.setDrawColor(197, 164, 93);
    doc.setLineWidth(0.35);
    doc.rect(x, y, cardW, 18, 'FD');
    doc.setTextColor(100, 100, 100);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.text(kpi.label.toUpperCase(), x + cardW / 2, y + 6.5, { align: 'center' });
    doc.setTextColor(20, 20, 20);
    doc.setFontSize(13.5);
    doc.text(kpi.value, x + cardW / 2, y + 14.2, { align: 'center' });
  });
  y += 26;

  // Render Analytics Charts to PNG via offscreen Chart.js
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(24, 24, 24);
  doc.text('Visual Analytics', margin, y);
  y += 4;

  const barSeries = report.barChart.series;
  const barLabels = barSeries.length > 0 ? barSeries.map((s) => s.label) : ['No Data'];
  const barValues = barSeries.length > 0 ? barSeries.map((s) => s.total) : [0];

  const barPng = await renderChartToPng(620, 320, {
    type: 'bar',
    data: {
      labels: barLabels,
      datasets: [
        {
          label: 'Total Bookings',
          data: barValues,
          backgroundColor: '#C5A45D',
          borderRadius: 2,
        },
      ],
    },
    options: {
      plugins: {
        title: { display: true, text: 'Booking Volume', color: '#141414', font: { size: 14, weight: 'bold' } },
        legend: { display: false },
      },
      scales: {
        y: { beginAtZero: true, ticks: { precision: 0 } },
      },
    },
  });

  const trendSeries = report.trendChart.series;
  const trendLabels = trendSeries.length > 0 ? trendSeries.map((s) => s.label) : ['No Data'];
  const linePng = await renderChartToPng(620, 320, {
    type: 'line',
    data: {
      labels: trendLabels,
      datasets: [
        { label: 'Total', data: trendSeries.length > 0 ? trendSeries.map((s) => s.total) : [0], borderColor: '#111111', backgroundColor: '#111111', tension: 0.3 },
        { label: 'Confirmed', data: trendSeries.length > 0 ? trendSeries.map((s) => s.confirmed) : [0], borderColor: '#1E6B4F', backgroundColor: '#1E6B4F', tension: 0.3 },
        { label: 'Pending', data: trendSeries.length > 0 ? trendSeries.map((s) => s.pending) : [0], borderColor: '#C5A45D', backgroundColor: '#C5A45D', tension: 0.3 },
        { label: 'Cancelled', data: trendSeries.length > 0 ? trendSeries.map((s) => s.cancelled) : [0], borderColor: '#7F1D1D', backgroundColor: '#7F1D1D', tension: 0.3 },
      ],
    },
    options: {
      plugins: {
        title: { display: true, text: 'Booking Trend', color: '#141414', font: { size: 14, weight: 'bold' } },
        legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } },
      },
      scales: {
        y: { beginAtZero: true, ticks: { precision: 0 } },
      },
    },
  });

  const statusItems = report.statusDistribution;
  const hasAnyStatus = statusItems.some((s) => s.count > 0);
  const donutPng = await renderChartToPng(620, 320, {
    type: 'doughnut',
    data: {
      labels: hasAnyStatus ? statusItems.map((s) => `${formatBookingStatusLabel(s.status)} (${s.count})`) : ['No Data'],
      datasets: [
        {
          data: hasAnyStatus ? statusItems.map((s) => s.count) : [1],
          backgroundColor: hasAnyStatus ? statusItems.map((s) => STATUS_COLORS[s.status]) : ['#E5E7EB'],
        },
      ],
    },
    options: {
      plugins: {
        title: { display: true, text: 'Booking Status Distribution', color: '#141414', font: { size: 14, weight: 'bold' } },
        legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } },
      },
    },
  });

  const catItems = report.eventCategories.items;
  const catPng = await renderChartToPng(620, 320, {
    type: 'bar',
    data: {
      labels: catItems.length > 0 ? catItems.map((c) => c.category.slice(0, 18)) : ['No Data'],
      datasets: [
        { label: 'Total', data: catItems.length > 0 ? catItems.map((c) => c.total) : [0], backgroundColor: '#141414' },
        { label: 'Confirmed', data: catItems.length > 0 ? catItems.map((c) => c.confirmed) : [0], backgroundColor: '#1E6B4F' },
        { label: 'Pending', data: catItems.length > 0 ? catItems.map((c) => c.pending) : [0], backgroundColor: '#C5A45D' },
      ],
    },
    options: {
      plugins: {
        title: { display: true, text: 'Event Category Breakdown', color: '#141414', font: { size: 14, weight: 'bold' } },
        legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } },
      },
      scales: {
        y: { beginAtZero: true, ticks: { precision: 0 } },
      },
    },
  });

  const chartW = (pageWidth - margin * 2 - 6) / 2;
  const chartH = 48;

  if (barPng) {
    doc.setDrawColor(225, 220, 205);
    doc.rect(margin, y, chartW, chartH);
    doc.addImage(barPng, 'PNG', margin + 1, y + 1, chartW - 2, chartH - 2);
  }
  if (linePng) {
    doc.setDrawColor(225, 220, 205);
    doc.rect(margin + chartW + 6, y, chartW, chartH);
    doc.addImage(linePng, 'PNG', margin + chartW + 7, y + 1, chartW - 2, chartH - 2);
  }
  y += chartH + 5;

  if (donutPng) {
    doc.setDrawColor(225, 220, 205);
    doc.rect(margin, y, chartW, chartH);
    doc.addImage(donutPng, 'PNG', margin + 1, y + 1, chartW - 2, chartH - 2);
  }
  if (catPng) {
    doc.setDrawColor(225, 220, 205);
    doc.rect(margin + chartW + 6, y, chartW, chartH);
    doc.addImage(catPng, 'PNG', margin + chartW + 7, y + 1, chartW - 2, chartH - 2);
  }
  y += chartH + 10;

  // Booking Details Table (multi-page supported automatically)
  if (y > pageHeight - 40) {
    doc.addPage();
    y = 20;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(24, 24, 24);
  doc.text(`Booking Details (${report.bookings.length} Records)`, margin, y);
  y += 3;

  const tableBody =
    report.bookings.length > 0
      ? report.bookings.map((b) => [
          b.referenceCode,
          b.customerName,
          b.phoneNumber,
          b.eventType,
          formatBookingDates(b.eventDates, b.eventDate).join(', '),
          b.hallSelection || 'Main Hall (Hall 1)',
          formatBookingStatusLabel(b.status),
        ])
      : [['—', 'No bookings recorded in the selected reporting period.', '—', '—', '—', '—', '—']];

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin, bottom: 16 },
    head: [['Ref No.', 'Client Name', 'Phone', 'Event Category', 'Event Date', 'Hall', 'Status']],
    body: tableBody,
    styles: {
      fontSize: 7.5,
      cellPadding: 2.5,
      textColor: [30, 30, 30],
      lineColor: [230, 225, 212],
      lineWidth: 0.2,
    },
    headStyles: {
      fillColor: [18, 18, 18],
      textColor: [197, 164, 93],
      fontStyle: 'bold',
      fontSize: 7.5,
    },
    alternateRowStyles: {
      fillColor: [250, 248, 242],
    },
    didDrawPage: (hookData) => {
      const pageCount = doc.getNumberOfPages();
      doc.setFontSize(7.5);
      doc.setTextColor(120, 120, 120);
      doc.text(
        `Padmasena Convention Center  |  ${report.periodLabel}`,
        margin,
        pageHeight - 8
      );
      doc.text(
        `Page ${hookData.pageNumber} of ${pageCount}`,
        pageWidth - margin,
        pageHeight - 8,
        { align: 'right' }
      );
    },
  });

  const safeSlug = `${report.reportType}-${report.startDate}-to-${report.endDate}`.replace(/[^a-zA-Z0-9_-]/g, '');
  doc.save(`padmasena-booking-report-${safeSlug}.pdf`);
}
