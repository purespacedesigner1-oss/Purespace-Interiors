# Google Sheets Setup for the Consultation Form

Follow these steps once to connect the consultation form to your Google Sheet:

1. **Create a Google Sheet**
   - Go to [Google Sheets](https://sheets.google.com) and create a new spreadsheet (e.g. `PureSpace Consultations`).

2. **Add the Apps Script**
   - In the spreadsheet menu, open **Extensions → Apps Script**.
   - Delete any existing code in `Code.gs` and paste the contents of `google-apps-script/Code.gs`.
   - Click **Save** (Ctrl+S).

3. **Deploy as a Web App**
   - Click **Deploy → New deployment**.
   - Click the gear icon next to **Select type** and choose **Web app**.
   - Set **Execute as** to **Me**.
   - Set **Who has access** to **Anyone**.
   - Click **Deploy**, authorize permissions if prompted, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

4. **Connect the Website**
   - Open `src/template.html` and replace `'[YOUR_GOOGLE_SHEETS_WEB_APP_URL]'` with your copied Web app URL.
   - Rebuild `index.html`:
     ```bash
     python src/build.py
     ```

5. **Sheet Columns**
   Submissions are appended to a tab named `Consultations` with these columns:
   - `Timestamp`
   - `Full Name`
   - `Phone`
   - `Email`
   - `Space Type`
   - `Project Details`
