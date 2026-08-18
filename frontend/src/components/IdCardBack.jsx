import { forwardRef } from 'react';

const IdCardBack = forwardRef(function IdCardBack({ data }, ref) {
  return (
    <div className="id-card back" ref={ref}>
      <div className="back-top-text">
        <p>Date of issue: {data.dateOfIssue}</p>
        <p>Valid Upto: {data.validUpto}</p>
        <p>This card is not transferable & must be return to office when admission cancel or transfer any where.</p>
      </div>

      <div className="banner-placeholder">
        <p>UGC & Govt. Approved</p>
        <h3>UNIVERSITY OF GLOBAL VILLAGE (UGV)</h3>
        <span>THE FIRST SKILL BASED HI-TECH UNIVERSITY IN BANGLADESH.</span>
      </div>

      <p className="return-note">Please send back the card to the address given below if otherwise found.</p>

      <div className="contact-list">
        <p>📍 874/322, C&B Road, Barisal</p>
        <p>☎ Tel: 0431-61521, 62715, 62765</p>
        <p>📱 01755525669, 01711907296, 01711575226, 01711945940</p>
        <p>✉ E-mail: info@ugv.edu.bd, ugvbarisal@gmail.com</p>
        <p>🌐 www.ugv.edu.bd</p>
        <p>ⓕ facebook.com/ugvbarisal</p>
      </div>
    </div>
  );
});

export default IdCardBack;
