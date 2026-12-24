export function downloadTextFile(filename, content, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadInvestigationReport(inv) {
  const lines = [
    'BLOOMLIFE HOSPITAL — ORTHOPAEDICS & SURGERIES',
    'DIAGNOSTIC INVESTIGATION & IMAGING REPORT',
    '====================================================',
    `Patient Name   : ${inv.patientName} (${inv.age} Y / ${inv.gender})`,
    `UHID           : ${inv.uhid}`,
    `Modality       : ${inv.category} — ${inv.investigationType}`,
    `Affected Part  : ${inv.affectedBodyPart}`,
    `Requested Date : ${inv.requestedDate} at ${inv.requestedTime}`,
    `Status         : ${inv.status}`,
    `Reported By    : ${inv.radiologist}`,
    '----------------------------------------------------',
    'CLINICAL SUMMARY:',
    inv.reportSummary,
    '',
    'SERIES / SLIDE FINDINGS:',
    ...inv.slides.map((s, idx) => `${idx + 1}. ${s.label} (${s.viewType}) [${s.bodyPart}]:\n   ${s.findings}`),
    '====================================================',
    'Generated via BloomLife Orthopaedics & Surgeries System',
  ];
  downloadTextFile(`${inv.uhid}_${inv.category.replace(/\s+/g, '_')}_Report.txt`, lines.join('\n'));
}

export function downloadClinicalReport(report, format = 'txt') {
  if (format === 'csv') {
    const csvRows = [
      ['Report ID', 'Category', 'Title', 'Period', 'Generated Date', 'Record Count', 'Summary'],
      [
        report.id,
        report.category,
        report.title,
        report.period,
        report.generatedDate,
        String(report.recordCount),
        `"${report.summary.replace(/"/g, '""')}"`,
      ],
      [],
      ['Metric', 'Value'],
      ...report.highlights.map((h) => [h.label, h.value]),
    ];
    const csv = csvRows.map((r) => r.join(',')).join('\n');
    downloadTextFile(`${report.id}_${report.period}_Report.csv`, csv, 'text/csv;charset=utf-8');
    return;
  }

  const lines = [
    'BLOOMLIFE HOSPITAL — ORTHOPAEDICS & SURGERIES',
    `REPORT: ${report.title.toUpperCase()}`,
    '====================================================',
    `Category       : ${report.category}`,
    `Period Filter  : ${report.period}`,
    `Generated Date : ${report.generatedDate}`,
    `Total Records  : ${report.recordCount}`,
    '----------------------------------------------------',
    'EXECUTIVE SUMMARY:',
    report.summary,
    '',
    'KEY CLINICAL METRICS:',
    ...report.highlights.map((h) => `- ${h.label}: ${h.value}`),
    '====================================================',
  ];
  downloadTextFile(`${report.id}_${report.period}_Report.txt`, lines.join('\n'));
}
