"use client";
// This is Form 4: Maintenance & Repair Log. The sidebar from layout.js will provide navigation.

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
  formFooter,
  formRow
} from "@/app/styles/formStyles";

export default function MaintenanceLogForm() {
  const [form, setForm] = useState({
    date: "",
    regNo: "",
    serviceType: "",
    provider: "",
    cost: "",
    approval: "",
    nextService: "",
    remarks: ""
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
    doc.text("Maintenance & Repair Log", 10, 10);
    doc.setFontSize(12);
    const lines = [
      `Date: ${form.date}`,
      `Vehicle Reg. No.: ${form.regNo}`,
      `Type of Service / Repair: ${form.serviceType}`,
      `Service Provider: ${form.provider}`,
      `Cost (MK): ${form.cost}`,
      `Approval: ${form.approval}`,
      `Next Service Date: ${form.nextService}`,
      `Remarks: ${form.remarks}`
    ];
    lines.forEach((line, i) => doc.text(line, 10, 20 + i * 10));
    doc.save(`maintenance-log-${form.date || "entry"}.pdf`);
    alert("Form saved as PDF!");
    setForm({
      date: "",
      regNo: "",
      serviceType: "",
      provider: "",
      cost: "",
      approval: "",
      nextService: "",
      remarks: ""
    });
  };

  return (
    <div className={formContainer}>
      <h1 className={formTitle}>Maintenance & Repair Log</h1>
      <form onSubmit={handleSubmit}>
        <div className={formRow}>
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
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Type of Service / Repair <span className={requiredField}>*</span>
          </label>
          <select 
            name="serviceType" 
            className={formInput} 
            value={form.serviceType} 
            onChange={handleChange} 
            required
          >
            <option value="">Select service type</option>
            <option value="Routine Maintenance">Routine Maintenance</option>
            <option value="Engine Repair">Engine Repair</option>
            <option value="Tire Service">Tire Service</option>
            <option value="Brake Service">Brake Service</option>
            <option value="Electrical">Electrical</option>
            <option value="Suspension">Suspension</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className={formRow}>
          <div className={formGroup}>
            <label className={formLabel}>
              Service Provider <span className={requiredField}>*</span>
            </label>
            <input 
              name="provider" 
              type="text" 
              className={formInput} 
              value={form.provider} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className={formGroup}>
            <label className={formLabel}>
              Cost (MWK) <span className={requiredField}>*</span>
            </label>
            <input 
              name="cost" 
              type="number" 
              className={formInput} 
              value={form.cost} 
              onChange={handleChange} 
              required 
              min="0"
              step="0.01"
            />
          </div>
        </div>

        <div className={formRow}>
          <div className={formGroup}>
            <label className={formLabel}>
              Approval <span className={requiredField}>*</span>
            </label>
            <select 
              name="approval" 
              className={formInput}
              value={form.approval} 
              onChange={handleChange} 
              required
            >
              <option value="">Select approval status</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          
          <div className={formGroup}>
            <label className={formLabel}>
              Next Service Date
            </label>
            <input 
              name="nextService" 
              type="date" 
              className={formInput} 
              value={form.nextService} 
              onChange={handleChange} 
              min={form.date}
            />
          </div>
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Remarks
          </label>
          <textarea 
            name="remarks" 
            className={formTextarea} 
            value={form.remarks} 
            onChange={handleChange}
            rows="3"
          ></textarea>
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
