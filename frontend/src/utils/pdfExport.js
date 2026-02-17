import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export const exportOutwardScanPDF = (data) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const dateStr = new Date().toLocaleDateString("en-GB"); // 04-09-2025

  // === Top Center: duketag! ===
  doc.setFontSize(18);
  doc.setTextColor(0, 102, 204); // Blue
  doc.setFont("helvetica", "bolditalic");
  doc.text("duketag!", pageWidth / 2, 15, { align: "center" });

  // === Left: Outward Scan Report ===
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0); // Black
  doc.setFont("helvetica", "normal");
  doc.text("Outward Scan Report", 14, 25);

  // === Right: Date ===
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text(`Date: ${dateStr}`, pageWidth - 14, 25, { align: "right" });

  // Table
  autoTable(doc, {
    head: [
      [
        "Company Name",
        "Item Name",
        "PO Number",
        "Carton Box",
        "Quantity",
        "Size",
        "Article No",
        "Style",
        "Colour",
        "User",
        "Outward Date",
      ],
    ],
    body: data.map((row) => [
      row.company_name,
      row.item_name,
      row.po_number,
      row.carton_box,
      row.quantity,
      row.size,
      row.article_no,
      row.style,
      row.colour,
      row.user,
      row.manufacture_date,
    ]),
    startY: 30,
    theme: "grid",
    styles: {
      fontSize: 9,
      cellPadding: 3,
      lineColor: [220, 220, 220], // ✅ light grey border
      lineWidth: 0.2,
    },
    headStyles: {
      fillColor: [41, 128, 185], // ✅ keep blue header
      textColor: [255, 255, 255],
      lineColor: [220, 220, 220], // ✅ light border on header too
      lineWidth: 0.2,
    },
    alternateRowStyles: {
      fillColor: [245, 245, 245], // ✅ light grey row background
    },
  });

  doc.output('dataurlnewwindow');
};
