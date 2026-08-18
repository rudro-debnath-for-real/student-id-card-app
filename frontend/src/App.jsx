import { useMemo, useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import IdCardFront from './components/IdCardFront';
import IdCardBack from './components/IdCardBack';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

const defaultData = {
  fullName: 'Rudro Debnath',
  program: 'B.Sc. in Computer Science & Engineering (CSE)',
  session: 'Summer-2025',
  idNo: '12521049',
  dob: '15/04/2004',
  bloodGroup: 'A+',
  dateOfIssue: 'July-2025',
  validUpto: 'June-2029',
  photoUrl: '',
};

export default function App() {
  const [form, setForm] = useState(defaultData);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const frontRef = useRef(null);
  const backRef = useRef(null);

  const fullPhotoUrl = useMemo(() => {
    if (!form.photoUrl) return '';
    if (form.photoUrl.startsWith('http')) return form.photoUrl;
    return `${API_BASE}${form.photoUrl}`;
  }, [form.photoUrl]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const uploadPhoto = async (file) => {
    if (!file) return;
    setUploading(true);
    try {
      const body = new FormData();
      body.append('photo', file);
      const res = await fetch(`${API_BASE}/api/upload`, { method: 'POST', body });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || 'Upload failed');
      updateField('photoUrl', json.imageUrl);
    } catch (error) {
      alert(error.message);
    } finally {
      setUploading(false);
    }
  };

  const saveCardData = async () => {
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/api/cards`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || 'Save failed');
      alert('Card data saved successfully');
    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  };

  const printElement = (element) => {
    if (!element) return;
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Print ID Card</title>
          <style>
            body { margin: 0; padding: 20px; display: flex; justify-content: center; }
          </style>
        </head>
        <body>${element.outerHTML}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => printWindow.print(), 200);
  };

  const printFront = () => printElement(frontRef.current);
  const printBack = () => printElement(backRef.current);

  const printBoth = () => {
    const fw = frontRef.current;
    const bw = backRef.current;
    if (!fw || !bw) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Print Front & Back</title>
          <style>
            body { margin: 0; padding: 20px; display: grid; gap: 24px; justify-content: center; }
          </style>
        </head>
        <body>
          ${fw.outerHTML}
          ${bw.outerHTML}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => printWindow.print(), 200);
  };

  const downloadPdf = async () => {
    const fw = frontRef.current;
    const bw = backRef.current;
    if (!fw || !bw) return;

    const frontCanvas = await html2canvas(fw, { scale: 2, useCORS: true });
    const backCanvas = await html2canvas(bw, { scale: 2, useCORS: true });

    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = 210;

    const addImageCentered = (canvas, y) => {
      const img = canvas.toDataURL('image/png');
      const imgWidth = 85;
      const imgHeight = (canvas.height / canvas.width) * imgWidth;
      const x = (pageWidth - imgWidth) / 2;
      pdf.addImage(img, 'PNG', x, y, imgWidth, imgHeight);
      return y + imgHeight + 10;
    };

    let y = 12;
    y = addImageCentered(frontCanvas, y);

    if (y > 250) {
      pdf.addPage();
      y = 12;
    }

    addImageCentered(backCanvas, y);

    pdf.save(`${form.idNo || 'student-id-card'}.pdf`);
  };

  return (
    <div className="app-shell">
      <h1>UGV Student ID Card Generator</h1>

      <div className="layout">
        <section className="panel form-panel">
          <h2>Student Information</h2>

          <label>
            Full Name
            <input value={form.fullName} onChange={(e) => updateField('fullName', e.target.value)} />
          </label>

          <label>
            Program / Department
            <input value={form.program} onChange={(e) => updateField('program', e.target.value)} />
          </label>

          <label>
            Session
            <input value={form.session} onChange={(e) => updateField('session', e.target.value)} />
          </label>

          <label>
            ID No
            <input value={form.idNo} onChange={(e) => updateField('idNo', e.target.value)} />
          </label>

          <label>
            Date of Birth
            <input value={form.dob} onChange={(e) => updateField('dob', e.target.value)} />
          </label>

          <label>
            Blood Group
            <input value={form.bloodGroup} onChange={(e) => updateField('bloodGroup', e.target.value)} />
          </label>

          <label>
            Date of Issue
            <input value={form.dateOfIssue} onChange={(e) => updateField('dateOfIssue', e.target.value)} />
          </label>

          <label>
            Valid Upto
            <input value={form.validUpto} onChange={(e) => updateField('validUpto', e.target.value)} />
          </label>

          <label>
            Upload Photo
            <input
              type="file"
              accept="image/*"
              onChange={(e) => uploadPhoto(e.target.files?.[0])}
            />
          </label>

          <div className="btn-row">
            <button onClick={saveCardData} disabled={saving}>
              {saving ? 'Saving...' : 'Save Card Data'}
            </button>
            <button onClick={printFront}>Print Front</button>
            <button onClick={printBack}>Print Back</button>
            <button onClick={printBoth}>Print Both</button>
            <button onClick={downloadPdf}>Download PDF</button>
          </div>

          {uploading && <p className="muted">Uploading photo...</p>}
        </section>

        <section className="panel preview-panel">
          <h2>Preview</h2>
          <div className="cards-stack">
            <IdCardFront ref={frontRef} data={form} photoUrl={fullPhotoUrl} />
            <IdCardBack ref={backRef} data={form} />
          </div>
        </section>
      </div>
    </div>
  );
}
