"use strict";
"use client";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
const xlsx = __importStar(require("xlsx"));
//Excel sheet names: max 31 chars, no []:*?/\ and must be unique (case-insensitive)
const toSheetName = (name, index, used) => {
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
const buildWorksheet = (headers, data, minColumnWidth) => {
    var _a;
    const worksheetData = [headers, ...data.map(obj => Object.values(obj))];
    const ws = xlsx.utils.aoa_to_sheet(worksheetData);
    const cols = [];
    for (let i = 0; i < headers.length; i++) {
        let maxCellWidth = String((_a = headers[i]) !== null && _a !== void 0 ? _a : "").length;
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
const ExportAsExcel = (props) => {
    const { children, data, headers, name = "reactExport", sheets, minColumnWidth = 15, fileName = "reactExport", onError, onSuccess } = props;
    const onExcelExport = () => {
        try {
            const list = sheets !== null && sheets !== void 0 ? sheets : [{ name, data: data, headers: headers }];
            if (list.length === 0)
                throw new Error("At least one sheet is required to export.");
            const wb = xlsx.utils.book_new();
            const used = new Set();
            list.forEach((sheet, index) => {
                var _a;
                const ws = buildWorksheet(sheet.headers, sheet.data, (_a = sheet.minColumnWidth) !== null && _a !== void 0 ? _a : minColumnWidth);
                xlsx.utils.book_append_sheet(wb, ws, toSheetName(sheet.name, index, used));
            });
            xlsx.writeFile(wb, `${fileName.toLowerCase().replace(/ /g, "-")}.xlsx`);
            onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess();
        }
        catch (error) {
            onError === null || onError === void 0 ? void 0 : onError(error);
        }
    };
    return ((0, jsx_runtime_1.jsx)(react_1.default.Fragment, { children: children === null || children === void 0 ? void 0 : children({
            onClick: onExcelExport
        }) }));
};
exports.default = ExportAsExcel;
//# sourceMappingURL=ExportAsExcel.js.map