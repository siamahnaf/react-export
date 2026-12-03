"use client"
import React from "react";
import * as xlsx from "xlsx";
import { openFileDialog } from "./utilis";
import { Props, ReadData, SheetData } from "./typings";

//Converts keys like "First Name" -> "firstName" and "Age" -> "age"
const toCamelKey = (key: string) => {
    if (key.includes(" ")) {
        const words = key.toLowerCase().split(" ");
        return words[0] + words.slice(1).map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join("");
    }
    return key.charAt(0).toLowerCase() + key.slice(1);
};

const normalizeRows = (rows: ReadData[]) => rows.map((row) => {
    const result: Record<string, any> = {};
    Object.entries(row).forEach(([key, value]) => {
        result[toCamelKey(key)] = value;
    });
    return result;
});


const ExcelToJson = ({ onRead, onReadSheets, sheet = 0, value, children, inputProps, onChange }: Props) => {
    //Ref
    const inputRef = React.useRef<HTMLInputElement>(null);

    //Valid Accept Type
    const validTypes = ["application/vnd.ms-excel", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"];

    //State
    const [isDragging, setIsDragging] = React.useState<boolean>(false);
    const [error, setError] = React.useState<boolean>(false);
    const [file, setFile] = React.useState<File | null>(null);
    const [sheetNames, setSheetNames] = React.useState<string[]>([]);

    const handleChange = async (file: File | undefined) => {
        if (!file) return;
        setFile(file);
        onChange?.(file);
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const workbook = xlsx.read(e.target?.result, { type: "array" });
                const sheets: SheetData[] = workbook.SheetNames.map((name) => ({
                    name,
                    data: normalizeRows(xlsx.utils.sheet_to_json<ReadData>(workbook.Sheets[name]))
                }));
                setSheetNames(workbook.SheetNames);
                setError(false);
                const selected = typeof sheet === "string"
                    ? sheets.find((item) => item.name === sheet)
                    : sheets[sheet];
                onRead?.(selected?.data ?? []);
                onReadSheets?.(sheets);
            } catch {
                setError(true);
            }
        };
        reader.readAsArrayBuffer(file);
    };

    const onInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        await handleChange(e.target.files?.[0]);
        if (inputRef.current) inputRef.current.value = '';
    }

    const handleClickInput = React.useCallback(() => openFileDialog(inputRef), [
        inputRef,
    ]);

    const onFileUpload = React.useCallback((): void => {
        handleClickInput();
    }, [handleClickInput]);

    const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDragIn = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
            setIsDragging(true);
        }
    };

    const handleDragOut = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const droppedFile = e.dataTransfer.files[0];
            if (!validTypes.includes(droppedFile.type)) {
                setError(true);
            } else {
                setError(false);
                handleChange(droppedFile);
            }
        }
    };

    const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        e.dataTransfer.clearData();
    };
    return (
        <>
            <input
                type="file"
                style={{ display: "none" }}
                accept={validTypes.join(",")}
                onChange={onInputChange}
                multiple={false}
                ref={inputRef}
                {...inputProps}
            />
            {children?.({
                onFileUpload,
                dragProps: {
                    onDrop: handleDrop,
                    onDragEnter: handleDragIn,
                    onDragLeave: handleDragOut,
                    onDragOver: handleDrag,
                    onDragStart: handleDragStart
                },
                isDragging,
                error,
                data: value,
                file,
                sheetNames
            })}
        </>
    );
};

export default ExcelToJson;
