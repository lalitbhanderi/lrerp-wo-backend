export const taxInvoiceTemplate = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Tax Invoice</title>
    <style>
      body,
      table,
      td,
      th {
        font-family: Arial, Helvetica, sans-serif;
        font-size: 13px;
        color: #000;
      }
      .invoice-box {
        max-width: 900px;
        margin: auto;
        background: #fff;
      }
      .bold {
        font-weight: bold;
      }
      .underline {
        text-decoration: underline;
      }
      .right {
        text-align: right;
      }
      .center {
        text-align: center;
      }
      .details-table,
      .goods-table,
      .summary-table,
      .bank-table {
        width: 100%;
        border-collapse: collapse;
      }
      .details-table td,
      .goods-table th,
      .goods-table td,
      .summary-table td,
      .bank-table td {
        border-top: 1px solid #000;
        border-left: 1px solid #000;
        border-right: 1px solid #000;
        padding: 3px 5px;
        vertical-align: top;
      }
      .goods-table th {
        background: #f2f2f2;
        font-weight: bold;
        font-size: 12px;
        text-align: center;
      }
      .goods-table td {
        font-size: 12px;
        text-align: center;
      }
      .summary-table td {
        font-size: 12px;
      }
      .footer-table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 20px;
        font-size: 13px;
      }
      .footer-table td {
        border: none;
        padding: 10px 0 0 0;
        vertical-align: bottom;
      }
      .sign-box {
        text-align: center;
        font-size: 13px;
      }
      .section-title {
        font-weight: bold;
        text-decoration: underline;
        margin-bottom: 2px;
      }
    </style>
  </head>
  <body>
    <div class="invoice-box">
      <table style="width: 100%">
        <tr>
          <td
            style="
              font-size: 22px;
              font-weight: bold;
              text-align: left;
              vertical-align: top;
            "
          >
            Tax Invoice
          </td>
          <td
            style="
              font-size: 12px;
              font-weight: bold;
              text-align: right;
              vertical-align: top;
            "
          >
            ORIGINAL FOR RECIPIENT
          </td>
        </tr>
      </table>
      <table class="details-table">
        <tr>
          <td colspan="2" style="width: 50%">
            <div style="font-size: 14px">
              <span class="bold" style="font-size: 16px"
                >{{company.name}}</span
              ><br />
              {{companyAddress}}<br />
              {{companyState}}<br />
              Contact No.: {{company.mobile}}<br />
              Email : {{company.email}}<br />
              <span class="bold"
                >GSTIN No.: {{company.gstin_no}} DT.: {{company_gst_date}}<br />
                PAN No.: {{company.pan}}<br />
                CLN No.: {{company.cin_no}}</span
              >
            </div>
          </td>
          <td colspan="2" style="width: 50%; border: none; padding: 0">
            <table
              style="width: 100%; border-collapse: collapse; font-size: 13px"
            >
              <tr>
                <td style="border-left: 0px solid #000">
                  Invoice No.<br /><span class="bold">{{bill_no}}</span>
                </td>
                <td style="border: 1px solid #000">
                  Dated<br /><span class="bold">{{bill_date}}</span>
                </td>
              </tr>
              <tr>
                <td style="border-left: 0px solid #000">
                  Challan No.<br /><span class="bold">{{challan_no}}</span>
                </td>
                <td style="border: 1px solid #000">
                  Payment Mode<br /><span class="bold">{{nature}}</span>
                </td>
              </tr>
              <tr>
                <td style="border-left: 0px solid #000">
                  Order Ref. No.<br /><span class="bold">{{order_ref_no}}</span>
                </td>
                <td style="border: 1px solid #000">
                  Payment Terms<br /><span class="bold">
                  {{terms_date}} ({{terms}}days)</span>
                </td>
              </tr>
              <tr>
                <td colspan="2" style="border-left: 0px solid #000">
                  Transporter Name<br /><span class="bold">{{transport_details.transport.name}}</span>
                </td>
              </tr>
              <tr>
                <td style="border-left: 0px; border-top: 1px solid #000">
                  LR No.<br /><span class="bold">LR45454</span>
                </td>
                <td style="border-bottom: 0px solid #000">
                  Cartoon<br /><span class="bold">500 Pcs</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <table style="width: 100%; border-collapse: collapse">
            <tr>
              <td
                colspan="2"
                style="
                  width: 50%;
                  border: 1px solid #000;
                  border-bottom: 0px solid #000;
                  padding: 3px 5px;
                "
              >
                <div style="font-size: 14px">
                  <span>Buyer's Details</span><br />
                  <span class="bold">{{buyer.name}}</span
                  ><br />
                  {{buyerAddress}}<br />
                  {{buyerState}}<br />
                  Contact No.: {{company.mobile}}<br />
                  <span class="bold"
                    >GSTIN No.: {{company.gstin_no}}<br />
                    PAN No.: {{company.pan}}</span
                  >
                </div>
              </td>
              <td
                colspan="2"
                style="
                  width: 50%;
                  border: 1px solid #000;
                  border-bottom: 0px solid #000;
                  padding: 3px 5px;
                  vertical-align: top;
                "
              >
                <div style="font-size: 14px">
                  <span>Consignee Details</span><br />
                  <span class="bold">PAN No. :</span>
                </div>
              </td>
            </tr>
          </table>
        </tr>
      </table>
      <table class="goods-table">
        <tr>
          <th>Sr.</th>
          <th>Description of Goods</th>
          <th>HSNCode</th>
          <th>Qty</th>
          <th>Unit</th>
          <th>Rate with Tax</th>
          <th>Basic Rate</th>
          <th>Disc%</th>
          <th>GST Rate</th>
          <th>Amount</th>
        </tr>
        {{#each salesItems}}
        <tr>
          <td style="text-align: right">{{this.sr}}</td>
          <td style="text-align: left">{{this.description}}</td>
          <td style="text-align: left">9988</td>
          <td style="text-align: right">{{this.qty}}</td>
          <td style="text-align: left">Pcs</td>
          <td style="text-align: right">{{this.gross_rate}}</td>
          <td style="text-align: right">{{this.basic_rate}}</td>
          <td style="text-align: right">{{this.disc1_percent}}</td>
          <td style="text-align: right">{{this.cgst_percent}}%</td>
          <td style="text-align: right">{{this.amount}}</td>
        </tr>
        {{/each}}
         <tr>
          <td style="text-align: right">2</td>
          <td style="text-align: left">M.S. COATING</td>
          <td style="text-align: left">9988</td>
          <td style="text-align: right">1</td>
          <td style="text-align: left">Pcs</td>
          <td style="text-align: right">750.00</td>
          <td style="text-align: right">750.00</td>
          <td style="text-align: right"></td>
          <td style="text-align: right">12.00%</td>
          <td style="text-align: right">840.00</td>
        </tr>
        <tr>
          <td colspan="3"></td>
          <td style="text-align: center; font-weight: bold">{{sub_total_qty}}</td>
          <td colspan="5" style="text-align: right; font-weight: bold">
            Sub Total
          </td>
          <td style="text-align: right; font-weight: bold">{{sub_total_amount}}</td>
        </tr>
      </table>

      <table style="width: 100%; border-collapse: collapse; margin-top: 0">
        <tr>
          <td style="width: 60%; vertical-align: top; border: none; padding: 0">
            <table
              style="width: 100%; border-collapse: collapse; font-size: 13px"
            >
              <tr>
                <td
                  rowspan="2"
                  style="
                    border: 1px solid #000;
                    background: #f2f2f2;
                    text-align: center;
                    font-weight: bold;
                  "
                >
                  Taxable Amount
                </td>
                <td
                  colspan="2"
                  style="
                    border: 1px solid #000;
                    background: #f2f2f2;
                    text-align: center;
                    font-weight: bold;
                  "
                >
                  CGST
                </td>
                <td
                  colspan="2"
                  style="
                    border: 1px solid #000;
                    background: #f2f2f2;
                    text-align: center;
                    font-weight: bold;
                  "
                >
                  SGST
                </td>
                <td
                  colspan="2"
                  style="
                    border: 1px solid #000;
                    background: #f2f2f2;
                    text-align: center;
                    font-weight: bold;
                  "
                >
                  IGST
                </td>
              </tr>
              <tr>
                <td
                  style="
                    border: 1px solid #000;
                    background: #f2f2f2;
                    text-align: center;
                    font-weight: bold;
                  "
                >
                  Rate
                </td>
                <td
                  style="
                    border: 1px solid #000;
                    background: #f2f2f2;
                    text-align: center;
                    font-weight: bold;
                  "
                >
                  Amount
                </td>
                <td
                  style="
                    border: 1px solid #000;
                    background: #f2f2f2;
                    text-align: center;
                    font-weight: bold;
                  "
                >
                  Rate
                </td>
                <td
                  style="
                    border: 1px solid #000;
                    background: #f2f2f2;
                    text-align: center;
                    font-weight: bold;
                  "
                >
                  Amount
                </td>
                <td
                  style="
                    border: 1px solid #000;
                    background: #f2f2f2;
                    text-align: center;
                    font-weight: bold;
                  "
                >
                  Rate
                </td>
                <td
                  style="
                    border: 1px solid #000;
                    background: #f2f2f2;
                    text-align: center;
                    font-weight: bold;
                  "
                >
                  Amount
                </td>
              </tr>
              <tr>
                <td style="border-left: 1px solid #000; text-align: center">
                  750.00
                </td>
                <td style="text-align: center">6%</td>
                <td style="text-align: center">45.00</td>
                <td style="text-align: center">6%</td>
                <td style="text-align: center">45.00</td>
                <td style="text-align: center">12%</td>
                <td style="border-right: 1px solid #000; text-align: center">
                  0.00
                </td>
              </tr>
              <tr>
                <td
                  colspan="7"
                  style="
                    border-left: 1px solid #000;
                    border-right: 1px solid #000;
                    height: 68px;
                  "
                ></td>
              </tr>

              <tr>
                <td
                  style="
                    font-weight: bold;
                    border: 1px solid #000;
                    text-align: right;
                  "
                >
                  750.00
                </td>
                <td
                  colspan="2"
                  style="
                    font-weight: bold;
                    border: 1px solid #000;
                    text-align: right;
                  "
                >
                  45.00
                </td>
                <td
                  colspan="2"
                  style="
                    font-weight: bold;
                    border: 1px solid #000;
                    text-align: right;
                  "
                >
                  45.00
                </td>
                <td
                  colspan="2"
                  style="
                    font-weight: bold;
                    border: 1px solid #000;
                    text-align: right;
                  "
                >
                  45.00
                </td>
              </tr>
            </table>
          </td>

          <td style="width: 40%; vertical-align: top; border: none; padding: 0">
            <table
              style="width: 100%; border-collapse: collapse; font-size: 13px"
            >
              <tr>
                <td
                  style="border-top: 1px solid #000; text-align: right"
                  colspan="3"
                >
                  Basic Amount
                </td>
                <td
                  style="
                    border-top: 1px solid #000;
                    border-right: 1px solid #000;
                    text-align: right;
                  "
                >
                  {{sub_total_amount}}
                </td>
              </tr>
              <tr>
                <td style="text-align: right" colspan="3">Discount</td>
                <td style="border-right: 1px solid #000; text-align: right">
                 {{discount_amount}}
                </td>
              </tr>
              <tr>
                <td style="text-align: right" colspan="3">Taxable Amount</td>
                <td style="border-right: 1px solid #000; text-align: right">
                 {{taxable_amount}}
                </td>
              </tr>
              <tr>
                <td style="text-align: right" colspan="3">CGST</td>
                <td style="border-right: 1px solid #000; text-align: right">
                  {{cgst_amount}}
                </td>
              </tr>
              <tr>
                <td style="text-align: right" colspan="3">SGST</td>
                <td style="border-right: 1px solid #000; text-align: right">
                  {{sgst_amount}}
                </td>
              </tr>
              <tr>
                <td style="text-align: right" colspan="3">IGST</td>
                <td style="border-right: 1px solid #000; text-align: right">
                 {{igst_amount}}
                </td>
              </tr>
              <tr>
                <td style="text-align: right" colspan="3">Round Off</td>
                <td style="border-right: 1px solid #000; text-align: right">
                {{round_off}}
                </td>
              </tr>
              <tr>
                <td
                  style="
                    border-top: 1px solid #000;
                    border-bottom: 1px solid #000;
                    background: #f2f2f2;
                    text-align: right;
                    font-weight: bold;
                  "
                  colspan="3"
                >
                  Net Amount
                </td>
                <td
                  style="
                    border: 1px solid #000;
                    background: #f2f2f2;
                    text-align: right;
                    font-weight: bold;
                  "
                >
                {{net_amount}}
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>

      <table style="width: 100%; border-collapse: collapse; font-size: 13px">
        <tr>
          <td
            style="border-left: 1px solid #000; font-weight: bold; width: 22%"
          >
            Net Amount (In words):
          </td>
          <td style="border-right: 1px solid #000; font-weight: bold">
            {{net_amount_in_words}}.
          </td>
        </tr>
        <tr>
          <td style="border-left: 1px solid #000; font-weight: bold">
            Tax Amount (In words):
          </td>
          <td style="border-right: 1px solid #000">Ninety Only.</td>
        </tr>
        <tr>
          <td
            style="
              border-left: 1px solid #000;
              font-weight: bold;
              font-size: 14px;
            "
          >
            Note:
          </td>
          <td style="border-right: 1px solid #000"></td>
        </tr>
      </table>

      <table style="width: 100%; border: 1px solid #000">
        <tr>
          <td style="width: 60%; vertical-align: top">
            <span class="bold">Terms of Sale</span>
            <ol style="font-size: 10px; margin: 0; padding-left: 18px">
              <li>
                Our risks and responsibilities ceases once the goods have left
                our premises. Any claim with transporter / carrier is to be
                taken up with them directly.
              </li>
              <li>
                Interest @ the rate of 18% p.a. will be charged on bills not
                paid as per the terms.
              </li>
              <li>Cheque return charges Rs. 500</li>
              <li>O E & O E</li>
              <li>This is Computer Generated Invoice.</li>
              <li>Subject to SURAT Jurisdiction.</li>
            </ol>
          </td>
          <td
            style="width: 40%; vertical-align: top; border-left: 1px solid #000"
          >
            <span class="bold">Our Bank Details</span><br />
            Bank Name : ICICI BANK<br />
            Branch : SARATHANA JAKAT NAKA<br />
            A/c No. : 348005001413<br />
            IFS code : ICIC0003480<br />
            <span class="bold"
              >Cheque in name of "KHODIYAR COLOUR ANODISE"</span
            >
          </td>
        </tr>
      </table>

      <table style="width: 100%; border-collapse: collapse">
        <tr>
          <td
            style="
              border-left: 1px solid #000;
              border-bottom: 1px solid #000;
              vertical-align: top;
              width: 50%;
              text-align: left;
            "
          >
            <span class="bold">Declaration</span><br />
            We declare that this invoice shows the actual price of the goods
            described and that all particulars are true and correct.
          </td>
          <td
            style="
              border-left: 1px solid #000;
              border-bottom: 0px solid #000;
              border-right: 1px solid #000;
              width: 50%;
              vertical-align: top;
              text-align: right;
              position: relative;
            "
          >
            <div style="text-align: right">
              <span class="bold">for KHODIYAR COLOUR ANODISE</span>
            </div>
          </td>
        </tr>
        <tr>
          <td
            style="
              border-left: 1px solid #000;
              border-right: 1px solid #000;
              border-bottom: 1px solid #000;
              text-align: left;
              vertical-align: bottom;
            "
          >
            <br />
            Receiver Sign
          </td>

          <td
            style="
              border-right: 1px solid #000;
              border-bottom: 1px solid #000;
              text-align: right;
              vertical-align: bottom;
            "
          >
            Authorised Signatory
          </td>
        </tr>
      </table>
    </div>
  </body>
</html>
`;
