# Domain Guard — WHOIS Domain Checker

> Domain Guard puts domain intelligence one click away — whether you're hunting phishing sites, auditing infrastructure, or just curious about who owns that URL.

A lightweight browser extension that delivers instant WHOIS lookup and domain intelligence right from your toolbar. No copy-pasting, no tab-switching. Just click and know.

---

## Features

- **Auto-detect domain** — Reads the current tab's domain the moment you open the popup, no typing needed.
- **WHOIS records** — Displays registrar, creation date, and expiry date pulled live from the WHOIS API.
- **IP address lookup** — Resolves the domain's IP in real time via Google's DNS-over-HTTPS API.
- **Manual lookup** — Enter any domain manually to check it on demand.
- **Light & dark mode** — Automatically matches your system theme with no configuration required.

---

## Screenshots

![WHOIS](https://github.com/user-attachments/assets/f720bc1f-38ee-4530-ab7f-d9e8252267ba)
![Preview](https://github.com/user-attachments/assets/acc6dcc9-be49-4ebc-80d3-00d578c21525)

---

## Who It's For

- **Security researchers** — quickly verify domain ownership, registration age, and hosting details without leaving your workflow.
- **Developers & sysadmins** — check DNS propagation and IP resolution for any domain on the fly.
- **Everyday users** — verify a suspicious website before entering credentials or making a purchase.

---

## Installation

### Chrome / Edge

1. Download or clone this repository.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** (top-right corner).
4. Click **Load unpacked** and select the project folder.
5. The extension will now be available in your browser toolbar.

### Firefox

1. Download or clone this repository.
2. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on**.
4. Select the `manifest.json` file from the project folder.
5. The extension will now be available in your browser toolbar.

---

## Usage

1. Click the **Domain Guard** icon in your browser toolbar.
2. The extension automatically fetches the domain from your active tab.
3. WHOIS information and the IP address are displayed instantly in the popup.
4. To check a different domain, type it into the input field and click **Check WHOIS**.

---

## Built With

| Technology | Purpose |
|---|---|
| HTML / CSS / JavaScript | User interface and extension logic |
| Chrome Extensions MV3 | Extension platform (Manifest V3) |
| [WHOIS XML API](https://www.whoisxmlapi.com/) | Domain registration data |
| [Google DNS-over-HTTPS](https://dns.google/) | IP address resolution |

---

## Project Structure

```
domain-guard/
├── manifest.json     # Extension manifest (MV3)
├── popup.html        # Extension popup UI
├── popup.js          # Lookup logic and tab detection
├── icon.png          # 48px toolbar icon
├── icon32.png        # 32px icon
└── icon16.png        # 16px icon
```

---

## License

This project is open source. Feel free to fork and build on it.
