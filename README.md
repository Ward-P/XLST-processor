# XSLT Workbench

A modern, browser-based XSLT transformation tool with SAP UI5-inspired light theme, drag-and-drop support, ZIP batch processing, and multi-step transformation pipelines.

![XSLT Workbench](https://img.shields.io/badge/XSLT-1.0-blue) ![Browser](https://img.shields.io/badge/Browser-Based-green) ![No Install](https://img.shields.io/badge/No-Install-orange)

## Features

- **Dark/Light Mode Toggle** - Switch between themes with the toggle button (persisted in localStorage)
- **SAP UI5-Inspired Themes** - Clean, professional interface with SAP-style syntax highlighting
- **XML Syntax Highlighting** - Theme-aware colors (SAP style in light, VS Code style in dark)
- **Drag & Drop** - Simply drag XML/XSLT files onto the editor panels (with mutex lock to prevent double-paste)
- **Clear Buttons** - Each panel has a clear button to remove content
- **Multi-Step Pipelines** - Chain up to 5 XSLT transformations in sequence
- **ZIP Batch Processing** - Upload a ZIP with multiple XML files, process all at once
- **Batch Navigation** - Browse through results with left/right arrow buttons
- **ZIP Download** - Download all batch results as a ZIP file
- **Live Editing** - Edit XML and XSLT code directly in the browser
- **HTML Preview** - Render HTML output directly in the browser
- **Intermediate Results** - View output from each transformation step
- **Code Formatting** - Formatted XML view for better readability
- **Keyboard Shortcuts** - Ctrl+Enter to run transformations

## Quick Start

### Option 1: Open Directly
Just double-click `index.html` to open in your default browser.

### Option 2: Node.js Server (recommended)
```bash
# Light mode (default)
node serve.js

# Dark mode
node serve.js --dark

# Custom port with dark mode
node serve.js 3000 --dark

# Or using npm scripts:
npm start        # Light mode on port 8000
npm run dark     # Dark mode on port 8000
```

### Option 3: Python Server
```bash
# Simple Python server (if Node.js not available)
python -m http.server 8000
# Then open: http://localhost:8000
```

### Option 4: VS Code Live Server
If you use VS Code, install the "Live Server" extension and click "Go Live".

## Usage

### Theme Toggle
- Click the **Dark/Light** button in the header to switch themes
- Theme preference is saved in localStorage
- Server can set initial theme via `--dark` flag or `?theme=dark` URL parameter

### 1. Load XML Input
- **Drag & drop** an XML file onto the XML Input panel
- **Click "Upload"** to browse for a file
- **Click "Sample"** to load example data
- **Type directly** in the editor

### 2. Add XSLT Scripts
- Select the number of XSLT steps (1-5) from the dropdown
- Load XSLT files via drag & drop, upload, or sample buttons
- Edit the XSLT code directly in the editors

### 3. Run Transformation
- Click **"Run Transform"** or press **Ctrl+Enter**
- View results in Code View, HTML Preview, or Formatted XML tabs
- Use step buttons to see intermediate results

### 4. Export Results
- Click **"Download"** to save the output
- Automatically detects HTML vs XML output

### 5. Batch Processing (ZIP)
- Click **"Upload ZIP"** in the header
- Select a ZIP file containing multiple XML files
- Click **"Run Transform"** to process all files
- Navigate through results using **◀ ▶** buttons
- Click **"Download ZIP"** to export all results

## Output Views

| View | Description |
|------|-------------|
| **Code View** | Raw output with syntax highlighting |
| **HTML Preview** | Rendered HTML (great for HTML output) |
| **Formatted XML** | Pretty-printed XML structure |

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+Enter` | Run transformation |
| `Ctrl+S` | (In editor) Prevents browser save dialog |

## Sample Transformations

The tool includes 5 sample XSLT scripts:

1. **HTML Table** - Transforms XML to a styled HTML table
2. **Filter** - Filters books by genre (Fantasy only)
3. **Calculate** - Adds discounted price field
4. **Sort** - Sorts books by price
5. **Summary** - Generates statistics summary

## Technical Details

- **XSLT Version**: 1.0 (browser native `XSLTProcessor`)
- **Editor**: CodeMirror 5 with custom SAP-style syntax theme
- **ZIP Processing**: JSZip library for client-side ZIP handling
- **No Backend Required**: 100% client-side JavaScript
- **Browser Support**: Chrome, Firefox, Safari, Edge

## Limitations

- XSLT 1.0 only (browser limitation)
- For XSLT 2.0/3.0, consider [Saxon-JS](https://www.saxonica.com/saxon-js/index.xml)
- Large files may be slow (browser memory constraints)

## Comparison with xslt3fiddle

| Feature | XSLT Workbench | xslt3fiddle |
|---------|---------------|-------------|
| UI Theme | SAP UI5-style light | Classic light |
| XSLT Version | 1.0 | 3.0 (Saxon-JS) |
| Multi-step | ✅ Up to 5 | ❌ Single |
| Drag & Drop | ✅ Full support | Limited |
| Clear Buttons | ✅ Per panel | ❌ |
| Batch ZIP Processing | ✅ | ❌ |
| HTML Preview | ✅ | ✅ |
| Dependencies | JSZip only | Saxon-JS |

## License

MIT License - Free to use, modify, and distribute.
