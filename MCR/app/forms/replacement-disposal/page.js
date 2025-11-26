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

export default function ReplacementDisposalForm() {
  const [form, setForm] = useState({
    date: "",
    regNo: "",
    action: "",
    reason: "",
    replacementDetails: "",
    approval: "",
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
    doc.text("Vehicle Replacement / Disposal", 10, 10);
    doc.setFontSize(12);
    const lines = [
      `Date: ${form.date}`,
      `Vehicle Reg. No.: ${form.regNo}`,
      `Action (Replacement / Disposal): ${form.action}`,
      `Reason: ${form.reason}`,
      `Replacement Vehicle / Disposal Details: ${form.replacementDetails}`,
      `Approval: ${form.approval}`,
    ];
    lines.forEach((line, i) => doc.text(line, 10, 20 + i * 10));
    doc.save(`replacement-disposal-${form.regNo || "entry"}.pdf`);
    alert("Form saved as PDF!");
    setForm({
      date: "",
      regNo: "",
      action: "",
      reason: "",
      replacementDetails: "",
      approval: "",
    });
  };

  return (
    <div className={formContainer}>
      <h1 className={formTitle}>Vehicle Replacement / Disposal</h1>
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
              placeholder="ABC 1234"
            />
          </div>
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Action Type <span className={requiredField}>*</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {['Replacement', 'Disposal'].map((action, index) => (
              <div key={`action-${index}`} className="flex items-center">
                <input 
                  type="radio" 
                  id={`action-${index}`}
                  name="action"
                  className="h-4 w-4 text-blue-600"
                  checked={form.action === action}
                  onChange={() => setForm(prev => ({ ...prev, action }))}
                  required
                />
                <label htmlFor={`action-${index}`} className="ml-2 text-gray-700">
                  {action}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Reason for {form.action || 'Action'} <span className={requiredField}>*</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {[
              'End of Service Life',
              'Excessive Maintenance',
              'Accident Damage',
              'Fleet Upgrade',
              'Operational Requirements',
              'Other'
            ].map((reason, index) => (
              <div key={`reason-${index}`} className="flex items-center">
                <input 
                  type="radio" 
                  id={`reason-${index}`}
                  name="reason"
                  className="h-4 w-4 text-blue-600"
                  checked={form.reason === reason}
                  onChange={() => setForm(prev => ({ ...prev, reason }))}
                  required
                />
                <label htmlFor={`reason-${index}`} className="ml-2 text-sm text-gray-700">
                  {reason}
                </label>
              </div>
            ))}
          </div>
          {form.reason === 'Other' && (
            <input 
              type="text" 
              className={formInput} 
              placeholder="Please specify reason"
              value={form.otherReason || ''}
              onChange={(e) => setForm(prev => ({ 
                ...prev, 
                reason: e.target.value 
              }))}
              required
            />
          )}
        </div>

        {form.action === 'Replacement' ? (
          <div className={formGroup}>
            <label className={formLabel}>
              Replacement Vehicle Details <span className={requiredField}>*</span>
            </label>
            <div className={formRow}>
              <div className={formGroup}>
                <input 
                  type="text" 
                  className={formInput} 
                  placeholder="New Vehicle Reg. No." 
                  value={form.newRegNo || ''}
                  onChange={(e) => setForm(prev => ({ ...prev, newRegNo: e.target.value }))}
                  required={form.action === 'Replacement'}
                />
              </div>
              <div className={formGroup}>
                <input 
                  type="text" 
                  className={formInput} 
                  placeholder="Make & Model" 
                  value={form.vehicleModel || ''}
                  onChange={(e) => setForm(prev => ({ ...prev, vehicleModel: e.target.value }))}
                  required={form.action === 'Replacement'}
                />
              </div>
            </div>
            <textarea 
              name="replacementDetails" 
              className={formTextarea} 
              value={form.replacementDetails} 
              onChange={handleChange} 
              rows={3}
              placeholder="Additional details about the replacement vehicle..."
              required={form.action === 'Replacement'}
            />
          </div>
        ) : form.action === 'Disposal' ? (
          <div className={formGroup}>
            <label className={formLabel}>
              Disposal Details <span className={requiredField}>*</span>
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {[
                'Sold at Auction',
                'Trade-in',
                'Donation',
                'Scrapped',
                'Other'
              ].map((method, index) => (
                <div key={`method-${index}`} className="flex items-center">
                  <input 
                    type="radio" 
                    id={`method-${index}`}
                    name="disposalMethod"
                    className="h-4 w-4 text-blue-600"
                    checked={form.disposalMethod === method}
                    onChange={() => setForm(prev => ({ ...prev, disposalMethod: method }))}
                    required={form.action === 'Disposal'}
                  />
                  <label htmlFor={`method-${index}`} className="ml-2 text-sm text-gray-700">
                    {method}
                  </label>
                </div>
              ))}
            </div>
            <textarea 
              name="replacementDetails" 
              className={formTextarea} 
              value={form.replacementDetails} 
              onChange={handleChange} 
              rows={3}
              placeholder="Details about the disposal process, final mileage, condition, etc..."
              required={form.action === 'Disposal'}
            />
          </div>
        ) : null}

        <div className={formGroup}>
          <label className={formLabel}>
            Approval Details <span className={requiredField}>*</span>
          </label>
          <div className={formRow}>
            <div className={formGroup}>
              <input 
                name="approval" 
                type="text" 
                className={formInput} 
                value={form.approval} 
                onChange={handleChange} 
                required 
                placeholder="Approved by (Name & Title)"
              />
            </div>
            <div className={formGroup}>
              <input 
                type="date" 
                className={formInput} 
                value={form.approvalDate || ''}
                onChange={(e) => setForm(prev => ({ ...prev, approvalDate: e.target.value }))}
                required
              />
            </div>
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
            placeholder="Any additional information or special instructions..."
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
