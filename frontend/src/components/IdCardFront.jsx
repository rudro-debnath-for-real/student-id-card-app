import { forwardRef, useEffect, useRef } from 'react';
import JsBarcode from 'jsbarcode';

const IdCardFront = forwardRef(function IdCardFront({ data, photoUrl }, ref) {
  const barcodeRef = useRef(null);

  useEffect(() => {
    if (!barcodeRef.current) return;

    JsBarcode(barcodeRef.current, data.idNo || '00000000', {
      format: 'CODE128',
      displayValue: false,
      height: 60,
      margin: 0,
      width: 1.7,
    });
  }, [data.idNo]);

  return (
    <div className="id-card front" ref={ref}>
      <header className="front-header">
        <div className="logo-placeholder">UGV Logo</div>
        <div className="title-wrap">
          <h3>University of Global Village (UGV)</h3>
          <div className="pill">Student Identity Card</div>
        </div>
      </header>

      <h2 className="student-name">{data.fullName || 'Student Name'}</h2>
      <p className="program-text">{data.program || 'Program'}</p>

      <div className="main-row">
        <div className="photo-box">
          {photoUrl ? <img src={photoUrl} alt="Student" /> : <div className="photo-placeholder">Photo</div>}
        </div>

        <div className="meta">
          <p>
            <strong>Session:</strong> {data.session}
          </p>
          <p>
            <strong>ID No.:</strong> {data.idNo}
          </p>
          <p>
            <strong>Date of Birth:</strong> {data.dob}
          </p>
          <p className="blood">
            <strong>Blood Group :</strong> {data.bloodGroup}
          </p>
        </div>
      </div>

      <div className="barcode-area">
        <svg ref={barcodeRef} />
        <p className="barcode-id">* {data.idNo || '00000000'} *</p>
      </div>

      <div className="signature-block">
        <div className="signature-placeholder">Signature</div>
        <div className="line" />
        <p>Chairman</p>
        <p>Department of Computer Science & Engineering</p>
      </div>
    </div>
  );
});

export default IdCardFront;
