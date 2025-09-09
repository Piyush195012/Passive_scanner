# VAPT Report Generator Implementation

## Overview

This document describes the implementation of a professional VAPT-style report generator for the TraceDrill website. The system generates comprehensive security assessment reports in both HTML and PDF formats, following industry-standard VAPT report structures.

## Features

### Report Structure (Sections A-P)

1. **Cover Page** - Professional title page with confidential badge
2. **Document Control** - Version tracking and approval workflow
3. **Notice of Confidentiality** - Legal disclaimers and usage terms
4. **Table of Contents** - Auto-generated navigation with anchor links
5. **Introduction** - Assessment overview and objectives
6. **Methodology & Approach** - Assessment phases and tools used
7. **Assessment Scope** - Target assets and components
8. **Risk Levels & Definitions** - CVSS-style severity classifications
9. **Tools Used** - Generic tool categories (no vendor names)
10. **Executive Summary** - At-a-glance vulnerability counts and business risks
11. **Detailed Report** - Per-asset vulnerability analysis with evidence
12. **Risk Assessment** - 5x5 likelihood vs impact matrix
13. **Remediation Roadmap** - Actionable tasks with SLAs
14. **Compliance Mapping** - OWASP Top 10 and CWE mappings
15. **Disclaimer & Assumptions** - Legal and technical caveats
16. **Conclusion & Contact** - Summary and contact information

### Key Features

- **Dynamic Content**: Reports automatically adapt based on scan results
- **Professional Styling**: Clean, print-friendly design with severity color coding
- **Dual Export**: HTML and PDF formats from the same source
- **No Branding**: Neutral, generic language suitable for any organization
- **Print Optimization**: CSS media queries for professional printing
- **Responsive Design**: Works on various screen sizes and devices

## Implementation Details

### Files Modified

1. **`src/app/utils/vaptReportGenerator.js`** - Core report generation function
2. **`src/app/tools/passive-scan/page.jsx`** - Updated download functions

### Core Function

```javascript
buildVaptHtmlReport(data) -> string
```

**Parameters:**
- `data`: Object containing scan results with the following structure:
  ```javascript
  {
    target: 'domain.com',
    protocol: 'https',
    timestamp: 1234567890,
    securityHeaders: [
      { header: 'X-Frame-Options', present: false, value: null },
      { header: 'X-Content-Type-Options', present: true, value: 'nosniff' }
    ],
    robots: { content: '...', status: 'found' },
    sitemap: { urls: [...], status: 'found' },
    dns: { A: [...], MX: [...], NS: [...] },
    wayback: { snapshots: 150, first: '...', last: '...' },
    certificateTransparency: { certificates: 5, domains: [...] }
  }
  ```

**Returns:**
- Complete HTML string with embedded CSS and all report sections

### Download Functions

#### HTML Report
```javascript
function downloadReport() {
  if (!result) return;
  
  // Generate VAPT HTML report using the new generator
  const html = buildVaptHtmlReport(result);
  
  const currentDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: '2-digit' 
  });
  
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `VAPT_Report_${result.target}_${currentDate.replace(/\s+/g, '_')}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
```

#### PDF Report
```javascript
async function downloadReportPDF() {
  if (!result) return;
  
  try {
    // Generate VAPT HTML report and convert to PDF
    const html = buildVaptHtmlReport(result);
    await generatePDFFromHTML(html);
  } catch (error) {
    console.error('PDF generation failed:', error);
    alert('PDF generation failed. Please try again or use the HTML report instead.');
  }
}
```

## Usage

### 1. Generate HTML Report

```javascript
import { buildVaptHtmlReport } from './utils/vaptReportGenerator';

const scanData = {
  target: 'example.com',
  protocol: 'https',
  // ... other scan data
};

const reportHtml = buildVaptHtmlReport(scanData);
```

### 2. Download as HTML File

```javascript
const blob = new Blob([reportHtml], { type: 'text/html' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = 'VAPT_Report_example.com.html';
a.click();
URL.revokeObjectURL(url);
```

### 3. Convert to PDF

The system uses `html2canvas` and `jsPDF` to convert the HTML report to PDF:

```javascript
async function generatePDFFromHTML(html) {
  const { jsPDF } = await import('jspdf');
  const html2canvas = await import('html2canvas');
  
  // Create temporary container
  const tempContainer = document.createElement('div');
  tempContainer.innerHTML = html;
  
  // Convert each page to canvas and add to PDF
  const pages = tempContainer.querySelectorAll('.page');
  const pdf = new jsPDF('p', 'mm', 'a4');
  
  for (const page of pages) {
    const canvas = await html2canvas.default(page, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff'
    });
    
    const imgData = canvas.toDataURL('image/png');
    pdf.addImage(imgData, 'PNG', margin, margin, imgWidth, imgHeight);
    
    if (pages.indexOf(page) < pages.length - 1) {
      pdf.addPage();
    }
  }
  
  pdf.save('VAPT_Report.pdf');
}
```

## Customization

### Styling

The report uses inline CSS for portability. Key styling classes:

- `.severity-card` - Vulnerability count tiles
- `.finding-card` - Individual vulnerability details
- `.risk-matrix` - 5x5 risk assessment grid
- `.page` - Individual report pages
- `.cover-page` - Special styling for cover page

### Severity Colors

```css
.severity-card.critical { background: #d32f2f; }
.severity-card.high { background: #e53935; }
.severity-card.medium { background: #fbc02d; color: #333; }
.severity-card.low { background: #43a047; }
.severity-card.info { background: #2196f3; }
```

### Print Styles

```css
@media print {
  body { margin: 0; }
  .page-break { page-break-before: always; }
  .no-break { page-break-inside: avoid; }
  .header { position: running(header); }
  .footer { position: running(footer); }
}
```

## Dependencies

The system requires the following packages (already installed):

- `jspdf` - PDF generation
- `html2canvas` - HTML to canvas conversion

## Testing

A test file `test-vapt-report.html` is provided to verify the report generator works correctly. Open this file in a browser to test the functionality.

## Security Considerations

- **No External Dependencies**: All CSS and JavaScript is inline for portability
- **Data Sanitization**: HTML output is properly escaped to prevent XSS
- **Generic Language**: No company-specific branding or certifications
- **Legal Disclaimers**: Appropriate disclaimers and usage terms included

## Future Enhancements

Potential improvements for future versions:

1. **Template System**: Allow customization of report sections
2. **Multiple Formats**: Support for Word, Excel, or other formats
3. **Interactive Elements**: Clickable risk matrix and navigation
4. **Custom Branding**: Optional company logo and styling
5. **Multi-language Support**: Internationalization for different regions
6. **Report Comparison**: Side-by-side comparison of multiple assessments

## Troubleshooting

### Common Issues

1. **PDF Generation Fails**
   - Ensure `jspdf` and `html2canvas` are properly installed
   - Check browser console for error messages
   - Try HTML export as fallback

2. **Styling Issues**
   - Verify CSS is properly embedded in HTML
   - Check for CSS conflicts with existing styles
   - Test in different browsers

3. **Large Reports**
   - Consider pagination for very long reports
   - Optimize images and content for PDF conversion
   - Monitor memory usage during PDF generation

### Debug Mode

Enable console logging for troubleshooting:

```javascript
console.log('Scan data:', data);
console.log('Generated HTML length:', reportHtml.length);
console.log('Vulnerability counts:', getRiskCounts());
```

## Support

For technical support or questions about the VAPT report generator:

1. Check the browser console for error messages
2. Verify all dependencies are properly installed
3. Test with the provided sample data
4. Review the implementation for any syntax errors

## License

This implementation is part of the TraceDrill website project. Please refer to the project's main license for usage terms.
