"use client";
// This is Form 2: Trip Sheet. The sidebar from layout.js will provide navigation.

import { useState } from "react";
import {
  formContainer,
  formTitle,
  formGroup,
  formLabel,
  formInput,
  formButton,
  requiredField,
  formFooter
} from "@/app/styles/formStyles";


export default function TripSheetForm() {
  const [form, setForm] = useState({
    regNo: "",
    driver: "",
    client: "",
    startDate: "",
    startOdo: "",
    endDate: "",
    endOdo: "",
    kmTravelled: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const jsPDF = (await import("jspdf")).default;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Trip Sheet", 10, 10);
    doc.setFontSize(12);
    const lines = [
      `Vehicle Reg. No.: ${form.regNo}`,
      `Driver Name: ${form.driver}`,
      `Client / Purpose: ${form.client}`,
      `Start Date & Time: ${form.startDate}`,
      `Start Odometer: ${form.startOdo}`,
      `End Date & Time: ${form.endDate}`,
      `End Odometer: ${form.endOdo}`,
      `Km Travelled: ${form.kmTravelled}`
    ];
    lines.forEach((line, i) => doc.text(line, 10, 20 + i * 10));
    doc.save(`trip-sheet-${form.regNo || "entry"}.pdf`);
    alert("Form saved as PDF!");
    setForm({
      regNo: "",
      driver: "",
      client: "",
      startDate: "",
      startOdo: "",
      endDate: "",
      endOdo: "",
      kmTravelled: ""
    });
  };

  return (
    <div className={formContainer}>
      <h1 className={formTitle}>Trip Sheet</h1>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={formGroup}>
            <label className={formLabel}>
              Vehicle Reg. No. <span className={requiredField}>*</span>
            </label>
            <input 
              name="regNo" 
              type="text" 
              className={formInput} 
              value={form.regNo} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className={formGroup}>
            <label className={formLabel}>
              Driver Name <span className={requiredField}>*</span>
            </label>
            <input 
              name="driver" 
              type="text" 
              className={formInput} 
              value={form.driver} 
              onChange={handleChange} 
              required 
            />
          </div>
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Client / Purpose <span className={requiredField}>*</span>
          </label>
          <input 
            name="client" 
            type="text" 
            className={formInput} 
            value={form.client} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={formGroup}>
            <label className={formLabel}>
              Start Date & Time <span className={requiredField}>*</span>
            </label>
            <input 
              name="startDate" 
              type="datetime-local" 
              className={formInput} 
              value={form.startDate} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className={formGroup}>
            <label className={formLabel}>
              Start Odometer <span className={requiredField}>*</span>
            </label>
            <input 
              name="startOdo" 
              type="number" 
              className={formInput} 
              value={form.startOdo} 
              onChange={handleChange} 
              required 
              min="0"
              step="0.1"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={formGroup}>
            <label className={formLabel}>
              End Date & Time <span className={requiredField}>*</span>
            </label>
            <input 
              name="endDate" 
              type="datetime-local" 
              className={formInput} 
              value={form.endDate} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className={formGroup}>
            <label className={formLabel}>
              End Odometer <span className={requiredField}>*</span>
            </label>
            <input 
              name="endOdo" 
              type="number" 
              className={formInput} 
              value={form.endOdo} 
              onChange={handleChange} 
              required 
              min={form.startOdo || 0}
              step="0.1"
            />
          </div>
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Km Travelled
          </label>
          <input 
            name="kmTravelled" 
            type="number" 
            className={formInput} 
            value={form.kmTravelled || (form.endOdo && form.startOdo ? form.endOdo - form.startOdo : '')} 
            onChange={handleChange} 
            readOnly={!!(form.endOdo && form.startOdo)}
            min="0"
            step="0.1"
          />
        </div>

        <div className={formFooter}>
          <button 
            type="button" 
            onClick={() => window.history.back()} 
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className={formButton}
          >
            Save as PDF
          </button>
        </div>
      </form>
    </div>
  );
}
