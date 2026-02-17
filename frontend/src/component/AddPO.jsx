import React, { useState } from "react";
import {
  Table,
  Button,
  Input,
  Modal,
  Form,
  Select,
  DatePicker,
  Typography,
  Space,
  Row,
  Col,
  Card,
  InputNumber,
  Divider,
  Tag,
  ConfigProvider,
  notification,
} from "antd";
import {
  PlusOutlined,
  SearchOutlined,
  ArrowLeftOutlined,
  DeleteOutlined,
  PlusCircleOutlined, PlusSquareOutlined, CopyOutlined
} from "@ant-design/icons";
import { PrinterOutlined } from "@ant-design/icons";
import { EditOutlined } from "@ant-design/icons";

import { Upload, Progress } from "antd";
import { message } from "antd";
import { useDispatch, useSelector } from "react-redux";
import Papa from "papaparse";

import {
  createPO,
  listPO,
  getPO,
  clearCreatePOError,
  clearCurrentPO,
  deletePO,
  createPONull,
  updateSolidPO,
  getPOitemEdit,
  editPO,
  pendingEditPO,
} from "../appRedux/actions";
import { useEffect } from "react";
import dayjs from "dayjs";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const { Title, Text } = Typography;

export default function PurchaseOrdersPage() {
  const { RangePicker } = DatePicker;

  const dispatch = useDispatch();

  const {
    currentPO,
    loading,
    createPoerror,
    createpo,
    createPOSuccess,
    editpo,
  } = useSelector((state) => state.po);
  const itemNames = currentPO?.items?.map((item) => item.name) || [];

  const poType = (currentPO?.po_type || "").toLowerCase();
  console.log("potypes current", poType);

  const isAssortment = poType.includes("assortment");
  const isSolid = poType.includes("solid");

  const poList = useSelector((state) => state.po.poList);

  const po = useSelector((state) => state.po.currentPO);
  const columnWidth = 250;
  const poItems = po?.items;
  const poLis = useSelector((state) => state.po);
  const totalRecords = poLis?.totalRecords
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // const [poList, setPOList] = useState(initialPOData);
  const [dateRange, setDateRange] = useState([]);

  const [searchText, setSearchText] = useState("");
  const [searchItem, setSearchItem] = useState("");
  console.log("Search", searchItem);

  // const [selectedPO, setSelectedPO] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [form] = Form.useForm();

  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [allSize, setAllSize] = useState([]);
  const [uploadedFileName, setUploadedFileName] = useState("");

  const [poTypeModalOpen, setPoTypeModalOpen] = useState(false);
  const [selectedPOType, setSelectedPOType] = useState("");
  console.log("poooootyyyyypppppeeeeeeee", selectedPOType);

  const [solidUpdated, setSolidUpdated] = useState(false);

  const [editSizesModalOpen, setEditSizesModalOpen] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [viewMode, setViewMode] = useState("list");
  const [editPOStatus, setEditPOStatus] = useState(null);
  const [epcModalOpen, setEpcModalOpen] = useState(false);

  const [epcContext, setEpcContext] = useState(null);

  const [epcList, setEpcList] = useState([]);
  const [epcDetailOpen, setEpcDetailOpen] = useState(false);
  const [selectedEpcs, setSelectedEpcs] = useState([]);


  const [rows, setRows] = useState([
    {
      id: 1,
      solid: "Solid", // ✅ default
      style: "",
      colour: "",
      sizes: [],
      multiples: 1,
      start: 0,
      stop: 1,
      bundle: 0,
      total: 0,
      netTotal: 0,
    },
  ]);

  const handlePrintPreview = () => {
    if (!currentPO) return;

    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    /* ---------------- HEADER TITLE (FIRST PAGE) ---------------- */
    doc.setFontSize(13);
    doc.text("Purchase Order Details", pageWidth / 2, 8, { align: "center" });

    /* ---------------- COLUMNS ---------------- */
    const columns = [
      { header: "Name", dataKey: "name" },
      { header: "Status", dataKey: "status" },
      { header: "Colour", dataKey: "colour" },
      { header: "Style", dataKey: "style" },
      { header: "Carton", dataKey: "carton_box" },
      { header: "Closed Date", dataKey: "submitted_at" },
      ...allSizes.map((s) => ({ header: s, dataKey: s })),
    ];

    if (isAssortment) {
      columns.push(
        { header: "Bundle", dataKey: "bundle" },
        { header: "Multiples", dataKey: "multiples" }
      );
    }

    columns.push(
      { header: "Net Wt", dataKey: "netWeight" },
      { header: "Total", dataKey: "total" }
    );

    /* ---------------- SUMMARY CALCULATION ---------------- */
    const uniqueNames = new Set(details.map(d => d.name)).size;
    const trueStatusCount = details.filter(d => d.status === true).length;
    const falseStatusCount = details.filter(d => d.status === false).length;
    const uniqueColours = new Set(details.map(d => d.colour)).size;
    const uniqueStyles = new Set(details.map(d => d.style)).size;
    const uniqueCartonBoxes = new Set(details.map(d => d.carton_box)).size;
    const cartonCount = details.length;
    const sumBundle = details.reduce((a, b) => a + (Number(b.bundle) || 0), 0);
    const sumMultiples = details.reduce((a, b) => a + (Number(b.multiples) || 0), 0);
    const sumNetWeight = details.reduce((a, b) => a + (Number(b.weight) || 0), 0);
    const sumTotal = details.reduce((a, b) => a + (Number(b.total) || 0), 0);
    const totalPieces = details.reduce(
      (sum, d) => sum + (Number(d.total) || 0),
      0
    );

    // const trueStatusCount = details.filter(d => d.status === true).length;

    const scannedPieces = details
      .filter(d => d.status === true)
      .reduce((sum, d) => sum + (Number(d.total) || 0), 0);



    /* create empty size columns */
    const summarySizes = {};
    allSizes.forEach(s => {
      summarySizes[s] = "-";
    });

    /* SUMMARY ROW */
    const summaryRow = {
      name: ` ${uniqueNames}`,
      status: `${falseStatusCount} / ${trueStatusCount}`,
      colour: `${uniqueColours}`,
      style: `${uniqueStyles}`,
      carton_box: `${cartonCount}`,
      ...summarySizes,
      bundle: isAssortment ? sumBundle : "-",
      multiples: isAssortment ? sumMultiples : "-",
      netWeight: sumNetWeight,
      total: sumTotal,
    };


    /* ---------------- ROW DATA ---------------- */
    const rows = [
      summaryRow,
      ...details.map((row) => {
        const sizeData = {};
        const sizeArray = Array.isArray(row.sizes)
          ? row.sizes
          : Object.entries(row.sizes || {}).map(([size, qty]) => ({
            size,
            qty,
          }));

        allSizes.forEach((s) => {
          const found = sizeArray.find((x) => x.size === s);
          sizeData[s] = found ? found.qty : "-";
        });

        return {
          name: row.name,
          status: row.status,
          colour: row.colour,
          style: row.style,
          carton_box: row.carton_box,
          ...sizeData,
          bundle: row.bundle ?? "-",
          multiples: row.multiples ?? "-",
          netWeight: row.weight ?? "-",
          total: row.total ?? "-",
          submitted_at: row.submitted_at
            ? new Date(row.submitted_at).toLocaleDateString()
            : "-"

        };
      })
    ];

    /* ---------------- TABLE ---------------- */
    autoTable(doc, {
      columns,
      body: rows,
      startY: 40,
      margin: { top: 35, left: 5, right: 5 },
      theme: "grid",
      styles: {
        fontSize: 8,
        cellPadding: 1.2,
        halign: "center",
        valign: "middle",
        textColor: 0, // default black
      },
      headStyles: {
        fillColor: [220, 220, 220],
        textColor: 0,
        fontStyle: "bold",
      },

      // didParseCell: function (data) {
      //   // Only body cells
      //   if (data.section === "body") {
      //     const row = data.row.raw;

      //     // 🔴 Change color when status === true
      //     if (data.column.dataKey === "status" && row.status === true) {

      //       data.cell.styles.fontStyle = "bold";
      //     }

      //     // 🟢 Optional: status === false
      //     if (data.column.dataKey === "status" && row.status === false) {

      //     }
      //   }
      // },


      didParseCell: function (data) {
        if (data.section === "body") {

          /* ⭐ SUMMARY ROW (FIRST ROW) */
          if (data.row.index === 0) {
            data.cell.styles.fillColor = [230, 240, 256]; // light blue
            data.cell.styles.fontStyle = "bold";
            data.cell.styles.textColor = 20;
          }

          const row = data.row.raw;

          // if (data.column.dataKey === "status" && row.status === false) {
          //   data.cell.styles.fillColor = [255, 220, 210]; // light red
          //   data.cell.styles.fontStyle = "bold";
          // }

          // 🔴 Change font when status === true
          if (data.column.dataKey === "status" && row.status === true) {
            data.cell.styles.fontStyle = "normal";
          }
        }
      },

      didDrawCell: function (data) {
        if (
          data.section === "body" &&
          data.column.dataKey === "status" &&
          data.row.index !== 0
        ) {
          const { doc, cell } = data;
          const status = data.row.raw.status;

          // ✅ TRUE → normal text, no color, no badge
          if (status === true) {
            doc.setTextColor(0);
            return;
          }

          // ❌ FALSE → draw badge
          const label = "false";

          const bgColor = [200, 0, 0]; // light red
          const textColor = [255, 235, 235];     // dark red

          doc.setFontSize(6.5);
          doc.setTextColor(...textColor);

          const paddingX = 1.3;
          const textWidth = doc.getTextWidth(label);
          const badgeWidth = textWidth + paddingX * 2;
          const badgeHeight = 3;

          const x = cell.x + (cell.width - badgeWidth) / 2;
          const y = cell.y + (cell.height - badgeHeight) / 2;

          // Remove original cell text
          cell.text = "";

          // Draw badge
          doc.setFillColor(...bgColor);
          doc.roundedRect(x, y, badgeWidth, badgeHeight, 1, 2, "F");

          // Draw badge text
          doc.text(
            label,
            x + badgeWidth / 2,
            y + badgeHeight / 2 + 0.9,
            { align: "center" }
          );
        }
      },



      didDrawPage: () => {
        const pageNumber = doc.internal.getNumberOfPages();

        doc.setFontSize(9);

        /* ================= ROW 1 ================= */

        // PO Number
        doc.setFont(undefined, "bold");
        doc.text("PO Number :", 50, 20);

        doc.setFont(undefined, "normal");
        doc.text(`${currentPO.po_number || "-"}`, 78, 20);
        //Supplier
        doc.setFont(undefined, "bold");
        doc.text("Supplier :", 220, 30);

        doc.setFont(undefined, "normal");
        doc.text(`${currentPO.supplier_name || "-"}`, 240, 30);


        // PO Type (center)
        doc.setFont(undefined, "bold");
        doc.text("PO Type :", 125, 20);

        doc.setFont(undefined, "normal");
        doc.text(
          `${currentPO.po_type || "-"}`,
          145,
          20,
          { align: "left" }
        );

        // doc.setFont(undefined, "bold");
        // doc.text("Number Of Carton:", 125, 25);

        // doc.setFont(undefined, "normal");
        // doc.text(
        //   `${(currentPO.items).length || "-"}`,
        //   155,
        //   25,
        //   { align: "left" }
        // );

        // Number Of Carton
        doc.setFont(undefined, "bold");
        doc.text("Number Of Carton:", 125, 25.5);

        doc.setFont(undefined, "normal");
        doc.text(`${cartonCount}`, 155, 25.5);

        // Scanned Cartons
        doc.setFont(undefined, "bold");
        doc.text("Scanned Cartons:", 125, 30.5);

        doc.setFont(undefined, "normal");
        doc.text(`${trueStatusCount}`, 155, 30.5);

        // Scanned Pieces
        doc.setFont(undefined, "bold");
        doc.text("Scanned Pieces:", 50, 30.5);

        doc.setFont(undefined, "normal");
        doc.text(`${scannedPieces}`, 78, 30.5);

        // Number Of Pieces
        doc.setFont(undefined, "bold");
        doc.text("Number Of Pieces:", 50, 25);

        doc.setFont(undefined, "normal");
        doc.text(`${totalPieces}`, 80, 25);


        // Date (right)
        doc.setFont(undefined, "bold");
        doc.text("Date :", 220, 20);

        doc.setFont(undefined, "normal");
        doc.text(
          `${currentPO.po_date || "-"}`,
          250,
          20,
          { align: "right" }
        );

        /* ================= ROW 2 ================= */

        // Supplier

        // Company (right)
        doc.setFont(undefined, "bold");
        doc.text("Company :", 220, 25);

        doc.setFont(undefined, "normal");
        doc.text(
          `${currentPO.company_name || "KIABI"}`,
          250,
          25,
          { align: "right" }
        );

        /* ================= FOOTER ================= */

        doc.setFontSize(8);
        doc.setFont(undefined, "bold");
        doc.text(
          `Page ${pageNumber}`,
          pageWidth / 2,
          pageHeight - 6,
          { align: "center" }
        );

        // reset font for tables/body
        doc.setFont(undefined, "normal");
      }



    });


    /* ---------------- PRINT PREVIEW ---------------- */
    doc.autoPrint();
    window.open(doc.output("bloburl"), "_blank");
  };

  const isDraft = editPOStatus === "draft";
  const filteredPOs = poList.filter((p) =>
    p.po_number?.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleUpdatependingPO = () => {
    const values = form.getFieldsValue();

    if (!values.poId) {
      message.error("PO number missing");
      return;
    }

    const payload = {
      po_number: values.poId,
      po_date: values.date ? values.date.format("YYYY-MM-DD") : null,
      po_type: values.type,

      total_quantity: rows.reduce((s, r) => s + (r.total || 0), 0),
      total_net_weight: rows.reduce((s, r) => s + (r.netTotal || 0), 0),
      total_gross_weight: rows.reduce((s, r) => s + (r.total || 0), 0),

      items: rows.map((r) => ({
        assortment: selectedPOType === "Assortment" ? r.assortment : "Solid",
        style: r.style,
        colour: r.colour,
        start: r.start,
        stop: r.stop,
      })),
    };


    dispatch(pendingEditPO(payload));
    setEditModalOpen(false);
  };
  const handleUpdatePO = () => {
    const values = form.getFieldsValue();

    if (!values.poId) {
      message.error("PO number missing");
      return;
    }

    const payload = {
      po_number: values.poId,
      po_date: values.date ? values.date.format("YYYY-MM-DD") : null,

      po_type: selectedPOType,

      total_quantity: rows.reduce((s, r) => s + (r.total || 0), 0),
      total_net_weight: rows.reduce((s, r) => s + (r.netTotal || 0), 0),
      total_gross_weight: rows.reduce((s, r) => s + (r.total || 0), 0),

      items: rows
        .filter((r) => r.start && r.stop)
        .map((r) => ({
          assortment: selectedPOType === "Assortment" ? r.assortment : "Solid",

          style: r.style,
          colour: r.colour,

          start: Number(r.start),
          stop: Number(r.stop),

          multiples: r.multiples ?? 1,
          bundle: r.bundle ?? 0,
          total: r.total ?? 0,
          net_total: r.netTotal ?? 0,

          // 🔥 BACKEND EXPECTS ratios as OBJECT, not array
          sizes: r.sizes.reduce((acc, s) => {
            acc[s.size] = s.qty || 0;
            return acc;
          }, {}),
        })),
    };

    console.log("FULL EDIT PO PAYLOAD 👉", payload);

    dispatch(editPO(payload)); // → edit_po API
    setEditModalOpen(false);
  };
  const groupedByBundle = epcList.reduce((acc, item) => {
    const key = item.bundleGroup;
    if (!acc[key]) acc[key] = [];
    acc[key].push(item.epc);
    return acc;
  }, {});


  const confirmDeletePO = (record, e) => {
    e?.stopPropagation();

    Modal.confirm({
      title: "Delete Purchase Order",
      content: "Are you sure you want to delete this PO?",
      okText: "Delete",
      okType: "danger",
      cancelText: "Cancel",
      centered: true,
      onOk() {
        // delete
        dispatch(deletePO(record.po_number));

        // success message
        message.success("PO deleted successfully");

        // refresh list immediately
        dispatch(
          listPO({
            page,
            page_size: pageSize,
            search: searchText,
            from_date: dateRange?.[0]
              ? dateRange[0].format("YYYY-MM-DD")
              : null,
            to_date: dateRange?.[1] ? dateRange[1].format("YYYY-MM-DD") : null,
          })
        );
      },
    });
  };

  const openPOModal = (type) => {
    setSelectedPOType(type);
    setPoTypeModalOpen(false);
    setIsModalOpen(true);

    form.setFieldsValue({
      type,
    });
  };

  useEffect(() => {
    if (createpo === "true") {
      notification.error({
        message: "PO Creation Failed",
        description: createPoerror,
        placement: "topRight",
        duration: 10,
        style: { border: "2px solid red" },
      });
      dispatch(clearCreatePOError());
    }

    if (createPOSuccess === "true") {
      notification.success({
        message: "PO Created",
        placement: "topRight",
        duration: 5,
        style: { border: "2px solid green" },
      });

      // ✅ CLOSE MODAL
      setIsModalOpen(false);
      setSelectedPOType(null || false);

      // ✅ RESET FORM + STATE
      resetAddPOModal();

      // ✅ REFRESH PO LIST
      dispatch(
        listPO({
          page,
          page_size: pageSize,
          search: searchText,
          from_date: dateRange?.[0] ? dateRange[0].format("YYYY-MM-DD") : null,
          to_date: dateRange?.[1] ? dateRange[1].format("YYYY-MM-DD") : null,
        })
      );

      // reset success flag
      dispatch(createPONull());
    }
  }, [createpo, createPoerror, createPOSuccess]);

  const poColumns = [
    {
      title: "PO Number",
      dataIndex: "po_number",
      width: columnWidth,
      render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>,
    },
    {
      title: "Styles",
      dataIndex: "style",
      width: columnWidth,
      render: (styles) => (
        <span style={{ fontWeight: 500 }}>
          {Array.isArray(styles) ? styles.join(", ") : styles}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      width: columnWidth,
      render: (status) => {
        let color = "default";
        if (status === "draft") color = "red";
        else if (status === "pending") color = "orange";
        else if (status === "closed") color = "green";

        return (
          <Tag color={color}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Tag>
        );
      },
    },
    {
      title: "Date",
      dataIndex: "po_date",
      width: columnWidth,
    },
    {
      title: "Type",
      dataIndex: "po_type",
      width: columnWidth,
      render: (t) => <Tag color="blue">{t}</Tag>,
    },
    {
      title: "Quantity",
      dataIndex: "total_items",
      width: columnWidth,
    },
    {
      title: "Pending",
      dataIndex: "pending_items",
      width: columnWidth,
    },
    {
      title: "Edit",
      key: "edit",
      width: columnWidth,
      align: "center",
      fixed: "right",
      render: (_, record) => {
        if (record.status !== "draft") return null;
        return (
          <span onClick={(e) => { e.stopPropagation(); handleEditPO(record, e); }}>
            <EditOutlined
              style={{ color: "#1677ff", fontSize: 18, cursor: "pointer" }}
            />
          </span>
        );
      },
    },
    {
      title: "Delete",
      key: "delete",
      width: columnWidth,
      align: "center",
      fixed: "right",
      render: (_, record) => {
        // if (record.status !== "draft") return null;

        return (
          <DeleteOutlined
            style={{ color: "red", fontSize: 18, cursor: "pointer" }}
            onClick={(e) => confirmDeletePO(record, e)}
          />
        );
      },
    },
  ];

  const getSummary = () => {
    const unique = {
      name: new Set(),
      colour: new Set(),
      style: new Set(),
    };

    let pendingCount = 0;
    let completedCount = 0;

    let pendingTotal = 0;
    let completedTotal = 0;

    let pendingMultiples = 0;
    let completedMultiples = 0;

    let pendingWeight = 0;
    let completedWeight = 0;

    let pendingCartonbox = 0;
    let completedcartonbox = 0;
    let pendingBundleStatus = 0;
    let completedBundleStatus = 0;

    details.forEach((row) => {
      if (row.name) unique.name.add(row.name);
      if (row.colour) unique.colour.add(row.colour);
      if (row.style) unique.style.add(row.style);

      const isCompleted = row.status === true;
      const total = Number(row.total || 0);
      const multiples = Number(row.multiples || 0);
      const weight = Number(row.weight ?? 0);
      const cartonbox = row.carton_box === true;

      const bundleStatus = row.bundlestatus === false;

      if (isCompleted) {
        completedCount += 1;
        completedTotal += total;
        completedMultiples += multiples;
        completedWeight += weight;
        completedcartonbox += cartonbox;
        completedBundleStatus += bundleStatus;
      } else {
        pendingCount += 1;
        pendingTotal += total;
        pendingMultiples += multiples;
        pendingWeight += weight;
        pendingCartonbox += cartonbox;
        pendingBundleStatus += bundleStatus;
      }
    });

    return {
      nameCount: unique.name.size,
      colourCount: unique.colour.size,
      styleCount: unique.style.size,

      pendingCount,
      completedCount,

      pendingTotal,
      completedTotal,

      pendingMultiples,
      completedMultiples,

      pendingWeight,
      completedWeight,

      pendingCartonbox,
      completedcartonbox,

      pendingBundleStatus,
      completedBundleStatus,
    };
  };
  const getCreatePOSummary = () => {
    const unique = {
      name: new Set(),
      colour: new Set(),
      style: new Set(),
    };

    let totalBundles = 0;
    let totalMultiples = 0;
    let totalQty = 0;
    let totalNetQty = 0;

    rows.forEach((r) => {
      // ✅ FIX: read correct field
      const nameValue =
        selectedPOType === "Assortment" ? r.assortment : r.solid;

      if (nameValue) unique.name.add(nameValue);
      if (r.colour) unique.colour.add(r.colour);
      if (r.style) unique.style.add(r.style);

      totalBundles += r.bundle || 0;
      totalMultiples += r.multiples || 1;
      totalQty += r.total || 0;
      totalNetQty += r.netTotal || 0;
    });

    return {
      names: unique.name.size,
      colourCount: unique.colour.size,
      styleCount: unique.style.size,
      totalBundles,
      totalMultiples,
      totalQty,
      totalNetQty,
    };
  };
  const details = (currentPO?.items || []).slice().sort((a, b) => {
    return Number(a.carton_box) - Number(b.carton_box);
  });
  const allSizes = Array.from(
    new Set(details.flatMap((item) => Object.keys(item.sizes || {})))
  );

  const calculateRow = (row) => {
    const bundle = row.sizes.reduce((sum, s) => sum + (Number(s.qty) || 0), 0);

    const multiples = Number(row.multiples) || 1;
    const total = bundle * multiples;

    const start = Number(row.start) || 0;
    const stop = Number(row.stop) || start;
    const netTotal = total * (stop - start + 1);

    return {
      ...row,
      bundle,
      total,
      netTotal,
    };
  };

  const normalizePOType = (type = "") =>
    type.toLowerCase().includes("assortment") ? "Assortment" : "Solid";

  useEffect(() => {
    if (!isEditMode || !editpo?.data?.length) return;

    const poType = editpo.data[0]?.po_type?.toLowerCase().includes("assort")
      ? "Assortment"
      : "Solid";

    console.log("santhosh edit", poType);
    const headerDate = editpo.data[0]?.created_at;
    console.log("edit date", headerDate);

    // 🔹 Set header fields
    form.setFieldsValue({
      poId: editpo.po_number,
      type: poType,
    });
    form.setFieldsValue({
      poId: editpo.po_number,
      type: poType,
      date: headerDate ? dayjs(headerDate) : null, // ✅ FIXED
    });

    setSelectedPOType(poType);

    // 🔹 Map backend → rows
    const mappedRows = editpo.data.map((item, idx) => {
      const sizeSource =
        poType === "Assortment"
          ? item.ratio || {} // ✅ ASSORTMENT
          : item.sizes || {}; // ✅ SOLID

      return {
        id: Date.now() + idx,

        solid: poType === "Solid" ? item.name : undefined,
        assortment: poType === "Assortment" ? item.name : undefined,

        style: item.style || "",
        colour: item.color || "",

        sizes: Object.entries(sizeSource).map(([size, qty]) => ({
          size,
          qty,
        })),

        multiples: item.multiples ?? 1,
        bundle: item.bundle ?? 0,

        start: item.start ?? 1,
        stop: item.stop ?? 1,

        total: item.total ?? 0,
        netTotal: item.net_total ?? 0,
      };
    });

    setRows(mappedRows);
  }, [editpo, isEditMode]);

  useEffect(() => {
    fetch("/data/sizes.csv")
      .then((res) => res.text())
      .then((text) => {
        const parsed = Papa.parse(text, {
          header: true,
          skipEmptyLines: true,
        });
        setAllSize(parsed.data); // expects rows like { value:"M", label:"Medium" }
      })
      .catch((err) => console.error("Error loading size.csv:", err));
  }, []);
  const sizeColumns = allSizes.map((size) => ({
    title: size,
    key: size,
    width: 40,
    align: "center",

    render: (_, record) => {
      const qty = record.sizes?.[size] ?? 0;

      if (isSolid) {
        return (
          <Text
            style={{
              color: "#006eff",
              cursor: "pointer",
              fontSize: 18,
              textDecoration: "underline",
              fontWeight: 500,
            }}
            onClick={() => {
              setEpcContext({
                type: "SOLID",
                size,
              });

              // ✅ FIX HERE
              setSelectedEpcs(
                (record.epc_list || []).map((i) => i.epc)
              );

              setEpcDetailOpen(true);
            }}
          >
            {qty}
          </Text>
        );
      }

      const multiples = record.multiples ?? 1;
      return multiples > 0 ? qty / multiples : qty;
    },
  }));






  const detailColumns = [
    { title: "Name", dataIndex: "name", align: "center", width: 100 },

    {
      title: "Status",
      dataIndex: "status",
      align: "center",
      width: 80,
      render: (isClosed) =>
        isClosed ? (
          <Tag color="green">Closed</Tag>
        ) : (
          <Tag color="red">Draft</Tag>
        ),
    },

    { title: "Colour", dataIndex: "colour", align: "center", width: 100 },
    { title: "Style", dataIndex: "style", align: "center", width: 100 },
    ...(isAssortment ? [
      {
        title: "Bundle Status",
        key: "bundle_status",
        align: "center",
        width: 120,
        render: (_, record) => {
          // 🔹 dummy logic for now
          const hasBundle = record.bundlestatus;

          return hasBundle ? (
            <Tag color="green">Yes</Tag>
          ) : (
            <Tag color="red">No</Tag>
          );
        },
      }
    ] : []),
    {
      title: "Carton Box",
      dataIndex: "carton_box",
      align: "center",
      width: 120,
      render: (v) => v || "-",
    },

    ...sizeColumns.map((col) => ({ ...col, width: 60 })),

    /* ✅ ASSORTMENT ONLY */
    ...(isAssortment
      ? [
        {
          title: "Bundle",
          dataIndex: "bundle",
          align: "center",
          width: 80,
        },
        {
          title: "Multiples",
          dataIndex: "multiples",
          align: "center",
          width: 80,
          render: (val, record) => (
            <Text
              style={{ color: "#1a4b8c", cursor: "pointer", fontSize: 18, fontWeight: 500, textDecoration: "underline" }}

              onClick={() => {
                setEpcContext({
                  type: "ASSORTMENT",
                  record,
                });
                console.log("record for EPC 👉", record);
                setEpcList(
                  (record.epc_list
                  )
                );
                setEpcModalOpen(true);
              }}
            >
              {val}
            </Text>
          ),
        },
      ]
      : []),

    /* ✅ NEW WEIGHT COLUMN */
    {
      title: "Weight (kg)",
      dataIndex: "weight",
      align: "center",
      width: 90,
      render: (w) => {
        const weight = Number(w ?? 0);
        return weight.toFixed(1);
      },
    },

    { title: "Total", dataIndex: "total", align: "center", width: 100 },

    /* ✅ SOLID ONLY — EDIT */
    ...(isSolid
      ? [
        {
          title: "Edit",
          key: "edit",
          align: "center",
          width: 60,
          render: (_, record) => {
            const isClosed = record.status === true;
            return (
              <Button
                type="text"
                disabled={isClosed}
                icon={
                  <EditOutlined
                    style={{
                      color: isClosed ? "#d9d9d9" : "#1a4b8c",
                      fontSize: 18,
                    }}
                  />
                }
                onClick={() => {
                  if (isClosed) return;
                  setEditingRow(record);
                  setEditSizesModalOpen(true);
                }}
              />
            );
          },
        },
      ]
      : []),
    { title: "Date Submitted", dataIndex: "submitted_at", align: "center", width: 120, render: (value) => value ? dayjs(value).format("DD-MM-YYYY") : "-" },
  ];

  const addRow = () =>
    setRows([
      ...rows,
      {
        id: Date.now(),
        solid: selectedPOType === "Solid" ? "Solid" : undefined,
        style: "",
        colour: "",
        sizes: [],
        multiples: 1,
        start: 0,
        stop: 1,
        bundle: 0,
        total: 0,
        netTotal: 0,
      },
    ]);

  useEffect(() => {
    console.log(dateRange, "dateRange");

    dispatch(
      listPO({
        page,
        page_size: pageSize,
        search: searchText,
        from_date: dateRange?.[0] ? dateRange[0].format("YYYY-MM-DD") : null,
        to_date: dateRange?.[1] ? dateRange[1].format("YYYY-MM-DD") : null,
      })
    );
  }, [dispatch, page, pageSize, searchText, dateRange]);

  const handleAddPO = () => {
    const values = form.getFieldsValue();

    if (!values.poId || !values.date) {
      message.error("Please enter PO Number and Date");
      return;
    }

    // Create FormData for file + json
    const formData = new FormData();

    // Filter out rows with no sizes or total quantity
    const validRows = rows.filter(
      (r) => r.sizes && r.sizes.some((s) => s.qty > 0)
    );

    formData.append(
      "json",
      JSON.stringify({
        po_number: values.poId,
        po_date: values.date.format("YYYY-MM-DD"),
        po_type: values.type,
        total_quantity: 0, // optional, can calculate on backend
        total_net_weight: 0, // optional
        total_gross_weight: 0, // optional
        items: validRows.map((r) => {
          const baseItem = {
            style: r.style,
            colour: r.colour,
            carton_box: r.carton_box,
            sizes: Object.fromEntries(r.sizes.map((s) => [s.size, s.qty])),
            start: r.start,
            stop: r.stop,
            total: r.total,
            net_total: r.netTotal,
          };

          // Only add bundle/multiples for Assortment POs
          if (values.type.toLowerCase() === "assortment") {
            baseItem.assortment = r.assortment;
            baseItem.bundle = r.bundle;
            baseItem.multiples = r.multiples;
            baseItem.assortment = r.assortment;
          }

          return baseItem;
        }),
      })
    );

    if (uploadedFile) {
      formData.append("file", uploadedFile);
    }

    if (isEditMode) {
      dispatch(getPOitemEdit(formData)); // 👈 your update action
    } else {
      dispatch(createPO(formData));
    }

    dispatch(createPONull());
  };

  const handleCSVUpload = (file) => {
    setUploading(true);
    setUploadProgress(0);
    setUploadError("");
    setUploadedFileName(file.name);
    setUploadedFile(file); // <-- save file for later

    let progress = 0;

    const timer = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);

      if (progress >= 100) {
        clearInterval(timer);
        setUploading(false);
      }
    }, 120);

    return false; // prevent auto upload
  };

  const resetAddPOModal = () => {
    form.resetFields();
    setUploadedFileName("");
    setUploadProgress(0);
    setUploading(false);
    setUploadError("");
    setRows([{ id: 1, style: "", colour: "", sizes: [] }]);
  };

  useEffect(() => {
    if (solidUpdated && currentPO?.po_number) {
      dispatch(getPO({ po_number: currentPO.po_number, search: "" }));
      setSolidUpdated(false);
    }
  }, [solidUpdated, currentPO?.po_number, dispatch]);

  const handleEditPO = (record, e) => {
    e?.stopPropagation();

    setViewMode("edit"); // 🔥 edit mode
    setIsEditMode(true);

    setEditModalOpen(true);
    setEditPOStatus(record.status);
    // fetch data ONLY for modal
    dispatch(getPOitemEdit({ po_number: record.po_number }));
    if (record.status !== "draft") {
      message.error("Only draft POs can be edited.");
      return;
    }
    // dispatch(getPO(record.po_number));
  };
  const epcType = epcContext?.type || "ASSORTMENT";
  const shortEpc = (epc) => epc.slice(0, 12) + "...";

  const columnsEpc = [
    {
      title: "Bundle",
      dataIndex: "bundle_number",
      render: (bundleNumber) => {
        const bundleEpcs = epcList.filter(
          (i) => i.bundle_number === bundleNumber
        );

        return (
          <div>
            {/* Bundle number */}
            <div
              style={{
                fontWeight: 600,
                marginBottom: 6,
                fontSize: 16
              }}
            >
              Bundle {bundleNumber}
            </div>

            {/* EPC list */}
            <div style={{ paddingLeft: 12 }}>
              {bundleEpcs.map((item, index) => (
                <div
                  key={item.epc}
                  style={{
                    fontFamily: "monospace",
                    fontSize: 16,
                    lineHeight: "18px",
                  }}
                >
                  {index + 1}. {item.epc}
                </div>
              ))}
            </div>
          </div>
        );
      },
    },
    {
      title: "Quantity",
      align: "center",
      width: 120,
      render: (_, record) => {
        const qty = epcList.filter(
          (i) => i.bundle_number === record.bundle_number
        ).length;
        return <strong>{qty}</strong>;
      },
    },
  ];







  // if (epcType === "ASSORTMENT") {
  //   columnsEpc.push(
  //     {
  //       title: "Bundle",
  //       dataIndex: "bundle_number",
  //     },

  //   );
  // }
  const uniqueBundles = Array.from(
    new Set(epcList.map((i) => i.bundle_number))
  ).map((bundle_number) => ({ bundle_number }));

  return (
    <ConfigProvider
      theme={{ token: { colorPrimary: "#1a4b8c", borderRadius: 8 } }}
    >
      <div style={{ minHeight: "100vh", background: "#eef2f7", padding: 24 }}>
        <div style={{ margin: "0 auto" }}>
          {!currentPO ? (
            <div>
              <Row justify="space-between" align="middle">
                <Title level={2}>Purchase Orders</Title>
                <Space
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    justifyItems: "center",
                  }}
                >
                  <RangePicker
                    value={dateRange}
                    onChange={(dates) => {
                      console.log(
                        "formatted:",
                        dates?.[0]?.format("YYYY-MM-DD"),
                        dates?.[1]?.format("YYYY-MM-DD")
                      );
                      setPage(1);
                      setDateRange(dates);
                    }}
                    format="YYYY-MM-DD"
                  />

                  <Input
                    prefix={<SearchOutlined />}
                    placeholder="Search by PO number..."
                    value={searchText}
                    onChange={(e) => {
                      setPage(1);
                      setSearchText(e.target.value);
                    }}
                    style={{ width: 260 }}
                  />
                  <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={() => {
                      setPoTypeModalOpen(true);
                      setIsEditMode(false);
                    }}
                  >
                    Add PO
                  </Button>
                </Space>
              </Row>
              <Table
                columns={poColumns}
                dataSource={poList || []}
                rowKey="po_number"
                pagination={{
                  current: page,
                  pageSize: pageSize,
                  showSizeChanger: true,
                  total: totalRecords,
                  onChange: (newPage, newPageSize) => {
                    setPage(newPage);
                    setPageSize(newPageSize);
                  },
                }}
                onRow={(record) => ({
                  onClick: () => {
                    if (isModalOpen) return;
                    setViewMode("view");
                    dispatch(
                      getPO({ po_number: record.po_number, search: "" })
                    );
                  },
                  style: { cursor: "pointer" },
                })}
              />
            </div>
          ) : (
            <div>
              {/* Fixed Header Section */}
              <div
                style={{
                  position: "sticky",
                  top: 0,
                  zIndex: 20,
                  background: "#eef2f7",
                  paddingBottom: 16,
                }}
              >
                <Row
                  justify="space-between"
                  align="middle"
                  style={{ marginBottom: 16 }}
                >
                  <Col>
                    <Space align="center">
                      <Button
                        icon={<ArrowLeftOutlined />}
                        onClick={() => {
                          dispatch(clearCurrentPO());
                          setSelectedPOType(null);
                          form.resetFields(); // 👈 important
                        }}
                      >
                        Back
                      </Button>
                      <div>
                        <Title level={3} style={{ margin: 0 }}>
                          Purchase Order Details
                        </Title>
                        <Text type="secondary">{currentPO?.po_number}</Text>
                      </div>
                    </Space>
                  </Col>
                  <Col>
                    <Input
                      prefix={<SearchOutlined />}
                      placeholder="Search by PO Item..."
                      value={searchItem}
                      onChange={(e) => {
                        const value = e.target.value;

                        setSearchItem(value);
                        setPage(1);

                        dispatch(
                          getPO({
                            po_number: currentPO?.po_number,
                            search: value,
                          })
                        );
                      }}
                      style={{ width: 260, marginLeft: 1080 }}
                    />
                  </Col>

                  <Col>
                    <Space>
                      <Text type="secondary">
                        Items: <Text strong>{details.length}</Text>
                      </Text>
                      <Button
                        className="print-button"
                        icon={<PrinterOutlined />}
                        onClick={handlePrintPreview}
                      >
                        Print
                      </Button>
                    </Space>
                  </Col>
                </Row>
              </div>

              {/* Scrollable Table Body */}
              <div>
                <Table
                  columns={detailColumns}
                  dataSource={details}
                  pagination={false}
                  sticky
                  scroll={{ x: "max-content", y: "65vh" }}
                  style={{ tableLayout: "fixed" }}
                  summary={() => {
                    const s = getSummary();
                    const renderStatus = (pending, completed) => (
                      <Space size={4}>
                        <Text style={{ color: "red", fontWeight: 600 }}>
                          {pending}
                        </Text>
                        <Text>/</Text>
                        <Text style={{ color: "green", fontWeight: 600 }}>
                          {completed}
                        </Text>
                      </Space>
                    );

                    const renderSplitValue = (pending, completed) => (
                      <Space size={4}>
                        <Text style={{ color: "green", fontWeight: 600 }}>
                          {completed}
                        </Text>
                        <Text>/</Text>

                        <Text style={{ color: "red", fontWeight: 600 }}>
                          {pending}
                        </Text>
                      </Space>
                    );

                    return (
                      <Table.Summary fixed="top">
                        <Table.Summary.Row className="summary-row">
                          {/* Name (unique) */}
                          <Table.Summary.Cell>{s.nameCount}</Table.Summary.Cell>

                          {/* Status → pending / completed */}
                          <Table.Summary.Cell>
                            {renderStatus(s.pendingCount, s.completedCount)}
                          </Table.Summary.Cell>

                          {/* Colour (unique) */}
                          <Table.Summary.Cell>
                            {s.colourCount}
                          </Table.Summary.Cell>

                          {/* Style (unique) */}
                          <Table.Summary.Cell>
                            {s.styleCount}
                          </Table.Summary.Cell>
                          <Table.Summary.Cell>
                            {renderStatus(
                              s.pendingBundleStatus,
                              s.completedBundleStatus,
                            )}
                          </Table.Summary.Cell>

                          <Table.Summary.Cell>
                            {renderStatus(s.pendingCount, s.completedCount)}
                          </Table.Summary.Cell>
                          {/* Sizes → dash */}
                          {allSizes.map((_, idx) => (
                            <Table.Summary.Cell key={idx}>-</Table.Summary.Cell>
                          ))}

                          {/* Bundle → dash */}
                          {isAssortment && (
                            <>
                              <Table.Summary.Cell>-</Table.Summary.Cell>

                              {/* Multiples → pending / completed */}
                              <Table.Summary.Cell>
                                {renderSplitValue(
                                  s.completedMultiples,
                                  s.pendingMultiples
                                )}
                              </Table.Summary.Cell>
                            </>
                          )}

                          <Table.Summary.Cell>
                            {po.total_net_weight}
                          </Table.Summary.Cell>

                          {/* Total → pending / completed */}
                          <Table.Summary.Cell>
                            {renderSplitValue(s.completedTotal, s.pendingTotal)}
                          </Table.Summary.Cell>

                          {/* Edit column */}
                          {isSolid && (
                            <Table.Summary.Cell>-</Table.Summary.Cell>
                          )}
                          <Table.Summary.Cell>
                            -
                          </Table.Summary.Cell>
                        </Table.Summary.Row>
                      </Table.Summary>
                    );
                  }}
                />
              </div>
            </div>
          )}
          <Modal
            open={poTypeModalOpen}
            footer={null}
            onCancel={() => setPoTypeModalOpen(false)}
            centered
            width={420}
            title="Select PO Type"
          >
            <Text type="secondary">Choose PO type to proceed:</Text>

            <Space
              direction="vertical"
              style={{ width: "100%", marginTop: 16 }}
            >
              <Button
                block
                size="large"
                onClick={() => openPOModal("Assortment")}
              >
                Assortment
              </Button>

              <Button block size="large" onClick={() => openPOModal("Solid")}>
                Solid
              </Button>
            </Space>
          </Modal>

          <Modal
            open={isModalOpen}
            width={1500}
            onCancel={() => {
              resetAddPOModal();
              setIsModalOpen(false);
              setSelectedPOType(null);
            }}
            footer={null}
            title="Create Purchase Order"
          >
            <Form layout="vertical" form={form}>
              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item
                    label="PO ID"
                    name="poId"
                    rules={[{ required: true }]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="Date" name="date">
                    <DatePicker style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="Type"
                    name="type"
                    initialValue={selectedPOType}
                  >
                    <Select disabled>
                      <Select.Option value="Standard">Standard</Select.Option>
                      <Select.Option value="Rush">Rush</Select.Option>
                      <Select.Option value="Bulk">Bulk</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
              <Card
                size="small"
                style={{
                  border: "1px dashed #cbd5e1",
                  borderRadius: 10,
                  marginBottom: 20,
                  background: "#f8fafc",
                }}
              >
                <Space
                  direction="vertical"
                  align="center"
                  style={{ width: "100%" }}
                >
                  <Upload
                    accept=".csv"
                    beforeUpload={handleCSVUpload}
                    showUploadList={false}
                    disabled={uploading}
                  >
                    <Button
                      type="default"
                      loading={uploading}
                      style={{
                        minWidth: 180,
                        borderRadius: 6,
                      }}
                    >
                      Upload CSV File
                    </Button>
                  </Upload>

                  {uploadedFileName && (
                    <Text type="success" style={{ fontSize: 13 }}>
                      Uploaded file: <strong>{uploadedFileName}</strong>
                    </Text>
                  )}

                  {uploading && (
                    <Progress
                      percent={uploadProgress}
                      size="small"
                      style={{ width: "100%" }}
                      status="active"
                    />
                  )}

                  {uploadError && (
                    <Text type="danger" style={{ fontSize: 13 }}>
                      {uploadError}
                    </Text>
                  )}
                </Space>
              </Card>

              <Divider>Line Items</Divider>

              <Table
                dataSource={rows}
                rowKey="id"
                pagination={false}
                bordered
                style={{ width: "100%", marginTop: 10 }}
                summary={() => {
                  const s = getCreatePOSummary();

                  return (
                    <Table.Summary fixed="top">
                      <Table.Summary.Row style={{ background: "#fafafa" }}>
                        {/* Solid / Assortment */}
                        <Table.Summary.Cell>
                          <Text strong>{s.names}</Text>
                        </Table.Summary.Cell>

                        {/* Style */}
                        <Table.Summary.Cell>{s.styleCount}</Table.Summary.Cell>

                        {/* Colour */}
                        <Table.Summary.Cell>{s.colourCount}</Table.Summary.Cell>

                        {/* Sizes */}
                        <Table.Summary.Cell>
                          <Text strong>Total</Text>
                        </Table.Summary.Cell>

                        {/* Multiples (Assortment only) */}
                        {selectedPOType === "Assortment" && (
                          <Table.Summary.Cell>
                            <Text strong>{s.totalMultiples}</Text>
                          </Table.Summary.Cell>
                        )}

                        {/* Bundle (Assortment only) */}
                        {selectedPOType === "Assortment" && (
                          <Table.Summary.Cell>
                            <Text strong>{s.totalBundles}</Text>
                          </Table.Summary.Cell>
                        )}

                        {/* Start */}
                        <Table.Summary.Cell>-</Table.Summary.Cell>

                        {/* Stop */}
                        <Table.Summary.Cell>-</Table.Summary.Cell>

                        {/* Total */}
                        <Table.Summary.Cell>
                          <Text strong>{s.totalQty}</Text>
                        </Table.Summary.Cell>

                        {/* Net Total */}
                        <Table.Summary.Cell>
                          <Text strong>{s.totalNetQty}</Text>
                        </Table.Summary.Cell>

                        {/* Action */}
                        <Table.Summary.Cell></Table.Summary.Cell>
                        <Table.Summary.Cell></Table.Summary.Cell>
                      </Table.Summary.Row>
                    </Table.Summary>
                  );
                }}
              >
                {selectedPOType === "Solid" && (
                  <Table.Column
                    title="Solid"
                    dataIndex="solid"
                    render={(val, r) => <Input value="Solid" disabled />}
                  />
                )}
                {selectedPOType === "Assortment" && (
                  <Table.Column
                    title="Assortment"
                    dataIndex="assortment"
                    render={(val, r) => (
                      <Input
                        value={val}
                        placeholder="Assortment"
                        onChange={(e) =>
                          setRows(
                            rows.map((row) =>
                              row.id === r.id
                                ? { ...row, assortment: e.target.value }
                                : row
                            )
                          )
                        }
                      />
                    )}
                  />
                )}

                {/* STYLE */}
                <Table.Column
                  title="Style"
                  dataIndex="style"
                  render={(val, r) => (
                    <Input
                      value={val}
                      placeholder="Style"
                      onChange={(e) =>
                        setRows(
                          rows.map((row) =>
                            row.id === r.id
                              ? { ...row, style: e.target.value }
                              : row
                          )
                        )
                      }
                    />
                  )}
                />

                {/* CARTON BOX */}

                {/* COLOUR */}
                <Table.Column
                  title="Colour"
                  dataIndex="colour"
                  render={(val, r) => (
                    <Input
                      value={val}
                      placeholder="Colour"
                      onChange={(e) =>
                        setRows(
                          rows.map((row) =>
                            row.id === r.id
                              ? { ...row, colour: e.target.value }
                              : row
                          )
                        )
                      }
                    />
                  )}
                />

                {/* SIZES */}
                <Table.Column
                  title="Sizes"
                  dataIndex="sizes"
                  width={450}
                  render={(sizes, r) => (
                    <Space wrap>
                      {sizes.map((s) => (
                        <Space.Compact key={s.size}>
                          <Tag>{s.size}</Tag>
                          <InputNumber
                            min={0}
                            value={s.qty}
                            onChange={(val) => {
                              setRows(
                                rows.map((row) => {
                                  if (row.id !== r.id) return row;

                                  const updatedSizes = row.sizes.map(
                                    (sz) =>
                                      sz.size === s.size
                                        ? { ...sz, qty: val } // ✅ update qty
                                        : sz // ✅ keep others
                                  );

                                  return calculateRow({
                                    ...row,
                                    sizes: updatedSizes,
                                  });
                                })
                              );
                            }}
                          />
                        </Space.Compact>
                      ))}

                      <Select
                        placeholder="+ Size"
                        style={{ width: 70 }}
                        onSelect={(size) => {
                          if (r.sizes.find((s) => s.size === size)) return;

                          setRows(
                            rows.map((row) =>
                              row.id === r.id
                                ? {
                                  ...row,
                                  sizes: [
                                    ...row.sizes,
                                    { size, qty: undefined },
                                  ],
                                }
                                : row
                            )
                          );
                        }}
                      >
                        {allSize.map((s) => (
                          <Select.Option key={s.value} value={s.value}>
                            {s.label || s.value}
                          </Select.Option>
                        ))}
                      </Select>
                    </Space>
                  )}
                />

                {/* MULTIPLES — ASSORTMENT ONLY */}
                {selectedPOType === "Assortment" && (
                  <Table.Column
                    title="Multiples"
                    dataIndex="multiples"
                    render={(val, r) => (
                      <InputNumber
                        min={1}
                        value={val ?? 1}
                        onChange={(v) =>
                          setRows(
                            rows.map((row) =>
                              row.id === r.id
                                ? calculateRow({ ...row, multiples: v || 1 })
                                : row
                            )
                          )
                        }
                      />
                    )}
                  />
                )}

                {/* BUNDLE — ASSORTMENT ONLY */}
                {selectedPOType === "Assortment" && (
                  <Table.Column
                    title="Bundle"
                    dataIndex="bundle"
                    render={(val, r) => (
                      <InputNumber
                        value={val ?? 0}
                        disabled
                        onChange={(v) =>
                          setRows(
                            rows.map((row) =>
                              row.id === r.id ? { ...row, bundle: v } : row
                            )
                          )
                        }
                      />
                    )}
                  />
                )}

                {/* START */}
                <Table.Column
                  title="Start"
                  dataIndex="start"
                  render={(val, r) => (
                    <InputNumber
                      min={1}
                      value={val ?? 0}
                      onChange={(v) =>
                        setRows(
                          rows.map((row) =>
                            row.id === r.id
                              ? calculateRow({ ...row, start: v || 0 })
                              : row
                          )
                        )
                      }
                    />
                  )}
                />

                {/* STOP */}
                <Table.Column
                  title="Stop"
                  dataIndex="stop"
                  render={(val, r) => (
                    <InputNumber
                      min={1}
                      value={val ?? 1}
                      onChange={(v) =>
                        setRows(
                          rows.map((row) =>
                            row.id === r.id
                              ? calculateRow({
                                ...row,
                                stop: v || row.start || 1,
                              })
                              : row
                          )
                        )
                      }
                    />
                  )}
                />

                {/* TOTAL — fully manual */}
                <Table.Column
                  title="Total"
                  dataIndex="total"
                  render={(val, r) => (
                    <InputNumber
                      value={val ?? 0}
                      disabled
                      onChange={(v) =>
                        setRows(
                          rows.map((row) =>
                            row.id === r.id ? { ...row, total: v } : row
                          )
                        )
                      }
                    />
                  )}
                />

                {/* NET TOTAL — fully manual */}
                <Table.Column
                  title="Net Total"
                  dataIndex="netTotal"
                  render={(val, r) => (
                    <InputNumber
                      value={val ?? 0}
                      disabled
                      onChange={(v) =>
                        setRows(
                          rows.map((row) =>
                            row.id === r.id ? { ...row, netTotal: v } : row
                          )
                        )
                      }
                    />
                  )}
                />
                <Table.Column
                  title=""
                  render={(record) => (
                    <Button
                      type="primary"
                      icon={<PlusSquareOutlined />}
                      onClick={() => {
                        setRows((prevRows) => {
                          const index = prevRows.findIndex(
                            (row) => row.id === record.id
                          );

                          if (index === -1) return prevRows;

                          const duplicatedRow = {
                            ...record,
                            id: Date.now(),
                            sizes: record.sizes?.map((s) => ({ ...s })) || [],
                          };

                          return [
                            ...prevRows.slice(0, index + 1),
                            duplicatedRow,
                            ...prevRows.slice(index + 1),
                          ];
                        });
                      }}
                    />
                  )}
                />
                {/* ACTION */}
                <Table.Column
                  title=""
                  render={(r) => (
                    <Button
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() => setRows(rows.filter((i) => i.id !== r.id))}
                    />
                  )}
                />

              </Table>

              <Button
                type="dashed"
                block
                icon={<PlusCircleOutlined />}
                onClick={addRow}
                style={{ marginTop: 10 }}
              >
                Add Row
              </Button>

              <Row justify="end" style={{ marginTop: 16 }}>
                <Space>
                  {/* <Button
                    onClick={() => {
                      resetAddPOModal();
                      setIsModalOpen(false);
                      setSelectedPOType(null);
                    }}
                    onCancel={() => {
                      resetAddPOModal();
                      setIsModalOpen(false);
                      setSelectedPOType(null);
                      setIsEditMode(false); // 🔥 important
                    }}
                  >
                    Cancel
                  </Button> */}
                  <Button type="primary" onClick={handleAddPO}>
                    {isEditMode ? "Update PO" : "Add PO"}
                  </Button>
                </Space>
              </Row>
            </Form>
          </Modal>

          <Modal
            open={editModalOpen}
            width={1500}
            onCancel={() => {
              resetAddPOModal();
              setEditModalOpen(false);
              setSelectedPOType(null);
            }}
            footer={null}
            title={"Edit Purchase Order"}
          >
            <Form layout="vertical" form={form}>
              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item
                    label="PO ID"
                    name="poId"
                    rules={[{ required: true }]}
                  >
                    <Input disabled={!isDraft} />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="Date" name="date">
                    <DatePicker style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="Type"
                    name="type"
                    initialValue={selectedPOType}
                  >
                    <Select disabled>
                      <Select.Option value="Standard">Standard</Select.Option>
                      <Select.Option value="Rush">Rush</Select.Option>
                      <Select.Option value="Bulk">Bulk</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
              {/* <Card
                size="small"
                style={{
                  border: "1px dashed #cbd5e1",
                  borderRadius: 10,
                  marginBottom: 20,
                  background: "#f8fafc",
                }}
              >
                <Space
                  direction="vertical"
                  align="center"
                  style={{ width: "100%" }}
                >
                  <Upload
                    accept=".csv"
                    beforeUpload={handleCSVUpload}
                    showUploadList={false}
                    disabled={uploading}
                  >
                    <Button
                      type="default"
                      loading={uploading}
                      style={{
                        minWidth: 180,
                        borderRadius: 6,
                      }}
                    >
                      Upload CSV File
                    </Button>
                  </Upload>

                  {uploadedFileName && (
                    <Text type="success" style={{ fontSize: 13 }}>
                      Uploaded file: <strong>{uploadedFileName}</strong>
                    </Text>
                  )}

                  {uploading && (
                    <Progress
                      percent={uploadProgress}
                      size="small"
                      style={{ width: "100%" }}
                      status="active"
                    />
                  )}

                  {uploadError && (
                    <Text type="danger" style={{ fontSize: 13 }}>
                      {uploadError}
                    </Text>
                  )}
                </Space>
              </Card> */}

              <Divider>Line Items</Divider>

              <Table
                dataSource={rows}
                rowKey="id"
                pagination={false}
                bordered
                style={{ width: "100%", marginTop: 10 }}
                summary={() => {
                  const s = getCreatePOSummary();

                  return (
                    <Table.Summary fixed="top">
                      <Table.Summary.Row style={{ background: "#fafafa" }}>
                        {/* Solid / Assortment */}
                        <Table.Summary.Cell>
                          <Text strong>{s.names}</Text>
                        </Table.Summary.Cell>

                        {/* Style */}
                        <Table.Summary.Cell>
                          <Text strong>{s.styleCount}</Text>
                        </Table.Summary.Cell>

                        {/* Colour */}
                        <Table.Summary.Cell>
                          <Text strong>{s.colourCount}</Text>
                        </Table.Summary.Cell>

                        {/* Sizes */}
                        <Table.Summary.Cell>
                          <Text strong>Total</Text>
                        </Table.Summary.Cell>

                        {/* Multiples — ONLY if Assortment */}
                        {(selectedPOType === "Assortment" ||
                          selectedPOType === "assorted") && (
                            <Table.Summary.Cell>
                              <Text strong>{s.totalMultiples}</Text>
                            </Table.Summary.Cell>
                          )}

                        {/* Bundle — ONLY if Assortment */}
                        {(selectedPOType === "Assortment" ||
                          selectedPOType === "assorted") && (
                            <Table.Summary.Cell>
                              <Text strong>{s.totalBundles}</Text>
                            </Table.Summary.Cell>
                          )}

                        {/* Start */}
                        <Table.Summary.Cell>-</Table.Summary.Cell>

                        {/* Stop */}
                        <Table.Summary.Cell>-</Table.Summary.Cell>

                        {/* Total */}
                        <Table.Summary.Cell>
                          <Text strong>{s.totalQty}</Text>
                        </Table.Summary.Cell>

                        {/* Net Total */}
                        <Table.Summary.Cell>
                          <Text strong>{s.totalNetQty}</Text>
                        </Table.Summary.Cell>

                        {/* Action */}
                        <Table.Summary.Cell></Table.Summary.Cell>
                        <Table.Summary.Cell></Table.Summary.Cell>
                      </Table.Summary.Row>
                    </Table.Summary>
                  );
                }}
              >
                {selectedPOType === "Solid" && (
                  <Table.Column
                    title="Solid"
                    dataIndex="solid"
                    render={(val, r) => <Input value="Solid" disabled />}
                  />
                )}
                {selectedPOType === "Assortment" && (
                  <Table.Column
                    title="Assortment"
                    dataIndex="assortment"
                    render={(val, r) => (
                      <Input
                        value={val}
                        placeholder="Assortment"
                        disabled={!isDraft}
                        onChange={(e) =>
                          setRows(
                            rows.map((row) =>
                              row.id === r.id
                                ? { ...row, assortment: e.target.value }
                                : row
                            )
                          )
                        }
                      />
                    )}
                  />
                )}

                {/* STYLE */}
                <Table.Column
                  title="Style"
                  dataIndex="style"
                  render={(val, r) => (
                    <Input
                      value={val}
                      placeholder="Style"
                      onChange={(e) =>
                        setRows(
                          rows.map((row) =>
                            row.id === r.id
                              ? { ...row, style: e.target.value }
                              : row
                          )
                        )
                      }
                    />
                  )}
                />

                {/* CARTON BOX */}

                {/* COLOUR */}
                <Table.Column
                  title="Colour"
                  dataIndex="colour"
                  render={(val, r) => (
                    <Input
                      value={val}
                      placeholder="Colour"
                      onChange={(e) =>
                        setRows(
                          rows.map((row) =>
                            row.id === r.id
                              ? { ...row, colour: e.target.value }
                              : row
                          )
                        )
                      }
                    />
                  )}
                />

                {/* SIZES */}
                <Table.Column
                  title="Sizes"
                  dataIndex="sizes"
                  width={450}
                  render={(sizes, r) => (
                    <Space wrap>
                      {sizes.map((s) => (
                        <Space.Compact key={s.size}>
                          <Tag>{s.size}</Tag>
                          <InputNumber
                            min={0}
                            value={s.qty}
                            disabled={!isDraft}
                            onChange={(val) => {
                              setRows(
                                rows.map((row) => {
                                  if (row.id !== r.id) return row;

                                  const updatedSizes = row.sizes.map(
                                    (sz) =>
                                      sz.size === s.size
                                        ? { ...sz, qty: val } // ✅ update qty
                                        : sz // ✅ keep others
                                  );

                                  return calculateRow({
                                    ...row,
                                    sizes: updatedSizes,
                                  });
                                })
                              );
                            }}
                          />
                        </Space.Compact>
                      ))}

                      <Select
                        disabled={!isDraft}
                        placeholder="+ Size"
                        style={{ width: 70 }}
                        onSelect={(size) => {
                          if (r.sizes.find((s) => s.size === size)) return;

                          setRows(
                            rows.map((row) =>
                              row.id === r.id
                                ? {
                                  ...row,
                                  sizes: [
                                    ...row.sizes,
                                    { size, qty: undefined },
                                  ],
                                }
                                : row
                            )
                          );
                        }}
                      >
                        {allSize.map((s) => (
                          <Select.Option key={s.value} value={s.value}>
                            {s.label || s.value}
                          </Select.Option>
                        ))}
                      </Select>
                    </Space>
                  )}
                />

                {/* MULTIPLES — ASSORTMENT ONLY */}
                {(selectedPOType === "Assortment" ||
                  selectedPOType === "assorted") && (
                    <Table.Column
                      title="Multiples"
                      dataIndex="multiples"
                      render={(val, r) => (
                        <InputNumber
                          min={1}
                          value={val ?? 1}
                          disabled={!isDraft}
                          onChange={(v) =>
                            setRows(
                              rows.map((row) =>
                                row.id === r.id
                                  ? calculateRow({ ...row, multiples: v || 1 })
                                  : row
                              )
                            )
                          }
                        />
                      )}
                    />
                  )}

                {/* BUNDLE — ASSORTMENT ONLY */}
                {(selectedPOType === "Assortment" ||
                  selectedPOType === "assorted") && (
                    <Table.Column
                      title="Bundle"
                      dataIndex="bundle"
                      render={(val, r) => (
                        <InputNumber
                          value={val ?? 0}
                          disabled
                          onChange={(v) =>
                            setRows(
                              rows.map((row) =>
                                row.id === r.id ? { ...row, bundle: v } : row
                              )
                            )
                          }
                        />
                      )}
                    />
                  )}

                {/* START */}
                <Table.Column
                  title="Start"
                  dataIndex="start"
                  render={(val, r) => (
                    <InputNumber
                      min={1}
                      value={val ?? 0}
                      disabled={!isDraft}
                      onChange={(v) =>
                        setRows(
                          rows.map((row) =>
                            row.id === r.id
                              ? calculateRow({ ...row, start: v || 0 })
                              : row
                          )
                        )
                      }
                    />
                  )}
                />

                {/* STOP */}
                <Table.Column
                  title="Stop"
                  dataIndex="stop"
                  render={(val, r) => (
                    <InputNumber
                      min={1}
                      value={val ?? 1}
                      disabled={!isDraft}
                      onChange={(v) =>
                        setRows(
                          rows.map((row) =>
                            row.id === r.id
                              ? calculateRow({
                                ...row,
                                stop: v || row.start || 1,
                              })
                              : row
                          )
                        )
                      }
                    />
                  )}
                />

                {/* TOTAL — fully manual */}
                <Table.Column
                  title="Total"
                  dataIndex="total"
                  render={(val, r) => (
                    <InputNumber
                      value={val ?? 0}
                      disabled
                      onChange={(v) =>
                        setRows(
                          rows.map((row) =>
                            row.id === r.id ? { ...row, total: v } : row
                          )
                        )
                      }
                    />
                  )}
                />

                {/* NET TOTAL — fully manual */}
                <Table.Column
                  title="Net Total"
                  dataIndex="netTotal"
                  render={(val, r) => (
                    <InputNumber
                      value={val ?? 0}
                      disabled
                      onChange={(v) =>
                        setRows(
                          rows.map((row) =>
                            row.id === r.id ? { ...row, netTotal: v } : row
                          )
                        )
                      }
                    />
                  )}
                />
                <Table.Column
                  title=""
                  render={(record) => (
                    <Button
                      type="primary"
                      icon={<PlusSquareOutlined />}
                      onClick={() => {
                        setRows((prevRows) => {
                          const index = prevRows.findIndex(
                            (row) => row.id === record.id
                          );

                          if (index === -1) return prevRows;

                          const duplicatedRow = {
                            ...record,
                            id: Date.now(),
                            sizes: record.sizes?.map((s) => ({ ...s })) || [],
                          };

                          return [
                            ...prevRows.slice(0, index + 1),
                            duplicatedRow,
                            ...prevRows.slice(index + 1),
                          ];
                        });
                      }}
                    />
                  )}
                />
                {/* ACTION */}
                <Table.Column
                  title=""
                  render={(r) => (
                    <Button
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() => setRows(rows.filter((i) => i.id !== r.id))}
                    />
                  )}
                />
              </Table>

              <Button
                type="dashed"
                block
                icon={<PlusCircleOutlined />}
                onClick={addRow}
                style={{ marginTop: 10 }}
              >
                Add Row
              </Button>

              <Row justify="end" style={{ marginTop: 16 }}>
                <Space>
                  {/* <Button
                    onClick={() => {
                      resetAddPOModal();
                      setIsModalOpen(false);
                      setSelectedPOType(null);
                    }}
                    onCancel={() => {
                      resetAddPOModal();
                      setIsModalOpen(false);
                      setSelectedPOType(null);
                      setIsEditMode(false); // 🔥 important
                    }}
                  >
                    Cancel
                  </Button> */}
                  <Button
                    type="primary"
                    onClick={() => {
                      if (editPOStatus === "pending") {
                        handleUpdatependingPO(); // pendingeditpo
                      } else {
                        handleUpdatePO(); // create
                      }
                    }}
                  >
                    Update PO
                  </Button>
                </Space>
              </Row>
            </Form>
          </Modal>
        </div>
      </div>
      <Modal
        open={editSizesModalOpen}
        title={`Edit Sizes for ${editingRow?.style || ""}`}
        footer={null}
        onCancel={() => {
          setEditingRow(null);
          setEditSizesModalOpen(false);
        }}
        width={600}
        className="edit-sizes-modal"
      >
        <Space direction="vertical" style={{ width: "100%" }}>
          {(editingRow?.sizes
            ? Object.entries(editingRow.sizes).map(([size, qty]) => ({
              size,
              qty,
            }))
            : []
          ).map((s, idx) => (
            <Space key={s.size} align="center" className="size-row">
              <Tag className="size-tag">{s.size}</Tag>
              <InputNumber
                min={0}
                value={s.qty}
                onChange={(val) => {
                  setEditingRow((prev) => {
                    const newSizes = { ...prev.sizes, [s.size]: val };
                    return { ...prev, sizes: newSizes };
                  });
                }}
                className="size-input"
              />
            </Space>
          ))}

          <Row justify="end" className="modal-footer-row">
            <Space>
              <Button
                onClick={() => {
                  setEditingRow(null);
                  setEditSizesModalOpen(false);
                }}
                className="cancel-btn"
              >
                Cancel
              </Button>
              <Button
                type="primary"
                onClick={() => {
                  if (!editingRow) return;

                  const payload = {
                    po_number: currentPO.po_number,
                    carton_box: editingRow.carton_box || "",
                    sizes: editingRow.sizes,
                  };

                  dispatch(updateSolidPO(payload));

                  // ✅ trigger effect
                  setSolidUpdated(true);

                  setEditingRow(null);
                  setEditSizesModalOpen(false);
                }}
              >
                Save
              </Button>
            </Space>
          </Row>
        </Space>
      </Modal>
      <Modal
        open={epcModalOpen}
        title="EPC Details"
        footer={null}
        width={700}
        onCancel={() => {
          setEpcModalOpen(false);
          setEpcContext(null);
        }}
      >
        <Table
          size="small"
          pagination={false}
          rowKey="epc"
          dataSource={uniqueBundles}
          columns={columnsEpc}
        />
      </Modal>


      <Modal
        open={epcDetailOpen}
        title={
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 300,
              fontSize: 16 // 👈 increase/decrease gap here
            }}
          >
            <span>EPC List</span>
            <span style={{ fontWeight: 500 }}>
              Qty: {selectedEpcs.length}
            </span>
          </div>
        }
        footer={null}
        width={500}
        onCancel={() => setEpcDetailOpen(false)}
      >
        {/* ========= SOLID ========= */}
        {epcContext?.type === "SOLID" && (
          <Table
            size="small"
            pagination={false}
            rowKey="epc"
            dataSource={selectedEpcs.map((epc, i) => ({
              key: i,
              epc,
            }))}
            columns={[
              {
                title: "S.No",
                render: (_, __, i) => i + 1,
                width: 80,
              },
              {
                title: "EPC Code",
                dataIndex: "epc",
                render: (epc) => (
                  <span style={{ fontFamily: "monospace" }}>{epc}</span>
                ),
              },
            ]}
          />
        )}

        {/* ========= ASSORTMENT ========= */}
        {epcContext?.type === "ASSORTMENT" &&
          Object.entries(groupedByBundle).map(([bundle, epcs]) => (
            <div key={bundle} style={{ marginBottom: 24 }}>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 16,
                  marginBottom: 8,
                }}
              >
                Bundle: {bundle} (Qty: {epcs.length})
              </div>

              <Table
                size="small"
                pagination={false}
                rowKey="epc"
                dataSource={epcs.map((epc, i) => ({
                  key: i,
                  epc,
                }))}
                columns={[
                  {
                    title: "S.No",
                    render: (_, __, i) => i + 1,
                    width: 80,
                  },
                  {
                    title: "EPC Code",
                    dataIndex: "epc",
                    render: (epc) => (
                      <span style={{ fontFamily: "monospace" }}>{epc}</span>
                    ),
                  },
                ]}
              />
            </div>
          ))}
      </Modal>




    </ConfigProvider>
  );
}