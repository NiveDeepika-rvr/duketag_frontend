import React, { useState, useEffect } from "react";
import { Table, Button, Input, DatePicker } from "antd";
import { exportOutwardScanPDF } from "../utils/pdfExport";
import {
    getReports,
    getOutwardEntriesAll,
} from "../appRedux/actions/Outwardreport";
import { useDispatch, useSelector } from "react-redux";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const BundleCheckReport = () => {
    const dispatch = useDispatch();

    const {
        reports = [],
        pagination_report = {},
        summary_report = {},
    } = useSelector((state) => state.report || {});

    const allEntries = useSelector((state) => state.report.entriesAll || {});
    const all = useSelector((state) => state || {});



    const [search, setSearch] = useState("");
    const [poNumber, setPoNumber] = useState("");
    const [dateRange, setDateRange] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [printRequested, setPrintRequested] = useState(false);
    const [downloadRequested, setDownloadRequested] = useState(false);
    const [downloadParams, setDownloadParams] = useState(null);
    const [printRequestParams, setPrintRequestParams] = useState(null);

    useEffect(() => {
        dispatch(
            getReports({
                page: currentPage,
                page_size: 10,
                search,
                po_number: poNumber,
                fromDate: dateRange?.[0] || "",
                toDate: dateRange?.[1] || "",
                mode: "bundlecheck"
            })
        );
        dispatch(getOutwardEntriesAll());
    }, [dispatch, currentPage, search, poNumber, dateRange]);

    const columns = [
        { title: "Company Name", dataIndex: "company_name", key: "companyName" },
        { title: "Item Name", dataIndex: "item_name", key: "itemName" },
        { title: "PO Number", dataIndex: "po_number", key: "poNumber" },
        { title: "Carton Box", dataIndex: "carton_box", key: "cartonBox" },
        { title: "Quantity", dataIndex: "quantity", key: "quantity" },
        { title: "Article No", dataIndex: "article_no", key: "articleNo" },
        { title: "Style", dataIndex: "style", key: "style" },
        { title: "Size", dataIndex: "size", key: "size" },
        { title: "Colour", dataIndex: "colour", key: "colour" },
        { title: "User", dataIndex: "user", key: "user" },
        { title: "Outward Date", dataIndex: "manufacture_date", key: "date" },
    ];
    const summaryRow = {
        key: "summary",
        company_name: summary_report.unique_companies,
        item_name: summary_report.total_items || 0,
        po_number: summary_report.unique_po_numbers || 0,
        item_code: summary_report.total_items || 0,
        article_no: summary_report.totalarticlenumber || 0,
        style: summary_report.unique_styles || 0,
        size: summary_report.unique_sizes || 0,
        colour: summary_report.unique_colours || 0,
        manufacture_date: "-",
        user: summary_report.totaluser || 0,
        quantity: summary_report.total_qty || 0,
        carton_box: summary_report.total_carton_box || 0,
        net_weight: summary_report.total_net_weight || 0,
    };
    const dataSource = [
        summaryRow,
        ...(reports || [])
            .filter(item => item.bundlecheck === true)
            .map((item, index) => ({
                ...item,
                key: item.id || `${index}`,
            })),
    ];
    const handleDownloadExcel = () => {
        const params = {
            search,
            po_number: poNumber,
            fromDate: dateRange?.[0] || "",
            toDate: dateRange?.[1] || "",
            mode: "bundlecheck"
        };

        // Dispatch API to fetch latest entries
        dispatch(getOutwardEntriesAll(params));
        setTimeout(() => {
            // Save params & set flag
            setDownloadParams(params);
            setDownloadRequested(true); // trigger printing
        }, 500);
    };

    useEffect(() => {
        if (downloadRequested && downloadParams) {
            const entries = allEntries || [];

            // Prepare data for Excel — if empty, add a dummy row with empty values
            const excelData = entries.length
                ? entries.map((item) => ({
                    Company: item.company_name,
                    Item: item.item_name,
                    ItemCode: item.item_code,
                    ArticleNo: item.article_no,
                    Style: item.style,
                    Size: item.size,
                    Colour: item.colour,
                    Quantity: item.quantity,
                    NetWeight: item.net_weight,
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
    }, [allEntries, downloadRequested, downloadParams]);

    const handlePrint = () => {
        const params = {
            search,
            po_number: poNumber,
            fromDate: dateRange?.[0] || "",
            toDate: dateRange?.[1] || "",
            mode: "bundlecheck"
        };
        // Set the flag to true and dispatch API
        setTimeout(() => {
            setPrintRequestParams(params); // trigger printing
        }, 500);
        dispatch(getOutwardEntriesAll(params));
    };

    // Watch for changes in allEntries
    useEffect(() => {
        if (printRequestParams && allEntries) {
            const entries = allEntries || [];
            const flattenedEntries = entries;

            exportOutwardScanPDF(flattenedEntries);

            setPrintRequestParams(null);
        }
    }, [allEntries, printRequestParams]);
    return (
        <div className="outwardscan-container">
            <h2 className="outwardscan-title">OUTWARD REPORT</h2>

            <div className="outwardscan-card">
                <div className="outwardscan-filters">
                    <span className="filter-label">From</span>
                    <DatePicker
                        format="DD-MM-YYYY"
                        placeholder="dd-mm-yyyy"
                        className="filter-date"
                        onChange={(date) =>
                            setDateRange([
                                date ? date.format("YYYY-MM-DD") : "",
                                dateRange[1],
                            ])
                        }
                    />
                    <span className="filter-label">To</span>
                    <DatePicker
                        format="DD-MM-YYYY"
                        placeholder="dd-mm-yyyy"
                        className="filter-date"
                        onChange={(date) =>
                            setDateRange([
                                dateRange[0],
                                date ? date.format("YYYY-MM-DD") : "",
                            ])
                        }
                    />
                    <Input
                        placeholder="Search PO No"
                        value={poNumber}
                        onChange={(e) => setPoNumber(e.target.value)}
                        className="filter-input"
                    />
                    <Button
                        type="primary"
                        onClick={() =>
                            dispatch(
                                getReports({
                                    page: 1,
                                    page_size: 10,
                                    search,
                                    po_number: poNumber,
                                    fromDate: dateRange?.[0] || "",
                                    toDate: dateRange?.[1] || "",
                                    mode: "bundlecheck"
                                })
                            )
                        }
                    >
                        Filter
                    </Button>
                    <Button
                        type="primary"
                        onClick={
                            // Dispatch API call to fetch all entries (optional)
                            handlePrint

                        }
                    >
                        Print
                    </Button>
                    <Button type="primary" onClick={handleDownloadExcel}>
                        Download Excel
                    </Button>
                </div>
                <Table
                    columns={columns}
                    dataSource={dataSource}
                    pagination={{
                        current: pagination_report.current_page,
                        pageSize: pagination_report.per_page + 1,
                        total: pagination_report.total_items + 1,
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
            </div>
        </div>
    );
};

export default BundleCheckReport;
