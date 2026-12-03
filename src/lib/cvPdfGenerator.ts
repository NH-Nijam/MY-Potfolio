import { jsPDF } from 'jspdf';
import type { TailoredCVResult } from '@/lib/cvTailorEngine';

const NAVY: [number, number, number] = [15, 39, 68];
const SLATE_NAVY: [number, number, number] = [30, 58, 95];
const TEXT_DARK: [number, number, number] = [15, 23, 42];
const TEXT_BODY: [number, number, number] = [51, 65, 85];
const TEXT_MUTED: [number, number, number] = [71, 85, 105];
const LINK_BLUE: [number, number, number] = [29, 78, 216];
const BORDER_SLATE: [number, number, number] = [203, 213, 225];
const BORDER_LIGHT: [number, number, number] = [226, 232, 240];

/**
 * Renders any tailored 1-page ATS resume into a crisp selectable-text A4 PDF
 * with working clickable hyperlinks and balanced vertical 1-page spacing.
 */
export function buildTailoredCVPdfDocument(cv: TailoredCVResult): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const marginX = 12;
  const pageWidth = 210;
  const maxWidth = pageWidth - marginX * 2;
  const topY = 11.5;
  const targetBottomY = 283;

  const renderPass = (sectionGap: number, dryRun: boolean): number => {
    let y = topY;

    const drawLine = (x1: number, lineY: number, x2: number, widthMm: number, color: [number, number, number]) => {
      if (dryRun) return;
      doc.setDrawColor(...color);
      doc.setLineWidth(widthMm);
      doc.line(x1, lineY, x2, lineY);
    };

    const drawText = (
      text: string,
      x: number,
      textY: number,
      fontSize: number,
      style: 'normal' | 'bold',
      color: [number, number, number]
    ) => {
      doc.setFont('helvetica', style);
      doc.setFontSize(fontSize);
      if (!dryRun) {
        doc.setTextColor(...color);
        doc.text(text, x, textY);
      }
    };

    const drawLink = (text: string, x: number, linkY: number, fontSize: number, url: string) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(fontSize);
      if (!dryRun) {
        doc.setTextColor(...LINK_BLUE);
        doc.textWithLink(text, x, linkY, { url });
      }
      return doc.getTextWidth(text);
    };

    const drawSectionHeading = (title: string) => {
      drawText(title, marginX, y, 10, 'bold', NAVY);
      y += 1.6;
      drawLine(marginX, y, pageWidth - marginX, 0.35, BORDER_SLATE);
      y += 4.3;
    };

    // 1. Header
    drawText('MD Nijam Hossen', marginX, y + 4.5, 20.5, 'bold', NAVY);
    y += 9.5;
    drawText(cv.headline, marginX, y, 11, 'bold', SLATE_NAVY);
    y += 5;

    // Contact row
    let cx = marginX;
    cx += drawLink('nijamhossen64@gmail.com', cx, y, 9, 'mailto:nijamhossen64@gmail.com');
    drawText('  |  ', cx, y, 9, 'normal', BORDER_SLATE);
    cx += doc.getTextWidth('  |  ');
    cx += drawLink('01786469884', cx, y, 9, 'tel:+8801786469884');
    drawText('  |  ', cx, y, 9, 'normal', BORDER_SLATE);
    cx += doc.getTextWidth('  |  ');
    drawText('Khulna, Bangladesh', cx, y, 9, 'normal', TEXT_BODY);
    y += 4.3;

    // Links row
    const headerLinks = [
      { label: 'Portfolio', url: 'https://nijam.mrlegent99.xyz/' },
      { label: 'Business (NH Soft)', url: 'https://nhsoft.mrlegent99.xyz/' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/md-nijam-hossen-789081264/' },
      { label: 'GitHub', url: 'https://github.com/NH-Nijam' },
    ];
    let lx = marginX;
    headerLinks.forEach((item, idx) => {
      lx += drawLink(item.label, lx, y, 9, item.url);
      if (idx < headerLinks.length - 1) {
        drawText('  |  ', lx, y, 9, 'normal', BORDER_SLATE);
        lx += doc.getTextWidth('  |  ');
      }
    });
    y += 2.8;
    drawLine(marginX, y, pageWidth - marginX, 0.65, NAVY);
    y += sectionGap + 1;

    // 2. Professional Summary
    drawSectionHeading('PROFESSIONAL SUMMARY');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    const summaryLines = doc.splitTextToSize(cv.summary, maxWidth) as string[];
    summaryLines.forEach((line) => {
      drawText(line, marginX, y, 9.5, 'normal', TEXT_BODY);
      y += 4.25;
    });
    y += sectionGap - 1.5;

    // 3. Technical Skills
    drawSectionHeading('TECHNICAL SKILLS');
    cv.skills.forEach((skill) => {
      const labelText = `${skill.group}: `;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.4);
      const labelW = doc.getTextWidth(labelText);

      doc.setFont('helvetica', 'normal');
      const fullLines = doc.splitTextToSize(`${labelText}${skill.items}`, maxWidth) as string[];
      fullLines.forEach((line, i) => {
        if (i === 0) {
          drawText(labelText, marginX, y, 9.4, 'bold', NAVY);
          drawText(line.slice(labelText.length), marginX + labelW + 0.6, y, 9.4, 'normal', TEXT_BODY);
        } else {
          drawText(line, marginX, y, 9.4, 'normal', TEXT_BODY);
        }
        y += 4.2;
      });
      y += 0.4;
    });
    y += sectionGap - 1.5;

    // 4. Professional Experience
    drawSectionHeading('PROFESSIONAL EXPERIENCE');
    drawText(cv.roleTitle, marginX, y, 10.3, 'bold', TEXT_DARK);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    const durText = 'January 2024 – Present';
    const durW = doc.getTextWidth(durText);
    drawText(durText, pageWidth - marginX - durW, y, 9.2, 'bold', TEXT_MUTED);
    y += 4.2;
    drawText('AppStick Limited — Khulna, Bangladesh', marginX, y, 9.4, 'bold', SLATE_NAVY);
    y += 4.5;

    cv.bullets.forEach((bullet) => {
      drawText('•', marginX + 1.2, y, 9.4, 'bold', TEXT_BODY);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.4);
      const bLines = doc.splitTextToSize(bullet, maxWidth - 5.5) as string[];
      bLines.forEach((line) => {
        drawText(line, marginX + 5, y, 9.4, 'normal', TEXT_BODY);
        y += 4.1;
      });
      y += 0.6;
    });
    y += sectionGap - 1.5;

    // 5. Professional Projects
    drawSectionHeading('PROFESSIONAL PROJECTS');
    cv.projects.forEach((project, idx) => {
      drawText(project.title, marginX, y, 9.8, 'bold', TEXT_DARK);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      const linkLabel = 'Live Link';
      const linkW = doc.getTextWidth(linkLabel);
      drawLink(linkLabel, pageWidth - marginX - linkW, y, 8.8, project.link);
      y += 4.1;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.2);
      const descLines = doc.splitTextToSize(project.description, maxWidth) as string[];
      descLines.forEach((line) => {
        drawText(line, marginX, y, 9.2, 'normal', TEXT_BODY);
        y += 3.95;
      });

      const techLabel = 'Tech Stack: ';
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.8);
      const techLabelW = doc.getTextWidth(techLabel);
      drawText(techLabel, marginX, y, 8.8, 'bold', SLATE_NAVY);
      drawText(project.stack, marginX + techLabelW + 0.4, y, 8.8, 'normal', TEXT_MUTED);
      y += 2.3;

      if (idx < cv.projects.length - 1) {
        drawLine(marginX, y, pageWidth - marginX, 0.2, BORDER_LIGHT);
        y += 3.8;
      }
    });
    y += sectionGap;

    // 6. Education & Certifications (2 columns)
    const colGap = 10;
    const colWidth = (maxWidth - colGap) / 2;
    const leftX = marginX;
    const rightX = marginX + colWidth + colGap;
    const bottomStartY = y;

    // Left: Education
    drawText('EDUCATION', leftX, y, 10, 'bold', NAVY);
    drawLine(leftX, y + 1.6, leftX + colWidth, 0.35, BORDER_SLATE);
    let leftY = y + 5.9;
    drawText('Diploma in Computer Engineering', leftX, leftY, 9.5, 'bold', TEXT_DARK);
    leftY += 4.1;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.1);
    const eduLines = doc.splitTextToSize(
      'Mangrove Institute of Science & Technology — Khulna, Bangladesh',
      colWidth
    ) as string[];
    eduLines.forEach((line) => {
      drawText(line, leftX, leftY, 9.1, 'normal', TEXT_MUTED);
      leftY += 4;
    });

    // Right: Certifications
    let rightY = bottomStartY;
    drawText('CERTIFICATIONS', rightX, rightY, 10, 'bold', NAVY);
    drawLine(rightX, rightY + 1.6, rightX + colWidth, 0.35, BORDER_SLATE);
    rightY += 5.9;

    const certs = [
      { title: 'Web Development Course', org: ' — Programming Hero' },
      { title: 'Web Development Internship', org: ' — AppStick Limited' },
    ];
    certs.forEach((c) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.2);
      const tw = doc.getTextWidth(c.title);
      drawText(c.title, rightX, rightY, 9.2, 'bold', TEXT_DARK);
      drawText(c.org, rightX + tw, rightY, 9.2, 'normal', TEXT_BODY);
      rightY += 4.4;
    });

    return Math.max(leftY, rightY);
  };

  // Pass 1: measure with base gap = 5mm, then expand gap proportionally so 1 page fills cleanly
  const baseGap = 5;
  const measuredEnd = renderPass(baseGap, true);
  const availableSlack = Math.max(0, targetBottomY - measuredEnd);
  // There are 5 sectionGap intervals across the page
  const calibratedGap = Math.min(8.8, Math.max(3.6, baseGap + availableSlack / 5));

  // Pass 2: final render
  renderPass(calibratedGap, false);

  return doc;
}

export function downloadTailoredCVAsPDF(cv: TailoredCVResult): void {
  const doc = buildTailoredCVPdfDocument(cv);
  doc.save(`${cv.fileSlug}.pdf`);
}
