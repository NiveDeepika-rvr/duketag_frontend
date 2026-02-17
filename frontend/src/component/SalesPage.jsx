import React, { useState, useEffect } from "react";

import {
  Table,
  Button,
  Input,
  DatePicker,
  Row,
  Col,
  Typography,
  Card,
  Space,
} from "antd";
import { useSelector, useDispatch } from "react-redux";
import {
  getSales,
  getOutwardReportsAll,
} from "../appRedux/actions/Outwardreport";
import SalesTable from "./SalesTable";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

// import { useDispatch, useSelector } from "react-redux";

const { Title } = Typography;

const SalesPage = () => {
  const dispatch = useDispatch();

  const sales = useSelector((state) => state.report.sales || []);
  const summary = useSelector((state) => state.report.summary);

  const pagination = useSelector((state) => state.report.pagination);

  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState("");

  const [poNumber, setPoNumber] = useState("");
  // const [search, setSearch] = useState("");
  const allSales = useSelector((state) => state.report.reportsAll || {});

  const [printRequestParams, setPrintRequestParams] = useState(null);
  const [downloadRequested, setDownloadRequested] = useState(false);
  const [downloadParams, setDownloadParams] = useState(null);

  const handlePrint = () => {
    const params = {
      search: searchText,
      po_number: poNumber,
      fromDate: fromDate || "",
      toDate: toDate || "",
    };

    dispatch(getOutwardReportsAll(params));

    setTimeout(() => {
      setPrintRequestParams(params); // trigger printing
    }, 500);
    // Assuming your action returns a promise that resolves with data
  };

  const handleDownloadExcel = () => {
    const params = {
      search: searchText,
      po_number: poNumber,
      fromDate: fromDate || "",
      toDate: toDate || "",
    };

    // Dispatch API to fetch latest entries
    dispatch(getOutwardReportsAll(params));
    setTimeout(() => {
      // Save params & set flag
      setDownloadParams(params);
      setDownloadRequested(true); // trigger printing
    }, 500);
  };

  useEffect(() => {
    if (downloadRequested && downloadParams) {
      // Prepare data for Excel — if empty, add a dummy row with empty values
      const entries = allSales || [];

      // Prepare data for Excel — if empty, add a dummy row with empty values
      const excelData = entries.length
        ? entries.map((item) => ({
          Company: item.company_name || "",
          Item: item.item_name || "",
          ItemCode: item.item_code || "",
          ArticleNo: item.article_no || "",
          Style: item.style || "",
          Size: item.size || "",
          Colour: item.colour || "",
          Quantity: item.quantity || "",
          NetWeight: item.net_weight || "",
        }))
        : [
          {
            Company: "",
            Item: "",
            ItemCode: "",
            ArticleNo: "",
            Style: "",
            Size: "",
            Colour: "",
            Quantity: "",
            NetWeight: "",
          },
        ];

      const worksheet = XLSX.utils.json_to_sheet(excelData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "OutwardEntries");

      const excelBuffer = XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array",
      });
      const data = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });
      saveAs(data, `OutwardEntries_${new Date().toISOString()}.xlsx`);

      // Reset flags
      setDownloadRequested(false);
      setDownloadParams(null);
    }
  }, [allSales, downloadRequested, downloadParams]);

  useEffect(() => {
    if (printRequestParams && allSales) {
      const flattenedEntries = allSales.flatMap((item) =>
        item.details.map((detail) => ({
          company_name: item.company_name,
          item_name: item.item_name,
          item_code: item.item_code,
          article_no: item.article_no,
          style: item.style,
          size: detail.size,
          colour: item.colour,
          quantity: detail.quantity,
          net_weight: detail.net_weight,
        }))
      );
      printSalesReport(flattenedEntries);

      setPrintRequestParams(null);
    }
  }, [allSales, printRequestParams]);
  useEffect(() => {

    dispatch(
      getSales({
        page: currentPage,
        page_size: 10,
        search: searchText,
        fromDate: fromDate || "",
        toDate: toDate || "",
        po_number: poNumber || "",
      })
    );
  }, [dispatch, currentPage, searchText, fromDate, toDate, poNumber]);

  const columns = [
    {
      title: "Company Name",
      dataIndex: "company_name",
      key: "company_name",
    },
    {
      title: "Item Name",
      dataIndex: "item_name",
      key: "item_name",
    },
    {
      title: "Item Code",
      dataIndex: "item_code",
      key: "item_code",
    },
    {
      title: "Article No",
      dataIndex: "article_no",
      key: "article_no",
    },
    {
      title: "Style",
      dataIndex: "style",
      key: "style",
    },
    {
      title: "Size",
      dataIndex: "size",
      key: "size",
    },
    {
      title: "Colour",
      dataIndex: "colour",
      key: "colour",
    },

    {
      title: "Quantity",
      dataIndex: "total_qty",
      key: "total_qty",
      render: (value) => value ?? 0,
    },

    {
      title: "Net Weight",
      dataIndex: "total_net_weight" ?? 0,
      key: "total_net_weight",
      render: (value) => value ?? 0,
    },
  ];

  // --- Filtered Data for Search ---

  let filteredData = sales;


  const summaryRow = {
    key: "summary",
    company_name: summary.unique_companies,
    item_name: summary.total_item_names || 0,
    item_code: summary.unique_item_code || 0,

    article_no: summary.total_articlenumber || 0,
    style: summary.unique_styles || 0,
    size: summary.unique_sizes || 0,
    colour: summary.unique_colours || 0,
    manufacture_date: "-",

    total_qty: summary.total_qty ?? 0, // 👈 fixed
    total_carton_box: summary.total_carton_box ?? 0, // 👈 fixed
    total_net_weight: summary.total_net_weight ?? 0,
  };

  const flattenedSales = sales.flatMap((item) =>
    item.details.map((detail) => ({
      key: detail.id,
      company_name: item.company_name,
      item_name: item.item_name,
      item_code: item.item_code,
      article_no: item.article_no,
      style: item.style,
      colour: item.colour,
      manufacture_date: item.manufacture_date,
      size: detail.size,
      total_qty: detail.quantity,
      total_carton_box: detail.carton_box,
      total_net_weight: detail.net_weight,
    }))
  );

  const dataSource = [summaryRow, ...flattenedSales];
  const printSalesReport = (data = []) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const dateStr = new Date().toLocaleDateString("en-GB");

    // Header
    doc.setFontSize(18);
    doc.setTextColor(0, 102, 204);
    doc.setFont("helvetica", "bolditalic");
    doc.text("duketag!", pageWidth / 2, 15, { align: "center" });

    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text("Sales Report", 14, 25);
    doc.text(`Date: ${dateStr}`, pageWidth - 14, 25, { align: "right" });

    // Table
    autoTable(doc, {
      head: [
        [
          "Company Name",
          "Item Name",
          "Item Code",
          "Article No",
          "Style",
          "Size",
          "Colour",
          "Quantity",
          "Net Weight",
        ],
      ],
      body: data.length
        ? data.map((row) => [
          row.company_name || "-",
          row.item_name || "-",
          row.item_code || "-",
          row.article_no || "-",
          row.style || "-",
          row.size || "-",
          row.colour || "-",
          row.quantity ?? 0,
          row.net_weight ?? 0,
        ])
        : [["-", "-", "-", "-", "-", "-", "-", 0, 0]], // empty row if no data
      startY: 30,
      theme: "grid",
      styles: { fontSize: 9, cellPadding: 3 },
      headStyles: { fillColor: [41, 128, 185], textColor: [255, 255, 255] },
      alternateRowStyles: { fillColor: [245, 245, 245] },
    });

    window.open(doc.output("bloburl"), "_blank");
  };

  return (
    <div className="sales-container">
      {/* Header */}
      <Row justify="space-between" align="middle" className="sales-header">
        <Col>
          <Title level={3} className="sales-title">
            SALES
          </Title>
        </Col>
      </Row>

      {/* Card */}
      <Card className="sales-card" bodyStyle={{ padding: "20px" }}>
        {/* Top Controls */}
        <Row
          justify="start"
          align="middle"
          gutter={16}
          className="sales-controls"
        >
          <Col>
            <Space>
              <span>from</span>
              <DatePicker
                format="DD-MM-YYYY"
                onChange={(date) => {
                  setFromDate(date ? date.format("YYYY-MM-DD") : "");
                  setCurrentPage(1);
                }}
              />
              <span>to</span>
              <DatePicker
                format="DD-MM-YYYY"
                onChange={(date, dateString) => {
                  setToDate(date ? date.format("YYYY-MM-DD") : "");
                  setCurrentPage(1);
                }}
              />
            </Space>
          </Col>

          <Col>
            <Button type="primary" onClick={handlePrint}>
              Print
            </Button>
          </Col>

          <Col>
            <Input
              placeholder="Search Keyword"
              style={{ maxWidth: 300 }}
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setCurrentPage(1); // reset to first page on search
              }}
              onPressEnter={() => setCurrentPage(1)}
            />
          </Col>
          <Col>
            <Input
              placeholder="Search PO Number"
              style={{ maxWidth: 200 }}
              value={poNumber}
              onChange={(e) => setPoNumber(e.target.value)}
            />
          </Col>

          <Col>
            <Button
              type="primary"
              onClick={() =>
                dispatch(
                  getSales({
                    page: 1,
                    page_size: pagination.per_page + 1,
                    search: searchText,
                    po_number: poNumber, // ✅ include PO number
                    fromDate: fromDate || "",
                    toDate: toDate || "",
                  })
                )
              }
            >
              Filter
            </Button>
          </Col>
          <Col>
            <Button type="primary" onClick={handleDownloadExcel}>
              Download Excel
            </Button>
          </Col>
        </Row>

        {/* Table */}
        <Table
          columns={columns}
          dataSource={dataSource}
          pagination={{
            current: pagination.current_page || 1,
            pageSize: pagination.per_page + 1,
            total: pagination.total_items + 1,
            onChange: (page) => setCurrentPage(page),
            simple: true,
          }}
          bordered
          rowKey="key"
          // optional: you can still add inline style via onRow
          rowClassName={(record) =>
            record.key === "summary" ? "summary-row" : ""
          }
          onRow={(record) => ({
            style:
              record.key === "summary"
                ? { backgroundColor: "#caaa64ff", fontWeight: "bold" }
                : {},
          })}
        />
        {/* <SalesTable reports={filteredData} /> */}
      </Card>
    </div>
  );
};

export default SalesPage;
