<br/>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/siamahnaf/assets-kit/main/logo/logo-white.png">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/siamahnaf/assets-kit/main/logo/logo-black.png">
  <img alt="Siam Ahnaf" src="https://raw.githubusercontent.com/siamahnaf/assets-kit/main/logo/logo-black.png" height="auto" width="240">
</picture>
<br/> <br/>

# @siamf/react-export
A React package that simplifies data exporting and clipboard management. It provides react component for printing documents, exporting data as PDF, Excel, and CSV, as well as copying text and structured data to the clipboard.

<a href="https://www.buymeacoffee.com/siamahnaf" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 60px !important;width: 217px !important;" ></a>

- Small Size
- All Export Formate
- Export As PDF
- Export As CSV
- Export As Excel
- Copy table data to Clipboard
- Copy any text to clipboard
- Excel or Sheet to JSON converter
- Multi-sheet support (Excel export, PDF export/print and Excel to JSON)

### What's new on version 4.2.0
- Multi-sheet support for `ExportAsExcel` with the new `sheets` prop
- Multiple tables in one document for `ExportAsPdf` and `PrintDocument` with the new `sheets` and `sheetPageBreak` props
- `ExcelToJson` now reads every sheet of a workbook: new `onReadSheets` and `sheet` props, and `sheetNames` in the render props
- Updated to `jspdf@4` and `jspdf-autotable@5`
- `StylesDefs` now uses the full `jspdf-autotable` styles type (e.g. `fontStyle: "bolditalic"`, `halign: "justify"`, custom fonts, object `cellPadding`)
- Types are now exported: `ExcelSheet`, `PdfSheet`, `SheetData`, `StylesDefs` and the component props types

### What's new on version 4.1.1
- Update `CopyTextClipboard` for managing copy status internally
- Update `CopyToClipboard` for managing copy status internally
- Now you will `isCopied` return props for both component
- Added new props `resetDuration` for resetting time of copy status


# Installation

```bash
$ npm i @siamf/react-export
```

```javascript
import { ExportAsExcel, ExportAsPdf, ExportAsCsv, CopyToClipboard, CopyTextToClipboard, PrintDocument, ExcelToJson } from "@siamf/react-export";


//Export as Excel Sheet
<ExportAsExcel
    data={data}
    headers={["Name", "Age", "Something"]}
>
    {(props)=> (
      <button {...props}>
        Export as Excel
      </button>
    )}
</ExportAsExcel>

//Export as pdf
<ExportAsPdf
    data={data}
    headers={["CreatedBy", "Age", "Something Else"]}
    headerStyles={{ fillColor: "red" }}
    title="Sections List"
>
    {(props)=> (
      <button {...props}>
        Export as PDF
      </button>
    )}
</ExportAsPdf>

//Export as CSV
<ExportAsCsv
    data={data}
>
    {(props)=> (
      <button {...props}>Hello World</button>
    )}
</ExportAsCsv>

//Copy to clipboard (Array or Table)
<CopyToClipboard
    data={data}
    headers={["CreatedBy", "Age", "Something Else"]}
>
    {(props)=> (
      <button onClick={props.onClick}>
        {props.isCopied ? "Copied Document" : "Copy Document" }
      </button>
    )}
</CopyToClipboard>

//Copy to clipboard (text)
<CopyTextToClipboard text="Hello World">
    {(props)=> (
      <button onClick={props.onClick}>
        {props.isCopied ? "Copied Text" : "Copy Text"}
      </button>
    )}
</CopyTextToClipboard>


//Print data
<PrintDocument
    data={data}
    headers={["CreatedBy", "Age", "Something Else"]}
>
    {(props)=> (
      <button {...props}>
        Copy Text
      </button>
    )}
</PrintDocument>

//Excel to json converter or Read Excel File
<ExcelToJson>
    {({
        isDragging,
        dragProps,
        onFileUpload,
        error,
        data,
        file
    }) => (
        <div {...dragProps} onClick={onFileUpload}>
            Upload Excel File
        </div>
    )}
</ExcelToJson>
```

## Multi-sheet usage

```javascript
import { ExportAsExcel, ExportAsPdf, PrintDocument, ExcelToJson } from "@siamf/react-export";

//Excel file with multiple sheets
<ExportAsExcel
    fileName="Report"
    sheets={[
        { name: "Users", data: users, headers: ["Name", "Age"] },
        { name: "Orders", data: orders, headers: ["Id", "Total"], minColumnWidth: 10 }
    ]}
>
    {(props)=> (
      <button {...props}>
        Export as Excel
      </button>
    )}
</ExportAsExcel>

//PDF with multiple tables (each table starts on a new page by default)
<ExportAsPdf
    title="Monthly Report"
    sheets={[
        { title: "Users", data: users, headers: ["Name", "Age"] },
        { title: "Orders", data: orders, headers: ["Id", "Total"], foot: ["", "1200"] }
    ]}
    sheetPageBreak={false} //Put tables one after another instead
>
    {(props)=> (
      <button {...props}>
        Export as PDF
      </button>
    )}
</ExportAsPdf>

//Read every sheet of an Excel file
<ExcelToJson
    onReadSheets={(sheets) => console.log(sheets)} //[{ name: "Users", data: [...] }, { name: "Orders", data: [...] }]
    onRead={(data) => console.log(data)} //Rows of the sheet chosen by the `sheet` prop (first sheet by default)
    sheet="Orders"
>
    {({ dragProps, onFileUpload, sheetNames }) => (
        <div {...dragProps} onClick={onFileUpload}>
            Upload Excel File {sheetNames.length > 0 && `(${sheetNames.join(", ")})`}
        </div>
    )}
</ExcelToJson>
```

`PrintDocument` takes the same `sheets` and `sheetPageBreak` props as `ExportAsPdf`.

# Options
## ExportAsExcel

<table width="100%">
  <tr>
    <th> Name </th>
    <th> Types </th>
    <th> Default </th>
  </tr>
  <tr>
    <td> chilren </td>
    <td> ReactNode (Required) </td>
    <td> </td>
  </tr>
   <tr>
    <td> data </td>
    <td> Array (Required) </td>
    <td> </td>
  </tr>
   <tr>
    <td> headers </td>
    <td> string[] (Required) </td>
    <td> </td>
  </tr>
   <tr>
    <td> name </td>
    <td> string (Optional) </td>
    <td> reactExportTable </td>
  </tr>
   <tr>
    <td> minColumnWidth </td>
    <td> number (Optional) </td>
    <td> 15 </td>
  </tr>
  <tr>
    <td> fileName </td>
    <td> string (Optional) </td>
    <td> reactExportTable </td>
  </tr>
  <tr>
    <td> sheets </td>
    <td> ExcelSheet[] (Optional) </td>
    <td> Use instead of <code>data</code>, <code>headers</code> and <code>name</code> to export multiple sheets </td>
  </tr>
  <tr>
    <td> onError </td>
    <td> (error:Error)=>void (Optional) </td>
    <td> </td>
  </tr>
  <tr>
    <td> onSuccess </td>
    <td> ()=>void (Optional) </td>
    <td>  </td>
  </tr>
</table>

`data` and `headers` are required unless `sheets` is given.

### ExcelSheet
- `name: string` // Sheet name. Invalid characters are replaced, it is cut to 31 characters and duplicates get a suffix like `Users (2)`
- `data: Array`
- `headers: string[]`
- `minColumnWidth?: number` // Overrides the component's `minColumnWidth` for this sheet

## ExportAsPdf

<table width="100%">
  <tr>
    <th> Name </th>
    <th> Types </th>
    <th> Default </th>
  </tr>
  <tr>
    <td> chilren </td>
    <td> ReactNode (Required) </td>
    <td> </td>
  </tr>
   <tr>
    <td> data </td>
    <td> Array (Required) </td>
    <td> </td>
  </tr>
   <tr>
    <td> headers </td>
    <td> string[] (Required) </td>
    <td> </td>
  </tr>
   <tr>
    <td> foot </td>
    <td> string[] (Optional) </td>
    <td> </td>
  </tr>
   <tr>
    <td> title </td>
    <td> string (Optional) </td>
    <td> </td>
  </tr>
  <tr>
    <td> fileName </td>
    <td> string (Optional) </td>
    <td> reactExportTable </td>
  </tr>
   <tr>
    <td> theme </td>
    <td> "striped" | "grid" | "plain" (Optional) </td>
    <td> "grid" </td>
  </tr>
  <tr>
    <td> styles </td>
    <td> StylesDefs (Optional) </td>
    <td> </td>
  </tr>
  <tr>
    <td> headerStyles </td>
    <td> StylesDefs (Optional) </td>
    <td> </td>
  </tr>
  <tr>
    <td> footerStyles </td>
    <td> StylesDefs (Optional) </td>
    <td> </td>
  </tr>
   <tr>
    <td> margin </td>
    <td> Margin (Optional) </td>
    <td> </td>
  </tr>
  <tr>
    <td> orientation </td>
    <td> Orientation (Optional). Format is- "landscape" | "portrait" | "l" | "p" </td>
    <td>  </td>
  </tr>
  <tr>
    <td> sheets </td>
    <td> PdfSheet[] (Optional) </td>
    <td> Use instead of <code>data</code>, <code>headers</code> and <code>foot</code> to put multiple tables in one PDF </td>
  </tr>
  <tr>
    <td> sheetPageBreak </td>
    <td> boolean (Optional) </td>
    <td> true </td>
  </tr>
  <tr>
    <td> onError </td>
    <td> (error:Error)=>void (Optional) </td>
    <td> </td>
  </tr>
  <tr>
    <td> onSuccess </td>
    <td> ()=>void (Optional) </td>
    <td>  </td>
  </tr>
</table>

`data` and `headers` are required unless `sheets` is given. With `sheets`, `title` is printed once at the top of the first page and `sheetPageBreak` decides whether each table starts on a new page.

### PdfSheet
- `data: Array`
- `headers: string[]`
- `title?: string` // Printed above this table
- `foot?: RowInput`
- `theme?`, `styles?`, `headerStyles?`, `footerStyles?` // Override the component's values for this table

### StylesDefs
Any `jspdf-autotable` style, for example:
- `font: 'helvetica'|'times'|'courier'|string = 'helvetica'`
- `fontStyle: 'normal'|'bold'|'italic'|'bolditalic' = 'normal'`
- `overflow: 'linebreak'|'ellipsize'|'visible'|'hidden' = 'linebreak'`
- `fillColor: Color? = null`
- `textColor: Color? = 20`
- `cellWidth: 'auto'|'wrap'|number = 'auto'`
- `minCellWidth: number? = 10`
- `minCellHeight: number = 0`
- `halign: 'left'|'center'|'right'|'justify' = 'left'`
- `valign: 'top'|'middle'|'bottom' = 'top'`
- `fontSize: number = 10`
- `cellPadding: Padding = 10`
- `lineColor: Color = 10`
- `lineWidth: border = 0` // If 0, no border is drawn

### Margin

- `top: number`
- `right: number`
- `bottom: number`
- `left: number`

### Theme

You find this three type theme-

<img src="https://raw.githubusercontent.com/siamahnaf/assets-kit/main/screenshots/react-export.png" alt="Theme"/>


## ExportAsCsv

<table width="100%">
 <tr>
    <th> Name </th>
    <th> Types </th>
    <th> Default </th>
  </tr>
  <tr>
    <td> chilren </td>
    <td> ReactNode (Required) </td>
    <td> </td>
  </tr>
   <tr>
    <td> data </td>
    <td> Array (Required) </td>
    <td> </td>
  </tr>
   <tr>
    <td> fileName </td>
    <td> String (Optional) </td>
    <td> Custom CSV File Name </td>
  </tr>
  <tr>
    <td> onError </td>
    <td> (error:Error)=>void (Optional) </td>
    <td> </td>
  </tr>
  <tr>
    <td> onSuccess </td>
    <td> ()=>void (Optional) </td>
    <td>  </td>
  </tr>
</table>

## CopyToClipboard

<table width="100%">
  <tr>
    <th> Name </th>
    <th> Types </th>
    <th> Default </th>
  </tr>
  <tr>
    <td> chilren </td>
    <td> ReactNode (Required) </td>
    <td> </td>
  </tr>
   <tr>
    <td> data </td>
    <td> Array (Required) </td>
    <td> </td>
  </tr>
   <tr>
    <td> headers </td>
    <td> string[] (Required) </td>
    <td> </td>
  </tr>
   <tr>
    <td> onCopied </td>
    <td> Function (Optional) </td>
    <td> When copy will be success </td>
  </tr>
   <tr>
    <td> onFailed </td>
    <td> Funtion (Optional) </td>
    <td> When copy will be failed </td>
  </tr>
  <tr>
    <td> resetDuration </td>
    <td> Number(Optional) </td>
    <td> The time resetting copy status </td>
  </tr>
</table>

## CopyTextToClipboard

<table width="100%">
  <tr>
    <th> Name </th>
    <th> Types </th>
    <th> Default </th>
  </tr>
  <tr>
    <td> chilren </td>
    <td> ReactNode (Required) </td>
    <td> </td>
  </tr>
   <tr>
    <td> text </td>
    <td> string (Required) </td>
    <td> </td>
  </tr>
   <tr>
    <td> headers </td>
    <td> string[] (Required) </td>
    <td> </td>
  </tr>
   <tr>
    <td> onCopied </td>
    <td> Function (Optional) </td>
    <td> When copy will be success </td>
  </tr>
   <tr>
    <td> onFailed </td>
    <td> Funtion (Optional) </td>
    <td> When copy will be failed </td>
  </tr>
  <tr>
    <td> resetDuration </td>
    <td> Number(Optional) </td>
    <td> The time resetting copy status </td>
  </tr>
</table>


## PrintDocument 

- Same as `ExportAsPdf` Component!

## ExcelToJson

### Props
<table width="100%">
  <tr>
    <th> Name </th>
    <th> Types </th>
    <th> Description </th>
    <th> Required/Optional </th>
  </tr>
  <tr>
    <td> onRead </td>
    <td> (data: Array<any>) => void </td>
    <td> For listening converted data of one sheet (see <code>sheet</code>) </td>
    <td> Optional </td>
  </tr>
  <tr>
    <td> onReadSheets </td>
    <td> (sheets: { name: string; data: Array<any> }[]) => void </td>
    <td> For listening converted data of every sheet in the workbook </td>
    <td> Optional </td>
  </tr>
  <tr>
    <td> sheet </td>
    <td> string | number </td>
    <td> Sheet name or index passed to <code>onRead</code>. Default: <code>0</code> (first sheet) </td>
    <td> Optional </td>
  </tr>
  <tr>
    <td> value </td>
    <td> Array<any> </td>
    <td> Default Value </td>
    <td> Required </td>
  </tr>
  <tr>
    <td> children </td>
    <td> (props: ExportInterface) => React.ReactNode </td>
    <td> UI for drop zone </td>
    <td> Required </td>
  </tr>
  <tr>
    <td> inputProps </td>
    <td> React.HTMLProps<HTMLInputElement> </td>
    <td> Input Props for input field </td>
    <td> Optional </td>
  </tr>
   <tr>
    <td> onChange </td>
    <td> (file: File | null) => void </td>
    <td> Listener for on file change </td>
    <td> optional </td>
  </tr>
</table>

### Exported Options
<table width="100%">
  <tr>
    <th> Name </th>
    <th> Types </th>
    <th> Description </th>
  </tr>
  <tr>
    <td> dragProps </td>
    <td> object </td>
    <td> Native element props for drag and drop feature </td>
  </tr>
   <tr>
    <td> isDragging </td>
    <td> boolean </td>
    <td> For listening is file is dragging on dropzone </td>
  </tr>
   <tr>
    <td> onFileUpload </td>
    <td> () => void </td>
    <td> Called when an element is clicks and triggers to open a file dialog </td>
  </tr>
  <tr>
    <td> data </td>
    <td> Array<any> </td>
    <td> Read or Converted data </td>
  </tr> 
  <tr>
    <td> file </td>
    <td> File | null </td>
    <td> Selected file </td>
  </tr>
  <tr>
    <td> error </td>
    <td> string </td>
    <td> Validation error </td>
  </tr>
  <tr>
    <td> sheetNames </td>
    <td> string[] </td>
    <td> Names of the sheets in the last read file </td>
  </tr>
</table>

## Connect with me
<div style="display: flex; align-items: center; gap: 3px;">
<a href="https://wa.me/8801611994403"><img src="https://raw.githubusercontent.com/siamahnaf/assets-kit/main/icons/whatsapp.png" width="40" height="40"></a>
<a href="https://siamahnaf.com/" style="margin-right: 8px"><img src="https://raw.githubusercontent.com/siamahnaf/assets-kit/main/icons/web.png" width="40" height="40"></a>
<a href="https://www.linkedin.com/in/siamahnaf/" style="margin-right: 8px"><img src="https://raw.githubusercontent.com/siamahnaf/assets-kit/main/icons/linkedin.png" width="40" height="40"></a>
<a href="https://x.com/siamahnaf198" style="margin-right: 8px"><img src="https://raw.githubusercontent.com/siamahnaf/assets-kit/main/icons/x.png" width="40" height="40"></a>
<a href="https://www.facebook.com/siamahnaf198/" style="margin-right: 8px"><img src="https://raw.githubusercontent.com/siamahnaf/assets-kit/main/icons/facebook.png" width="40" height="40"></a>
<a href="https://t.me/siamahnaf198" style="margin-right: 8px"><img src="https://raw.githubusercontent.com/siamahnaf/assets-kit/main/icons/telegram.png" width="40" height="40"></a>
<a href="https://www.npmjs.com/~siamahnaf" style="margin-right: 8px"><img src="https://raw.githubusercontent.com/siamahnaf/assets-kit/main/icons/npm.png" width="40" height="40"></a>
</div>