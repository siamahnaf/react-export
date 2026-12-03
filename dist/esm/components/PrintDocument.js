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
import { jsx as _jsx } from "react/jsx-runtime";
import React from "react";
import { buildPdf, validateOrientation } from "../utils/pdf";
const PrintDocument = (props) => {
    const { children, data, headers, foot, sheets, orientation } = props, options = __rest(props, ["children", "data", "headers", "foot", "sheets", "orientation"]);
    validateOrientation(orientation);
    const onPrint = () => {
        const doc = buildPdf(Object.assign(Object.assign({}, options), { orientation, sheets: sheets !== null && sheets !== void 0 ? sheets : [{ data: data, headers: headers, foot }] }));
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
    return _jsx(React.Fragment, { children: children === null || children === void 0 ? void 0 : children({
            onClick: onPrint
        }) });
};
export default PrintDocument;
//# sourceMappingURL=PrintDocument.js.map