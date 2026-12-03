"use client"
import React from "react";
import { RowInput } from "jspdf-autotable";
import { buildPdf, validateOrientation, PdfSheet, PdfTheme, StylesDefs, Spacing, Orientation } from "../utils/pdf";

//Interface
interface ChildrenProps {
    onClick: () => void;
}
interface BaseProps {
    children: (props: ChildrenProps) => React.ReactNode;
    title?: string;
    theme?: PdfTheme;
    styles?: StylesDefs;
    headerStyles?: StylesDefs;
    footerStyles?: StylesDefs;
    margin?: Spacing;
    orientation?: Orientation;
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
export type PrintDocumentProps = SingleSheetProps | MultiSheetProps;

const PrintDocument = (props: PrintDocumentProps) => {
    const { children, data, headers, foot, sheets, orientation, ...options } = props;

    validateOrientation(orientation);

    const onPrint = () => {
        const doc = buildPdf({
            ...options,
            orientation,
            sheets: sheets ?? [{ data: data!, headers: headers!, foot }]
        });
        const pdfBlob = doc.output("blob");
        const pdfUrl = URL.createObjectURL(pdfBlob);
        const pdfWindow = window.open(pdfUrl, "_blank");
        if (!pdfWindow) {
            alert("Please enable popups for this website");
        } else {
            pdfWindow.addEventListener("load", () => {
                pdfWindow.print();
                URL.revokeObjectURL(pdfUrl);
            });
        }
    }
    return <React.Fragment>
        {children?.({
            onClick: onPrint
        })}
    </React.Fragment>
};

export default PrintDocument;
