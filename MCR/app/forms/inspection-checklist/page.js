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

export default function InspectionChecklistForm() {
  const [form, setForm] = useState({
    date: "",
    regNo: "",
    driver: "",
    defects: "",
    actions: "",
    inspector: "",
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
    doc.text("Vehicle Defects / Inspection Checklist", 10, 10);
    doc.setFontSize(12);
    const lines = [
      `Date: ${form.date}`,
      `Vehicle Reg. No.: ${form.regNo}`,
      `Driver: ${form.driver}`,
      `Defects / Issues Found: ${form.defects}`,
      `Actions Taken / Required: ${form.actions}`,
      `Inspector: ${form.inspector}`,
    ];
    lines.forEach((line, i) => doc.text(line, 10, 20 + i * 10));
    doc.save(`inspection-checklist-${form.regNo || "entry"}.pdf`);
    alert("Form saved as PDF!");
    setForm({
      date: "",
      regNo: "",
      driver: "",
      defects: "",
      actions: "",
      inspector: "",
    });
  };

  return (
    <div className={formContainer}>
      <h1 className={formTitle}>Vehicle Defects / Inspection Checklist</h1>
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
            Vehicle Condition
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            {[
              'Lights: All functioning',
              'Tires: Good condition and pressure',
              'Fluids: At proper levels',
              'Brakes: Working properly',
              'Steering: No issues',
              'Horn: Functional',
              'Wipers: Working properly',
              'Mirrors: Adjusted and clean'
            ].map((item, index) => (
              <div key={`condition-${index}`} className="flex items-start">
                <input 
                  type="checkbox" 
                  id={`condition-${index}`}
                  className="h-5 w-5 text-blue-600 rounded mt-0.5"
                  checked={form.defects.includes(item)}
                  onChange={(e) => {
                    let defects = form.defects.split('\n').filter(Boolean);
                    if (e.target.checked) {
                      defects.push(item);
                    } else {
                      defects = defects.filter(i => i !== item);
                    }
                    setForm(prev => ({ ...prev, defects: defects.join('\n') }));
                  }}
                />
                <label htmlFor={`condition-${index}`} className="ml-2 text-sm text-gray-700">
                  {item}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Defects / Issues Found
          </label>
          <textarea 
            name="defects" 
            className={formTextarea} 
            value={form.defects} 
            onChange={handleChange} 
            rows={4}
            placeholder="List any defects or issues found during inspection..."
          />
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Actions Taken / Required <span className={requiredField}>*</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {[
              'No action required',
              'Repair needed',
              'Maintenance scheduled',
              'Vehicle grounded',
              'Further inspection needed'
            ].map((action, index) => (
              <div key={`action-${index}`} className="flex items-center">
                <input 
                  type="radio" 
                  id={`action-${index}`}
                  name="actionType"
                  className="h-4 w-4 text-blue-600"
                  checked={form.actions.includes(action)}
                  onChange={() => {
                    setForm(prev => ({ ...prev, actions: action }));
                  }}
                />
                <label htmlFor={`action-${index}`} className="ml-2 text-sm text-gray-700">
                  {action}
                </label>
              </div>
            ))}
          </div>
          <textarea 
            name="actions" 
            className={formTextarea} 
            value={form.actions} 
            onChange={handleChange} 
            rows={3}
            placeholder="Describe the actions taken or required..."
            required
          />
        </div>

        <div className={formRow}>
          <div className={formGroup}>
            <label className={formLabel}>
              Inspector Name <span className={requiredField}>*</span>
            </label>
            <input 
              name="inspector" 
              type="text" 
              className={formInput} 
              value={form.inspector} 
              onChange={handleChange} 
              required 
              placeholder="Full name of inspector"
            />
          </div>
          
          <div className={formGroup}>
            <label className={formLabel}>
              Inspection Type
            </label>
            <select 
              name="inspectionType" 
              className={formInput}
              value={form.inspectionType || ''}
              onChange={handleChange}
            >
              <option value="">Select inspection type</option>
              <option value="Pre-Trip">Pre-Trip</option>
              <option value="Post-Trip">Post-Trip</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
              <option value="Annual">Annual</option>
              <option value="Incident">Incident</option>
            </select>
          </div>
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Additional Notes
          </label>
          <textarea 
            name="additionalNotes" 
            className={formTextarea} 
            value={form.additionalNotes || ''} 
            onChange={handleChange} 
            rows={2}
            placeholder="Any additional notes or comments..."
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
