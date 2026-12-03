import React from "react";
interface ChildrenProps {
    onClick: () => void;
}
export interface ExcelSheet {
    name: string;
    data: Array<any>;
    headers: string[];
    minColumnWidth?: number;
}
interface BaseProps {
    children: (props: ChildrenProps) => React.ReactNode;
    minColumnWidth?: number;
    fileName?: string;
    onError?: (error: Error) => void;
    onSuccess?: () => void;
}
interface SingleSheetProps extends BaseProps {
    data: Array<any>;
    headers: string[];
    name?: string;
    sheets?: never;
}
interface MultiSheetProps extends BaseProps {
    sheets: ExcelSheet[];
    data?: never;
    headers?: never;
    name?: never;
}
export type ExportAsExcelProps = SingleSheetProps | MultiSheetProps;
declare const ExportAsExcel: (props: ExportAsExcelProps) => import("react/jsx-runtime").JSX.Element;
export default ExportAsExcel;
