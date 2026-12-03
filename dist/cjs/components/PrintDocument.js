"use strict";
"use client";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
const pdf_1 = require("../utils/pdf");
const PrintDocument = (props) => {
    const { children, data, headers, foot, sheets, orientation } = props, options = __rest(props, ["children", "data", "headers", "foot", "sheets", "orientation"]);
    (0, pdf_1.validateOrientation)(orientation);
    const onPrint = () => {
        const doc = (0, pdf_1.buildPdf)(Object.assign(Object.assign({}, options), { orientation, sheets: sheets !== null && sheets !== void 0 ? sheets : [{ data: data, headers: headers, foot }] }));
        const pdfBlob = doc.output("blob");
        const pdfUrl = URL.createObjectURL(pdfBlob);
        const pdfWindow = window.open(pdfUrl, "_blank");
        if (!pdfWindow) {
            alert("Please enable popups for this website");
        }
        else {
            pdfWindow.addEventListener("load", () => {
                pdfWindow.print();
                URL.revokeObjectURL(pdfUrl);
            });
        }
    };
    return (0, jsx_runtime_1.jsx)(react_1.default.Fragment, { children: children === null || children === void 0 ? void 0 : children({
            onClick: onPrint
        }) });
};
exports.default = PrintDocument;
//# sourceMappingURL=PrintDocument.js.map