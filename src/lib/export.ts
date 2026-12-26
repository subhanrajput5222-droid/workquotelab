import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import type { PdfReportSection } from './types';

function sanitizeFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64) || 'workquotelab-report';
}

export function downloadCsv(filename: string, headers: string[], rows: (string | number)[][]): void {
  const escapeCell = (cell: string | number): string => {
    if (typeof cell === 'number') {
      return Number.isFinite(cell) ? String(cell) : '';
    }
    let str = String(cell ?? '');
    if (/^[=+\-@\t\r]/.test(str)) {
      str = `'${str}`;
    }
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const lines = [headers.map(escapeCell).join(',')];
  for (const row of rows) {
    lines.push(row.map(escapeCell).join(','));
  }
  const blob = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  triggerBlobDownload(blob, `${sanitizeFilename(filename)}.csv`);
}

export function downloadXlsx(
  filename: string,
  sheets: { name: string; headers: string[]; rows: (string | number)[][]; colWidths?: number[] }[]
): void {
  const workbook = XLSX.utils.book_new();
  sheets.forEach((sheet) => {
    const data = [sheet.headers, ...sheet.rows];
    const ws = XLSX.utils.aoa_to_sheet(data);
    ws['!cols'] = sheet.headers.map((header, idx) => {
      if (sheet.colWidths?.[idx]) return { wch: sheet.colWidths[idx] };
      const maxLen = Math.max(
        header.length,
        ...sheet.rows.slice(0, 40).map((r) => String(r[idx] ?? '').length)
      );
      return { wch: Math.min(Math.max(maxLen + 3, 12), 42) };
    });
    const safeSheetName = sheet.name.slice(0, 31).replace(/[\\/?*[\]:]/g, ' ');
    XLSX.utils.book_append_sheet(workbook, ws, safeSheetName);
  });
  const wbout = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([wbout], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  triggerBlobDownload(blob, `${sanitizeFilename(filename)}.xlsx`);
}

export function downloadPdfReport(
  filename: string,
  title: string,
  subtitle: string,
  sections: PdfReportSection[],
  footerNote?: string
): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  // Header band
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 82, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('WorkQuoteLab', margin, 32);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225);
  doc.text('workquotelab.online  ·  Know Your Costs. Quote With Confidence.', margin, 48);
  doc.text(`Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}`, pageWidth - margin, 32, {
    align: 'right',
  });

  y = 112;
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  const titleLines = doc.splitTextToSize(title, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 22;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  const subLines = doc.splitTextToSize(subtitle, contentWidth);
  doc.text(subLines, margin, y);
  y += subLines.length * 14 + 14;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 64) {
      doc.addPage();
      y = margin;
    }
  };

  for (const section of sections) {
    ensureSpace(48);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(section.title, margin, y);
    y += 6;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.75);
    doc.line(margin, y, pageWidth - margin, y);
    y += 14;

    for (const row of section.rows) {
      ensureSpace(row.note ? 34 : 22);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(51, 65, 85);
      const labelLines = doc.splitTextToSize(row.label, contentWidth * 0.62);
      doc.text(labelLines, margin, y);

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 23, 42);
      doc.text(row.value, pageWidth - margin, y, { align: 'right' });

      const lineAdvance = Math.max(labelLines.length * 13, 14);
      if (row.note) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(100, 116, 139);
        const noteLines = doc.splitTextToSize(row.note, contentWidth * 0.72);
        doc.text(noteLines, margin, y + lineAdvance - 2);
        y += lineAdvance + noteLines.length * 10 + 4;
      } else {
        y += lineAdvance + 4;
      }

      doc.setDrawColor(241, 245, 249);
      doc.line(margin, y - 4, pageWidth - margin, y - 4);
    }
    y += 14;
  }

  const disclaimer =
    footerNote ||
    'Educational estimate only. Verify tax, statutory, insurance, and labor requirements with a qualified local accountant or adviser before issuing binding quotes.';

  ensureSpace(48);
  doc.setDrawColor(203, 213, 225);
  doc.line(margin, pageHeight - 54, pageWidth - margin, pageHeight - 54);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  const footLines = doc.splitTextToSize(disclaimer, contentWidth - 40);
  doc.text(footLines, margin, pageHeight - 40);

  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(`Page ${i} of ${pageCount}`, pageWidth - margin, pageHeight - 40, { align: 'right' });
  }

  doc.save(`${sanitizeFilename(filename)}.pdf`);
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function triggerPrint(): void {
  window.print();
}
