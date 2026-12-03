import React from "react";
import { RowInput } from "jspdf-autotable";
import { PdfSheet, PdfTheme, StylesDefs, Spacing, Orientation } from "../utils/pdf";
interface ChildrenProps {
    onClick: () => void;
}
interface BaseProps {
    children: (props: ChildrenProps) => React.ReactNode;
    title?: string;
    fileName?: string;
    theme?: PdfTheme;
    styles?: StylesDefs;
    headerStyles?: StylesDefs;
    footerStyles?: StylesDefs;
    margin?: Spacing;
    orientation?: Orientation;
    onError?: (error: Error) => void;
    onSuccess?: () => void;
}
interface SingleSheetProps extends BaseProps {
    data: Array<any>;
    headers: string[];
    foot?: RowInput;
    sheets?: never;
    sheetPageBreak?: never;
}
interface MultiSheetProps extends BaseProps {
    sheets: PdfSheet[];
    sheetPageBreak?: boolean;
    data?: never;
    headers?: never;
    foot?: never;
}
export type ExportAsPdfProps = SingleSheetProps | MultiSheetProps;
declare const ExportAsPdf: (props: ExportAsPdfProps) => import("react/jsx-runtime").JSX.Element;
export default ExportAsPdf;
