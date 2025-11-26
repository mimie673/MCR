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

export default function HandoverReturnForm() {
  const [form, setForm] = useState({
    regNo: "",
    model: "",
    dateTime: "",
    driver: "",
    client: "",
    purpose: "",
    fuelLevel: "",
    odoStart: "",
    odoEnd: "",
    accessories: "",
    checklistHandover: "",
    checklistReturn: "",
    signature: ""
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
    doc.text("Vehicle Handover / Return Form", 10, 10);
    doc.setFontSize(12);
    const lines = [
      `Vehicle Reg. No.: ${form.regNo}`,
      `Vehicle Type / Model: ${form.model}`,
      `Date & Time: ${form.dateTime}`,
      `Driver Name: ${form.driver}`,
      `Client Name / Dept: ${form.client}`,
      `Trip Purpose: ${form.purpose}`,
      `Fuel Level: ${form.fuelLevel}`,
      `Odometer Start: ${form.odoStart}`,
      `Odometer End: ${form.odoEnd}`,
      `Accessories Provided: ${form.accessories}`,
      `Condition Checklist – Handover: ${form.checklistHandover}`,
      `Condition Checklist – Return: ${form.checklistReturn}`,
      `Signature – Driver: ${form.signature}`
    ];
    lines.forEach((line, i) => doc.text(line, 10, 20 + i * 10));
    doc.save(`handover-return-${form.regNo || "entry"}.pdf`);
    alert("Form saved as PDF!");
    setForm({
      regNo: "",
      model: "",
      dateTime: "",
      driver: "",
      client: "",
      purpose: "",
      fuelLevel: "",
      odoStart: "",
      odoEnd: "",
      accessories: "",
      checklistHandover: "",
      checklistReturn: "",
      signature: ""
    });
  };

  return (
    <div className={formContainer}>
      <h1 className={formTitle}>Vehicle Handover / Return Form</h1>
      <form onSubmit={handleSubmit}>
        <div className={formRow}>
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
              Vehicle Type / Model <span className={requiredField}>*</span>
            </label>
            <input 
              name="model" 
              type="text" 
              className={formInput} 
              value={form.model} 
              onChange={handleChange} 
              required 
            />
          </div>
        </div>

        <div className={formRow}>
          <div className={formGroup}>
            <label className={formLabel}>
              Date & Time <span className={requiredField}>*</span>
            </label>
            <input 
              name="dateTime" 
              type="datetime-local" 
              className={formInput} 
              value={form.dateTime} 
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
            Client Name / Dept <span className={requiredField}>*</span>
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

        <div className={formGroup}>
          <label className={formLabel}>
            Trip Purpose <span className={requiredField}>*</span>
          </label>
          <input 
            name="purpose" 
            type="text" 
            className={formInput} 
            value={form.purpose} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className={formRow}>
          <div className={formGroup}>
            <label className={formLabel}>
              Fuel Level <span className={requiredField}>*</span>
            </label>
            <select 
              name="fuelLevel" 
              className={formInput}
              value={form.fuelLevel} 
              onChange={handleChange} 
              required
            >
              <option value="">Select fuel level</option>
              <option value="Full">Full</option>
              <option value="3/4">3/4</option>
              <option value="1/2">1/2</option>
              <option value="1/4">1/4</option>
              <option value="Empty">Empty</option>
            </select>
          </div>
          
          <div className={formGroup}>
            <label className={formLabel}>
              Odometer Start (km) <span className={requiredField}>*</span>
            </label>
            <input 
              name="odoStart" 
              type="number" 
              className={formInput} 
              value={form.odoStart} 
              onChange={handleChange} 
              required 
              min="0"
              step="0.1"
            />
          </div>
        </div>

        <div className={formRow}>
          <div className={formGroup}>
            <label className={formLabel}>
              Odometer End (km)
            </label>
            <input 
              name="odoEnd" 
              type="number" 
              className={formInput} 
              value={form.odoEnd} 
              onChange={handleChange} 
              min={form.odoStart || 0}
              step="0.1"
            />
          </div>
          
          <div className={formGroup}>
            <label className={formLabel}>
              Distance Travelled (km)
            </label>
            <input 
              type="number" 
              className={`${formInput} bg-gray-50`} 
              value={form.odoEnd && form.odoStart ? (form.odoEnd - form.odoStart).toFixed(1) : ''} 
              readOnly 
            />
          </div>
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Accessories Provided
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
            {['Spare Tire', 'Jack', 'Wheel Spanner', 'First Aid Kit', 'Fire Extinguisher', 'Triangle'].map(item => (
              <div key={item} className="flex items-center">
                <input 
                  type="checkbox" 
                  id={item.replace(/\s+/g, '')} 
                  className="h-4 w-4 text-blue-600 rounded"
                  checked={form.accessories.includes(item)}
                  onChange={(e) => {
                    let newAccessories = form.accessories.split(',').filter(Boolean);
                    if (e.target.checked) {
                      newAccessories.push(item);
                    } else {
                      newAccessories = newAccessories.filter(acc => acc !== item);
                    }
                    setForm(prev => ({ ...prev, accessories: newAccessories.join(',') }));
                  }}
                />
                <label htmlFor={item.replace(/\s+/g, '')} className="ml-2 text-sm text-gray-700">
                  {item}
                </label>
              </div>
            ))}
            <div className="flex items-center">
              <input 
                type="checkbox" 
                id="otherAccessory" 
                className="h-4 w-4 text-blue-600 rounded"
                checked={form.accessories.split(',').some(acc => !['Spare Tire', 'Jack', 'Wheel Spanner', 'First Aid Kit', 'Fire Extinguisher', 'Triangle'].includes(acc) && acc)}
                onChange={(e) => {
                  if (!e.target.checked) {
                    const newAccessories = form.accessories.split(',').filter(acc => 
                      ['Spare Tire', 'Jack', 'Wheel Spanner', 'First Aid Kit', 'Fire Extinguisher', 'Triangle'].includes(acc)
                    );
                    setForm(prev => ({ ...prev, accessories: newAccessories.join(',') }));
                  }
                }}
              />
              <label htmlFor="otherAccessory" className="ml-2 text-sm text-gray-700">
                Other:
              </label>
              <input 
                type="text" 
                className="ml-2 px-2 py-1 border rounded text-sm w-full max-w-[120px]" 
                placeholder="Specify"
                value={form.accessories.split(',').find(acc => !['Spare Tire', 'Jack', 'Wheel Spanner', 'First Aid Kit', 'Fire Extinguisher', 'Triangle', ''].includes(acc)) || ''}
                onChange={(e) => {
                  const otherAccessories = form.accessories.split(',').filter(acc => 
                    ['Spare Tire', 'Jack', 'Wheel Spanner', 'First Aid Kit', 'Fire Extinguisher', 'Triangle', ''].includes(acc)
                  );
                  if (e.target.value) {
                    otherAccessories.push(e.target.value);
                  }
                  setForm(prev => ({ ...prev, accessories: otherAccessories.join(',') }));
                }}
              />
            </div>
          </div>
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Condition Checklist – Handover
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            {[
              'Exterior: No visible damage',
              'Lights: All functioning',
              'Tires: Good condition',
              'Interior: Clean and undamaged',
              'Instruments: All working',
              'Fluids: At proper levels'
            ].map((item, index) => (
              <div key={`handover-${index}`} className="flex items-start">
                <input 
                  type="checkbox" 
                  id={`handover-${index}`}
                  className="h-5 w-5 text-blue-600 rounded mt-0.5"
                  checked={form.checklistHandover.includes(item)}
                  onChange={(e) => {
                    let checklist = form.checklistHandover.split('\n').filter(Boolean);
                    if (e.target.checked) {
                      checklist.push(item);
                    } else {
                      checklist = checklist.filter(i => i !== item);
                    }
                    setForm(prev => ({ ...prev, checklistHandover: checklist.join('\n') }));
                  }}
                />
                <label htmlFor={`handover-${index}`} className="ml-2 text-sm text-gray-700">
                  {item}
                </label>
              </div>
            ))}
          </div>
          <textarea 
            name="checklistHandover" 
            className={`${formTextarea} mt-2`} 
            placeholder="Additional notes for handover..."
            value={form.checklistHandover} 
            onChange={handleChange}
            rows="2"
          />
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Condition Checklist – Return
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            {[
              'Exterior: No new damage',
              'Lights: All functioning',
              'Tires: No visible damage',
              'Interior: Clean and undamaged',
              'Instruments: All working',
              'Fuel level: As per policy'
            ].map((item, index) => (
              <div key={`return-${index}`} className="flex items-start">
                <input 
                  type="checkbox" 
                  id={`return-${index}`}
                  className="h-5 w-5 text-blue-600 rounded mt-0.5"
                  checked={form.checklistReturn.includes(item)}
                  onChange={(e) => {
                    let checklist = form.checklistReturn.split('\n').filter(Boolean);
                    if (e.target.checked) {
                      checklist.push(item);
                    } else {
                      checklist = checklist.filter(i => i !== item);
                    }
                    setForm(prev => ({ ...prev, checklistReturn: checklist.join('\n') }));
                  }}
                />
                <label htmlFor={`return-${index}`} className="ml-2 text-sm text-gray-700">
                  {item}
                </label>
              </div>
            ))}
          </div>
          <textarea 
            name="checklistReturn" 
            className={`${formTextarea} mt-2`} 
            placeholder="Additional notes for return..."
            value={form.checklistReturn} 
            onChange={handleChange}
            rows="2"
          />
        </div>

        <div className={formGroup}>
          <label className={formLabel}>
            Signature – Driver <span className={requiredField}>*</span>
          </label>
          <input 
            name="signature" 
            type="text" 
            className={formInput} 
            value={form.signature} 
            onChange={handleChange} 
            required 
            placeholder="Full name of the driver"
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