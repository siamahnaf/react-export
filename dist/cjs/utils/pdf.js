"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildPdf = exports.toRows = exports.validateOrientation = void 0;
const jspdf_1 = __importDefault(require("jspdf"));
const jspdf_autotable_1 = require("jspdf-autotable");
const ORIENTATIONS = ["landscape", "portrait", "l", "p"];
const validateOrientation = (orientation) => {
    if (orientation && !ORIENTATIONS.includes(orientation)) {
        throw new Error("Orientation can be only 'landscape', 'portrait', 'l' or 'p'.");
    }
};
exports.validateOrientation = validateOrientation;
const toRows = (data) => data.map((item) => Object.values(item));
exports.toRows = toRows;
const SHEET_GAP = 10;
const SHEET_TITLE_HEIGHT = 10;
const buildPdf = (options) => {
    var _a, _b, _c, _d, _e, _f;
    const { sheets, title, theme = "grid", styles, headerStyles, footerStyles, margin, orientation, sheetPageBreak = true } = options;
    (0, exports.validateOrientation)(orientation);
    const doc = new jspdf_1.default({ orientation });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    if (title)
        doc.text(title, pageWidth / 2, 20, { align: "center" });
    //Single table: keep the original layout (title pushes the table margin down on every page)
    if (sheets.length === 1 && !sheets[0].title) {
        const sheet = sheets[0];
        (0, jspdf_autotable_1.autoTable)(doc, {
            theme: (_a = sheet.theme) !== null && _a !== void 0 ? _a : theme,
            head: [sheet.headers],
            body: (0, exports.toRows)(sheet.data),
            foot: sheet.foot ? [sheet.foot] : undefined,
            styles: (_b = sheet.styles) !== null && _b !== void 0 ? _b : styles,
            headStyles: (_c = sheet.headerStyles) !== null && _c !== void 0 ? _c : headerStyles,
            footStyles: (_d = sheet.footerStyles) !== null && _d !== void 0 ? _d : footerStyles,
            margin: Object.assign(Object.assign({}, margin), { top: title ? ((margin === null || margin === void 0 ? void 0 : margin.top) || 30) : margin === null || margin === void 0 ? void 0 : margin.top })
        });
        return doc;
    }
    //Multiple tables: each one is placed below the previous, or on its own page
    const top = (_e = margin === null || margin === void 0 ? void 0 : margin.top) !== null && _e !== void 0 ? _e : 15;
    const bottom = (_f = margin === null || margin === void 0 ? void 0 : margin.bottom) !== null && _f !== void 0 ? _f : 15;
    let y = title ? Math.max(top, 30) : top;
    sheets.forEach((sheet, index) => {
        var _a, _b, _c, _d, _e, _f;
        if (index > 0) {
            const finalY = (_b = (_a = doc.lastAutoTable) === null || _a === void 0 ? void 0 : _a.finalY) !== null && _b !== void 0 ? _b : y;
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
        (0, jspdf_autotable_1.autoTable)(doc, {
            theme: (_c = sheet.theme) !== null && _c !== void 0 ? _c : theme,
            head: [sheet.headers],
            body: (0, exports.toRows)(sheet.data),
            foot: sheet.foot ? [sheet.foot] : undefined,
            styles: (_d = sheet.styles) !== null && _d !== void 0 ? _d : styles,
            headStyles: (_e = sheet.headerStyles) !== null && _e !== void 0 ? _e : headerStyles,
            footStyles: (_f = sheet.footerStyles) !== null && _f !== void 0 ? _f : footerStyles,
            margin: margin,
            startY: y
        });
    });
    return doc;
};
exports.buildPdf = buildPdf;
//# sourceMappingURL=pdf.js.map