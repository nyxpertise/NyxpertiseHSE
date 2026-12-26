import 'server-only';
import ExcelJS from 'exceljs';
import type { Inquiry } from '@/lib/validations/inquiry';
import {
  consent,
  contactEntries,
  type Entry,
  originEntries,
  requestEntries,
  requestTypes,
} from '@/services/inquiry-email';

type Kind = 'contact' | 'devis' | 'demande-demo';

const colors = {
  navy: 'FF062D59',
  blue: 'FF0073B9',
  sky: 'FF7DD3FC',
  ink: 'FF142E4A',
  muted: 'FF607184',
  line: 'FFE1E8EF',
  pale: 'FFF4F8FC',
  white: 'FFFFFFFF',
};
const FONT = 'Arial';
const WIDTH = { label: 30, value: 72 };

const fill = (argb: string): ExcelJS.Fill => ({
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb },
});
const thin = (argb: string): Partial<ExcelJS.Border> => ({
  style: 'thin',
  color: { argb },
});

/** Rough number of lines a text takes in a column of the given width. */
function lines(text: string, width: number) {
  return text
    .split(/\r\n|\r|\n/)
    .reduce(
      (total, line) =>
        total + Math.max(1, Math.ceil(line.length / (width * 1.1))),
      0,
    );
}

export function inquiryTitle(inquiry: Inquiry, kind: Kind) {
  if (kind === 'demande-demo') return requestTypes.demo;
  if (kind === 'devis' && inquiry.requestType === 'contact')
    return requestTypes.devis;
  return requestTypes[inquiry.requestType];
}

/** "demande-de-devis-2026-12-18-entreprise.xlsx" */
export function workbookName(inquiry: Inquiry, kind: Kind, date: Date) {
  const slug = (text: string) =>
    text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40);
  const day = date.toLocaleDateString('sv-SE', {
    timeZone: 'Africa/Casablanca',
  });
  return `${slug(inquiryTitle(inquiry, kind))}-${day}-${slug(inquiry.company) || 'entreprise'}.xlsx`;
}

/** A one-page, print-ready Excel summary of a form request. */
export async function inquiryWorkbook(
  inquiry: Inquiry,
  kind: Kind,
  device = '',
  received = new Date(),
): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'NYXPERTISE HSE';
  workbook.created = received;
  workbook.title = inquiryTitle(inquiry, kind);

  const sheet = workbook.addWorksheet('Demande', {
    views: [{ showGridLines: false }],
    pageSetup: {
      paperSize: 9,
      orientation: 'portrait',
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      horizontalCentered: true,
      margins: {
        left: 0.5,
        right: 0.5,
        top: 0.6,
        bottom: 0.6,
        header: 0.3,
        footer: 0.3,
      },
    },
    headerFooter: {
      oddFooter: '&L&8NYXPERTISE HSE — Document confidentiel&R&8Page &P / &N',
    },
  });
  sheet.columns = [
    { key: 'gap', width: 2 },
    { key: 'label', width: WIDTH.label },
    { key: 'value', width: WIDTH.value },
    { key: 'gap2', width: 2 },
  ];

  const band = (row: ExcelJS.Row, argb: string) => {
    for (let column = 1; column <= 4; column++)
      row.getCell(column).fill = fill(argb);
  };
  const merged = (row: ExcelJS.Row) => {
    sheet.mergeCells(row.number, 2, row.number, 3);
    return row.getCell(2);
  };

  // Header band
  const top = sheet.addRow([]);
  top.height = 14;
  band(top, colors.navy);
  const brand = sheet.addRow([]);
  band(brand, colors.navy);
  Object.assign(merged(brand), {
    value: 'NYXPERTISE HSE',
    font: { name: FONT, size: 10, bold: true, color: { argb: colors.sky } },
  });
  const title = sheet.addRow([]);
  title.height = 34;
  band(title, colors.navy);
  Object.assign(merged(title), {
    value: inquiryTitle(inquiry, kind),
    font: { name: FONT, size: 20, bold: true, color: { argb: colors.white } },
    alignment: { vertical: 'middle' },
  });
  const who = sheet.addRow([]);
  who.height = 20;
  band(who, colors.navy);
  Object.assign(merged(who), {
    value: `${inquiry.name} · ${inquiry.company}`,
    font: { name: FONT, size: 12, color: { argb: 'FFD2E4F5' } },
  });
  const when = sheet.addRow([]);
  when.height = 22;
  band(when, colors.navy);
  const day = received.toLocaleDateString('fr-FR', {
    timeZone: 'Africa/Casablanca',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const hour = received.toLocaleTimeString('fr-FR', {
    timeZone: 'Africa/Casablanca',
    hour: '2-digit',
    minute: '2-digit',
  });
  Object.assign(merged(when), {
    value: `Reçue le ${day} à ${hour} (heure du Maroc)`,
    font: { name: FONT, size: 10, color: { argb: colors.sky } },
    alignment: { vertical: 'top' },
  });
  const accent = sheet.addRow([]);
  accent.height = 5;
  band(accent, colors.blue);

  const section = (label: string) => {
    sheet.addRow([]).height = 14;
    const row = sheet.addRow([]);
    row.height = 24;
    const cell = merged(row);
    Object.assign(cell, {
      value: label.toUpperCase(),
      font: { name: FONT, size: 10, bold: true, color: { argb: colors.blue } },
      alignment: { vertical: 'middle', indent: 1 },
      fill: fill(colors.pale),
      border: { bottom: { style: 'medium', color: { argb: colors.blue } } },
    });
  };
  const entries = (items: readonly Entry[]) => {
    for (const [label, value] of items) {
      const row = sheet.addRow(['', label, value]);
      row.height = Math.max(22, lines(value, WIDTH.value) * 16 + 8);
      const name = row.getCell(2);
      const content = row.getCell(3);
      name.font = { name: FONT, size: 10, color: { argb: colors.muted } };
      content.font = {
        name: FONT,
        size: 11,
        bold: true,
        color: { argb: colors.ink },
      };
      for (const cell of [name, content]) {
        cell.alignment = { vertical: 'middle', wrapText: true, indent: 1 };
        cell.border = { bottom: thin(colors.line) };
      }
      // Clickable e-mail and phone number.
      if (label === 'E-mail')
        content.value = { text: value, hyperlink: `mailto:${value}` };
      if (label === 'Téléphone')
        content.value = {
          text: value,
          hyperlink: `tel:${value.replace(/[^\d+]/g, '')}`,
        };
      if (label === 'E-mail' || label === 'Téléphone')
        content.font = {
          ...content.font,
          color: { argb: colors.blue },
          underline: true,
        };
    }
  };

  section('Coordonnées');
  entries(contactEntries(inquiry));
  section('Demande');
  entries(requestEntries(inquiry));
  section('Message');
  const message = sheet.addRow([]);
  message.height = Math.max(
    40,
    lines(inquiry.message, WIDTH.label + WIDTH.value) * 16 + 16,
  );
  Object.assign(merged(message), {
    value: inquiry.message,
    font: { name: FONT, size: 11, color: { argb: colors.ink } },
    alignment: { vertical: 'top', wrapText: true, indent: 1 },
    border: { bottom: thin(colors.line) },
  });
  const origin = originEntries(inquiry, device);
  if (origin.length) {
    section('Origine de la demande');
    entries(origin);
  }

  sheet.addRow([]).height = 18;
  const foot = sheet.addRow([]);
  Object.assign(merged(foot), {
    value: `${consent}. Document confidentiel : données personnelles à usage interne uniquement.`,
    font: { name: FONT, size: 9, italic: true, color: { argb: colors.muted } },
    alignment: { wrapText: true, indent: 1 },
  });
  foot.height = 28;

  sheet.pageSetup.printArea = `A1:D${sheet.rowCount}`;
  return Buffer.from(await workbook.xlsx.writeBuffer());
}
