"use client";
// This is Form 3: Fuel Log Sheet. The sidebar from layout.js will provide navigation.

import { useState } from "react";
import {
  formContainer,
  formTitle,
  formGroup,
  formLabel,
  formInput,
  formTextarea,
  formButton,
  requiredField,
  formFooter
} from "@/app/styles/formStyles";


export default function FuelLogForm() {
  const [form, setForm] = useState({
    date: "",
    regNo: "",
    driver: "",
    fuelIssued: "",
    odometer: "",
    payment: "",
    remarks: "",
    supervisor: ""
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
    doc.text("Fuel Log Sheet", 10, 10);
    doc.setFontSize(12);
    const lines = [
      `Date: ${form.date}`,
      `Vehicle Reg. No.: ${form.regNo}`,
      `Driver: ${form.driver}`,
      `Fuel Issued (L): ${form.fuelIssued}`,
      `Odometer Reading: ${form.odometer}`,
      `Fuel Card / Cash: ${form.payment}`,
      `Remarks / Discrepancies: ${form.remarks}`,
      `Signature – Supervisor: ${form.supervisor}`
    ];
    lines.forEach((line, i) => doc.text(line, 10, 20 + i * 10));
    doc.save(`fuel-log-${form.date || "entry"}.pdf`);
    alert("Form saved as PDF!");
    setForm({
      date: "",
      regNo: "",
      driver: "",
      fuelIssued: "",
      odometer: "",
      payment: "",
      remarks: "",
      supervisor: ""
    });
  };

  return (
    <div className={formContainer}>
      <h1 className={formTitle}>Fuel Log Sheet</h1>
      <form onSubmit={handleSubmit}>
        <div className={formGroup}>
          <label className={formLabel}>
            Date <span className={requiredField}>*</span>
          </label>
          <input 
            name="date" 
            type="date" 
            className={formInput} 
            value={form.date} 
            onChange={handleChange} 
            required 
          />
        </div>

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
              Driver <span className={requiredField}>*</span>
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={formGroup}>
            <label className={formLabel}>
              Fuel Issued (L) <span className={requiredField}>*</span>
            </label>
            <input 
              name="fuelIssued" 
              type="number" 
              className={formInput} 
              value={form.fuelIssued} 
              onChange={handleChange} 
              required 
              min="0"
              step="0.01"
            />
          </div>

          <div className={formGroup}>
            <label className={formLabel}>
              Odometer Reading <span className={requiredField}>*</span>
            </label>
            <input 
              name="odometer" 
              type="number" 
              className={formInput} 
              value={form.odometer} 
              onChange={handleChange} 
              required 
              min="0"
            />
          </div>
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Fuel Card / Cash <span className={requiredField}>*</span>
          </label>
          <select 
            name="payment" 
            className={formInput}
            value={form.payment} 
            onChange={handleChange} 
            required
          >
            <option value="">Select payment method</option>
            <option value="Fuel Card">Fuel Card</option>
            <option value="Cash">Cash</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Remarks / Discrepancies
          </label>
          <textarea 
            name="remarks" 
            className={formTextarea} 
            value={form.remarks} 
            onChange={handleChange} 
            rows="3"
          />
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Supervisor Signature <span className={requiredField}>*</span>
          </label>
          <input 
            name="supervisor" 
            type="text" 
            className={formInput} 
            value={form.supervisor} 
            onChange={handleChange} 
            required 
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
