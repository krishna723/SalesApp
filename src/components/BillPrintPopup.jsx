import { useEffect, useRef } from "react";

export default function BillPrintPopup({ order, onClose }) {
  const openedRef = useRef(false);

  useEffect(() => {
    if (!order) return;

    // ✅ stop double open in React 18 strict mode
    if (openedRef.current) return;
    openedRef.current = true;

    const printWindow = window.open("", "_blank", "width=900,height=1200");

    if (!printWindow) return;

    const balance =
      Number(order.amount || 0) - Number(order.advancePayment || 0);

    const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<title>Order Invoice</title>

<style>
@page{
  size:A4;
  margin:15mm;
}
*{box-sizing:border-box}
body{
  margin:0;
  font-family:Arial, Helvetica, sans-serif;
  color:#222;
  font-size:12px;
}
.page{
  width:210mm;
  min-height:297mm;
  margin:0 auto;
}
.header{
  display:flex;
  justify-content:space-between;
  border-bottom:2px solid #000;
  padding-bottom:10px;
  margin-bottom:15px;
}
.header h2{margin:0;font-size:18px}
.small{font-size:11px}
.box-row{display:flex;gap:12px;margin-bottom:14px}
.box{
  width:48%;
  border:1px solid #ccc;
  padding:8px;
}
.box h4{
  margin:0 0 6px 0;
  font-size:12px;
  border-bottom:1px solid #ccc;
  padding-bottom:4px;
}
table{
  width:100%;
  border-collapse:collapse;
  margin-top:8px;
}
th,td{
  border:1px solid #444;
  padding:6px;
  font-size:11px;
}
th{background:#f2f2f2}
.right{text-align:right}
.center{text-align:center}

.summary{
  display:flex;
  justify-content:space-between;
  margin-top:16px;
}
.words{
  width:60%;
  border:1px solid #ccc;
  padding:8px;
}
.totals{
  width:35%;
  border:1px solid #ccc;
  padding:8px;
}
.row{
  display:flex;
  justify-content:space-between;
  margin-bottom:4px;
}
.total{
  border-top:1px solid #444;
  margin-top:6px;
  padding-top:6px;
  font-weight:bold;
}
.sign{
  text-align:right;
  margin-top:40px;
}
.sign span{
  border-top:1px solid #444;
  display:inline-block;
  padding-top:5px;
  min-width:160px;
  text-align:center;
}
.footer{
  margin-top:30px;
  text-align:center;
  font-size:10px;
  color:#666;
}
</style>
</head>

<body>
<div class="page">

  <div class="header">
    <div>
      <h2>Order Invoice</h2>
      <div class="small">Generated on : ${new Date().toLocaleDateString()}</div>
    </div>
    <div class="small" style="text-align:right">
      <div><b>Order Date :</b> ${order.orderDate || ""}</div>
      <div><b>Delivery Date :</b> ${order.deliveryDate || ""}</div>
      <div><b>Status :</b> ${order.status || ""}</div>
    </div>
  </div>

  <div class="box-row">
    <div class="box">
      <h4>Customer Details</h4>
      <div><b>Name :</b> ${order.customer || ""}</div>
      <div><b>Contact :</b> ${order.contact || ""}</div>
      <div><b>Address :</b> ${order.address || ""}</div>
    </div>

    <div class="box">
      <h4>Order Information</h4>
      <div><b>Product :</b> ${order.product || ""}</div>
      <div><b>Size :</b> ${order.size || "-"}</div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width:5%">#</th>
        <th style="width:45%">Description</th>
        <th style="width:15%">Size</th>
        <th style="width:15%">Amount</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="center">1</td>
        <td>${order.product || ""}</td>
        <td class="center">${order.size || "-"}</td>
        <td class="right">₹ ${Number(order.amount || 0).toFixed(2)}</td>
      </tr>
    </tbody>
  </table>

  <div class="summary">
    <div class="words">
      <b>Payment Notes</b><br/>
      Thank you for your order.
    </div>

    <div class="totals">
      <div class="row">
        <span>Order Amount</span>
        <span>₹ ${Number(order.amount || 0).toFixed(2)}</span>
      </div>
      <div class="row">
        <span>Advance Paid</span>
        <span>₹ ${Number(order.advancePayment || 0).toFixed(2)}</span>
      </div>
      <div class="row total">
        <span>Remaining Balance</span>
        <span>₹ ${balance.toFixed(2)}</span>
      </div>
    </div>
  </div>

  <div class="sign">
    <span>Authorised Signature</span>
  </div>

  <div class="footer">
    This is a system generated order bill.
  </div>

</div>
</body>
</html>
`;

    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();

    // wait a moment so layout is ready
    const timer = setTimeout(() => {
      printWindow.focus();
      printWindow.print();
      printWindow.close();
      onClose?.();
    }, 400);

    return () => clearTimeout(timer);
  }, [order, onClose]);

  return null;
}