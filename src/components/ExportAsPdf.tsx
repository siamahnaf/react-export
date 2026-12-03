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

const ExportAsPdf = (props: ExportAsPdfProps) => {
    const { children, data, headers, foot, sheets, fileName = "reactExport", orientation, onError, onSuccess, ...options } = props;

    validateOrientation(orientation);

    const onPdfHandler = () => {
        try {
            const doc = buildPdf({
                ...options,
                orientation,
                sheets: sheets ?? [{ data: data!, headers: headers!, foot }]
            });
            doc.save(`${fileName.toLowerCase().replace(/ /g, "-")}.pdf`);
            onSuccess?.();
        } catch (error) {
            onError?.(error as Error);
        }
    }
    return <React.Fragment>
        {children?.({
            onClick: onPdfHandler
        })}
    </React.Fragment>
};

export default ExportAsPdf;
