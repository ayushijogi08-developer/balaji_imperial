# Google Sheets Webhook Integration Guide for Balaji Imperial

Connect your website's enquiry flow directly to a live Google Sheet in under 2 minutes. Every site visit, brochure download, and callback request will automatically appear as a new row in your spreadsheet.

---

## 1. Create Your Google Sheet

1. Open [Google Sheets](https://sheets.new) and create a new spreadsheet.
2. Name it: **"Balaji Imperial - Website Leads & Enquiries"**.
3. In Row 1, add these exact column headers:
   - **Column A**: Timestamp
   - **Column B**: Lead ID
   - **Column C**: Full Name
   - **Column D**: Mobile Number
   - **Column E**: Project of Interest
   - **Column F**: Preferred Visit Time
   - **Column G**: Configuration
   - **Column H**: Email
   - **Column I**: Inquiries / Notes
   - **Column J**: Source

---

## 2. Add the Google Apps Script Webhook

1. In your Google Sheet, click **Extensions > Apps Script**.
2. Replace whatever is inside `Code.gs` with this exact code:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    var timestamp = data.timestamp || new Date().toISOString();
    var leadId = data.leadId || ("LEAD-" + Utilities.getUuid().substring(0, 6));
    var name = data.name || "";
    var phone = data.phone || "";
    var project = data.project || "";
    var preferredVisitTime = data.preferredVisitTime || "";
    var config = data.config || "";
    var email = data.email || "";
    var notes = data.notes || "";
    var source = data.source || "Website Enquiry Form";

    sheet.appendRow([
      timestamp,
      leadId,
      name,
      phone,
      project,
      preferredVisitTime,
      config,
      email,
      notes,
      source
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: "success", leadId: leadId })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Click **Save** (disk icon).

---

## 3. Deploy as a Web App

1. In Apps Script, click the blue **Deploy** button (top right) > **New deployment**.
2. Click the gear icon next to "Select type" and select **Web app**.
3. Set the fields:
   - **Description**: Balaji Imperial Lead Webhook
   - **Execute as**: **Me** (`your-email@gmail.com`)
   - **Who has access**: **Anyone** (crucial so your Next.js server can POST without OAuth prompts)
4. Click **Deploy**.
5. Copy the **Web App URL** (it looks like `https://script.google.com/macros/s/AKfycbx.../exec`).

---

## 4. Add the URL to Your `.env.local`

Create or edit `.env.local` in the root of your project:

```env
GOOGLE_SHEET_WEBHOOK_URL="https://script.google.com/macros/s/YOUR_APPS_SCRIPT_ID/exec"
```

Whenever anyone submits an inquiry or downloads a brochure, your server immediately forwards the lead to this Google Sheet!

> [!NOTE]
> Even if `GOOGLE_SHEET_WEBHOOK_URL` is not yet configured, the system permanently logs all leads to `data/enquiries.json` on the server so **no lead is ever lost**.
