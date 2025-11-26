"use client";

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

export default function AccidentReportForm() {
  const [form, setForm] = useState({
    date: "",
    regNo: "",
    driver: "",
    location: "",
    description: "",
    injuries: "",
    witnesses: "",
    reportedTo: "",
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
    doc.text("Accident / Incident Report", 10, 10);
    doc.setFontSize(12);
    const lines = [
      `Date: ${form.date}`,
      `Vehicle Reg. No.: ${form.regNo}`,
      `Driver: ${form.driver}`,
      `Location: ${form.location}`,
      `Description of Incident: ${form.description}`,
      `Injuries / Damage: ${form.injuries}`,
      `Witnesses: ${form.witnesses}`,
      `Reported To: ${form.reportedTo}`,
    ];
    lines.forEach((line, i) => doc.text(line, 10, 20 + i * 10));
    doc.save(`accident-report-${form.date || "entry"}.pdf`);
    alert("Form saved as PDF!");
    setForm({
      date: "",
      regNo: "",
      driver: "",
      location: "",
      description: "",
      injuries: "",
      witnesses: "",
      reportedTo: "",
    });
  };

  return (
    <div className={formContainer}>
      <h1 className={formTitle}>Accident / Incident Report</h1>
      <form onSubmit={handleSubmit}>
        <div className={formRow}>
          <div className={formGroup}>
            <label className={formLabel}>
              Date <span className={requiredField}>*</span>
            </label>
            <input 
              name="date" 
              type="datetime-local" 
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
              placeholder="ABC 1234"
            />
          </div>
        </div>

        <div className={formRow}>
          <div className={formGroup}>
            <label className={formLabel}>
              Driver Name
            </label>
            <input 
              name="driver" 
              type="text" 
              className={formInput} 
              value={form.driver} 
              onChange={handleChange} 
              placeholder="Full name of the driver"
            />
          </div>
          
          <div className={formGroup}>
            <label className={formLabel}>
              Location <span className={requiredField}>*</span>
            </label>
            <input 
              name="location" 
              type="text" 
              className={formInput} 
              value={form.location} 
              onChange={handleChange} 
              required
              placeholder="Where did the incident occur?"
            />
          </div>
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Description of Incident <span className={requiredField}>*</span>
          </label>
          <textarea 
            name="description" 
            className={formTextarea} 
            value={form.description} 
            onChange={handleChange} 
            required
            rows={4}
            placeholder="Provide a detailed description of what happened..."
          />
        </div>

        <div className={formRow}>
          <div className={formGroup}>
            <label className={formLabel}>
              Injuries / Damage
            </label>
            <textarea 
              name="injuries" 
              className={formTextarea} 
              value={form.injuries} 
              onChange={handleChange} 
              rows={3}
              placeholder="Describe any injuries or damage..."
            />
          </div>
          
          <div className={formGroup}>
            <label className={formLabel}>
              Witnesses
            </label>
            <textarea 
              name="witnesses" 
              className={formTextarea} 
              value={form.witnesses} 
              onChange={handleChange} 
              rows={3}
              placeholder="Names and contact information of any witnesses..."
            />
          </div>
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Reported To <span className={requiredField}>*</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <select 
                name="reportedTo" 
                className={formInput}
                value={form.reportedTo} 
                onChange={handleChange} 
                required
              >
                <option value="">Select who was notified</option>
                <option value="Police">Police</option>
                <option value="Insurance Company">Insurance Company</option>
                <option value="Company Management">Company Management</option>
                <option value="Other">Other</option>
              </select>
            </div>
            {form.reportedTo === 'Other' && (
              <input 
                type="text" 
                className={formInput} 
                placeholder="Please specify"
                value={form.reportedToOther || ''}
                onChange={(e) => setForm(prev => ({ ...prev, reportedTo: e.target.value }))}
              />
            )}
          </div>
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Additional Notes / Action Taken
          </label>
          <textarea 
            name="additionalNotes" 
            className={formTextarea} 
            value={form.additionalNotes || ''} 
            onChange={handleChange} 
            rows={3}
            placeholder="Any additional information or immediate actions taken..."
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
