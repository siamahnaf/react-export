import jsPDF from "jspdf";
import { autoTable, RowInput, Styles } from "jspdf-autotable";

//Types
export type StylesDefs = Partial<Styles>;
export type PdfTheme = "striped" | "grid" | "plain";
export type Orientation = "landscape" | "portrait" | "l" | "p";

export interface Spacing {
    top?: number;
    right?: number;
    left?: number;
    bottom?: number;
}

export interface PdfSheet {
    data: Array<any>;
    headers: string[];
    title?: string;
    foot?: RowInput;
    theme?: PdfTheme;
    styles?: StylesDefs;
    headerStyles?: StylesDefs;
    footerStyles?: StylesDefs;
}

export interface PdfOptions {
    sheets: PdfSheet[];
    title?: string;
    theme?: PdfTheme;
    styles?: StylesDefs;
    headerStyles?: StylesDefs;
    footerStyles?: StylesDefs;
    margin?: Spacing;
    orientation?: Orientation;
    sheetPageBreak?: boolean;
}

const ORIENTATIONS: Orientation[] = ["landscape", "portrait", "l", "p"];

export const validateOrientation = (orientation?: string) => {
    if (orientation && !ORIENTATIONS.includes(orientation as Orientation)) {
        throw new Error("Orientation can be only 'landscape', 'portrait', 'l' or 'p'.");
    }
};

export const toRows = (data: Array<any>) => data.map((item: Record<string, any>) => Object.values(item));

const SHEET_GAP = 10;
const SHEET_TITLE_HEIGHT = 10;

export const buildPdf = (options: PdfOptions): jsPDF => {
    const { sheets, title, theme = "grid", styles, headerStyles, footerStyles, margin, orientation, sheetPageBreak = true } = options;
    validateOrientation(orientation);

    const doc = new jsPDF({ orientation });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    if (title) doc.text(title, pageWidth / 2, 20, { align: "center" });

    //Single table: keep the original layout (title pushes the table margin down on every page)
    if (sheets.length === 1 && !sheets[0].title) {
        const sheet = sheets[0];
        autoTable(doc, {
            theme: sheet.theme ?? theme,
            head: [sheet.headers],
            body: toRows(sheet.data),
            foot: sheet.foot ? [sheet.foot] : undefined,
            styles: sheet.styles ?? styles,
            headStyles: sheet.headerStyles ?? headerStyles,
            footStyles: sheet.footerStyles ?? footerStyles,
            margin: { ...margin, top: title ? (margin?.top || 30) : margin?.top }
        });
        return doc;
    }

    //Multiple tables: each one is placed below the previous, or on its own page
    const top = margin?.top ?? 15;
    const bottom = margin?.bottom ?? 15;
    let y = title ? Math.max(top, 30) : top;

    sheets.forEach((sheet, index) => {
        if (index > 0) {
            const finalY: number = (doc as any).lastAutoTable?.finalY ?? y;
            y = finalY + SHEET_GAP;
            if (sheetPageBreak || y + SHEET_TITLE_HEIGHT + 20 > pageHeight - bottom) {
                doc.addPage();
                y = top;
            }
        }
        if (sheet.title) {
            doc.text(sheet.title, pageWidth / 2, y + 5, { align: "center" });
            y += SHEET_TITLE_HEIGHT;
        }
        autoTable(doc, {
            theme: sheet.theme ?? theme,
            head: [sheet.headers],
            body: toRows(sheet.data),
            foot: sheet.foot ? [sheet.foot] : undefined,
            styles: sheet.styles ?? styles,
            headStyles: sheet.headerStyles ?? headerStyles,
            footStyles: sheet.footerStyles ?? footerStyles,
            margin: margin,
            startY: y
        });
    });

    return doc;
};
