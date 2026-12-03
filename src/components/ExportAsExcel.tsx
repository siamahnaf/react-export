"use client"
import React from "react";
import * as xlsx from "xlsx";

//Interface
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

//Excel sheet names: max 31 chars, no []:*?/\ and must be unique (case-insensitive)
const toSheetName = (name: string, index: number, used: Set<string>) => {
    const base = (name || "").replace(/[\[\]:*?\/\\]/g, " ").trim().slice(0, 31) || `Sheet${index + 1}`;
    let result = base;
    let counter = 2;
    while (used.has(result.toLowerCase())) {
        const suffix = ` (${counter++})`;
        result = base.slice(0, 31 - suffix.length) + suffix;
    }
    used.add(result.toLowerCase());
    return result;
};

const buildWorksheet = (headers: string[], data: Array<any>, minColumnWidth: number) => {
    const worksheetData = [headers, ...data.map(obj => Object.values(obj))];
    const ws = xlsx.utils.aoa_to_sheet(worksheetData);
    const cols = [];
    for (let i = 0; i < headers.length; i++) {
        let maxCellWidth = String(headers[i] ?? "").length;
        for (let j = 1; j < worksheetData.length; j++) {
            const cell = ws[xlsx.utils.encode_cell({ r: j, c: i })];
            if (cell && cell.v !== undefined && cell.v !== null) {
                maxCellWidth = Math.max(maxCellWidth, cell.v.toString().length);
            }
        }
        cols.push({ wch: Math.max(maxCellWidth, minColumnWidth) });
    }
    ws["!cols"] = cols;
    return ws;
};

const ExportAsExcel = (props: ExportAsExcelProps) => {
    const { children, data, headers, name = "reactExport", sheets, minColumnWidth = 15, fileName = "reactExport", onError, onSuccess } = props;

    const onExcelExport = () => {
        try {
            const list: ExcelSheet[] = sheets ?? [{ name, data: data!, headers: headers! }];
            if (list.length === 0) throw new Error("At least one sheet is required to export.");
            const wb = xlsx.utils.book_new();
            const used = new Set<string>();
            list.forEach((sheet, index) => {
                const ws = buildWorksheet(sheet.headers, sheet.data, sheet.minColumnWidth ?? minColumnWidth);
                xlsx.utils.book_append_sheet(wb, ws, toSheetName(sheet.name, index, used));
            });
            xlsx.writeFile(wb, `${fileName.toLowerCase().replace(/ /g, "-")}.xlsx`);
            onSuccess?.();
        } catch (error) {
            onError?.(error as Error);
        }
    }

    return (
        <React.Fragment>
            {children?.({
                onClick: onExcelExport
            })}
        </React.Fragment>
    );
};

export default ExportAsExcel;
