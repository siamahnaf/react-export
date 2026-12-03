import jsPDF from "jspdf";
import { RowInput, Styles } from "jspdf-autotable";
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
export declare const validateOrientation: (orientation?: string) => void;
export declare const toRows: (data: Array<any>) => any[][];
export declare const buildPdf: (options: PdfOptions) => jsPDF;
