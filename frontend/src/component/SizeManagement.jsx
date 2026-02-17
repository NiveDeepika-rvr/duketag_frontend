import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DeleteOutlined } from "@ant-design/icons";
import { Button, message } from "antd";
import {
  listSizes,
  createSize,
  deleteSize,
} from "../appRedux/actions";

export default function SizeManagement() {
  const dispatch = useDispatch();
const [sizeUpdated, setSizeUpdated] = useState(false);

  const sizes = useSelector((state) => state.size?.sizes || []);
  const [newSize, setNewSize] = useState("");
  const [activeTab, setActiveTab] = useState(
    () => localStorage.getItem("settingsTab") || "general"
  );

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    localStorage.setItem("settingsTab", tab);
  };

  useEffect(() => {
    dispatch(listSizes());
  }, [dispatch]);

const addSizeHandler = () => {
  const value = newSize.trim().toUpperCase();
  if (!value) return message.error("Field is required");
  if (sizes.some((s) => s.value === value))
    return message.warning("Size already added");
  
  dispatch(createSize({ value }));

  // ✅ trigger refresh
  setSizeUpdated(true);

  setNewSize("");
};

const deleteSizeHandler = (value) => {
  dispatch(deleteSize({ value }));

  // ✅ trigger refresh
  setSizeUpdated(true);
};


useEffect(() => {
  if (sizeUpdated) {
    dispatch(listSizes());
    setSizeUpdated(false);
  }
}, [sizeUpdated, dispatch]);


  return (
    <div className="size-page">
      {/* Header */}
      <div className="size-top-card">
        <div className="size-left-title">Size Management</div>
        <div className="size-right-add">
          <input
            placeholder="Enter size"
            value={newSize}
            onChange={(e) => setNewSize(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addSizeHandler()}
          />
          <Button type="primary" size="small" onClick={addSizeHandler}>
            Add Row
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="size-table-card">
        <div className="size-table-scroll">
          <table className="size-table">
            <thead>
              <tr>
                <th>Value</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {sizes.map((row) => (
                <tr key={row.value}>
                  <td>{row.value}</td>
                  <td className="size-icon-cell">
                    <DeleteOutlined
                      className="size-icon size-delete"
                      onClick={() => deleteSizeHandler(row.value)}
                    />
                  </td>
                </tr>
              ))}
              {sizes.length === 0 && (
                <tr>
                  <td colSpan={2} style={{ textAlign: "center", padding: "10px" }}>
                    No sizes found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
