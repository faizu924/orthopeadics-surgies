import { useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Download,
  Eye,
  FileSpreadsheet,
  HeartPulse,
  Hospital,
  Scissors,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Modal } from '../components/Modal';
import { downloadTextFile } from '../utils/downloadReport';
import './ReportsPage.css';

const MONTHS = [
  { month: 'July', date: '2026-07', visits: 640 },
  { month: 'August', date: '2026-08', visits: 720 },
  { month: 'September', date: '2026-09', visits: 810 },
  { month: 'October', date: '2026-10', visits: 940 },
  { month: 'November', date: '2026-11', visits: 1120 },
  { month: 'December', date: '2026-12', visits: 1248 },
];

const CONDITION_DATA = [
  { label: 'Fractures & Trauma', value: 26, color: '#67a8e8' },
  { label: 'Arthritis & Joint Disorders', value: 28, color: '#43b7ab' },
  { label: 'Spine Disorders', value: 18, color: '#8ac9a5' },
  { label: 'Sports Injuries', value: 12, color: '#8bc8e8' },
  { label: 'Other Orthopaedic Conditions', value: 16, color: '#e8d77f' },
];

const RECOVERY_DATA = [
  { label: 'Improved', value: 76, color: '#43b7ab' },
  { label: 'Stable', value: 18, color: '#67a8e8' },
  { label: 'Needs Further Review', value: 6, color: '#e8d77f' },
];

const PROCEDURES = [
  { name: 'Knee Replacement', count: 48, outcome: 82 },
  { name: 'Hip Replacement', count: 32, outcome: 78 },
  { name: 'Fracture Fixation', count: 54, outcome: 75 },
  { name: 'ACL Reconstruction', count: 22, outcome: 80 },
  { name: 'Spine Surgery', count: 18, outcome: 72 },
  { name: 'Other Procedures', count: 12, outcome: 74 },
];

const WEEKLY_SURGERIES = [
  { week: 'Week 1', elective: 18, emergency: 6 },
  { week: 'Week 2', elective: 20, emergency: 8 },
  { week: 'Week 3', elective: 22, emergency: 8 },
  { week: 'Week 4', elective: 24, emergency: 8 },
  { week: 'Week 5', elective: 26, emergency: 8 },
  { week: 'Week 6', elective: 28, emergency: 10 },
];

const QUALITY_INDICATORS = [
  {
    label: 'Average Hospital Stay',
    value: '4.2 days',
    icon: Hospital,
    population: 'All orthopaedic inpatient admissions discharged during the period.',
    numerator: 'Total inpatient bed-days for eligible admissions: Not Available.',
    denominator: 'Eligible discharged admissions: Not Available.',
  },
  {
    label: 'Surgical Site Infection Rate',
    value: '1.2%',
    icon: Activity,
    population: 'Eligible orthopaedic surgical procedures with documented SSI follow-up.',
    numerator: 'Eligible procedures with a confirmed SSI: Not Available.',
    denominator: 'Eligible procedures with complete SSI follow-up: Not Available.',
  },
  {
    label: '30-Day Readmission Rate',
    value: '2.4%',
    icon: HeartPulse,
    population: 'Eligible orthopaedic inpatient discharges with 30-day follow-up.',
    numerator: 'Eligible discharges with an unplanned readmission within 30 days: Not Available.',
    denominator: 'Eligible discharges with complete 30-day follow-up: Not Available.',
  },
  {
    label: 'Unplanned Return to OT',
    value: '1.6%',
    icon: Scissors,
    population: 'Eligible orthopaedic procedures with documented post-operative follow-up.',
    numerator: 'Eligible index procedures followed by an unplanned return to OT: Not Available.',
    denominator: 'Eligible index procedures with complete follow-up: Not Available.',
  },
  {
    label: 'One-Year Revision Surgery Rate',
    value: '1.8%',
    icon: ShieldCheck,
    population: 'Eligible index orthopaedic procedures with a complete one-year follow-up window.',
    numerator: 'Eligible index procedures followed by revision surgery within one year: Not Available.',
    denominator: 'Eligible index procedures with complete one-year follow-up: Not Available.',
  },
];

const REPORT_TYPES = [
  ['Orthopaedic Consultation Report', 'Consultations'],
  ['Surgical Performance Report', 'Surgical performance'],
  ['Fracture & Trauma Report', 'Fracture & trauma'],
  ['Joint Replacement Report', 'Joint replacement'],
  ['Post-operative Recovery Report', 'Post-operative recovery'],
  ['Physiotherapy & Rehabilitation Report', 'Physiotherapy'],
  ['Investigation & Imaging Report', 'Imaging'],
  ['Surgical Complication Report', 'Patient safety'],
  ['Discharge Summary Report', 'Discharge'],
];

const PERIOD_SCALE = { Daily: 1 / 30, Weekly: 7 / 30, Monthly: 1, Yearly: 12 };
const TREND_RATES = [6, 8, 5, 12];

function dateToMonth(value) {
  return value ? value.slice(0, 7) : '';
}

function clinicalDateMonth(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function parseClinicalDate(value) {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function dateIsInRange(value, startDate, endDate) {
  const date = parseClinicalDate(value);
  const start = parseClinicalDate(startDate);
  const end = parseClinicalDate(endDate);
  return Boolean(date && start && end && date >= start && date <= end);
}

function formatNumber(value, decimals = 0) {
  return Number.isFinite(value)
    ? new Intl.NumberFormat('en-US', { maximumFractionDigits: decimals }).format(value)
    : 'Not Available';
}

function downloadCsv(filename, rows) {
  const csv = rows
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`)
        .join(',')
    )
    .join('\r\n');
  downloadTextFile(filename, `\uFEFF${csv}`, 'text/csv;charset=utf-8');
}

function createLinePath(points) {
  return points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`;
    const previous = points[index - 1];
    const midpoint = (previous.x + point.x) / 2;
    return `${path} Q ${midpoint} ${previous.y} ${point.x} ${point.y}`;
  }, '');
}

function monthRangeForDates(start, end) {
  const first = dateToMonth(start);
  const last = dateToMonth(end);
  if (!first || !last || first > last) return [];
  return MONTHS.filter(({ date }) => date >= first && date <= last);
}

function classifyDiagnosis(diagnosis = '') {
  const text = diagnosis.toLowerCase();
  if (/fracture|trauma|femur|tibia|radius|ulna/.test(text)) return 'Fractures & Trauma';
  if (/arthritis|osteoarthritis|joint|replacement|arthroplasty/.test(text)) return 'Arthritis & Joint Disorders';
  if (/spine|lumbar|disc|vertebr|stenosis/.test(text)) return 'Spine Disorders';
  if (/acl|sports|meniscus|rotator cuff|athlet/.test(text)) return 'Sports Injuries';
  return 'Other Orthopaedic Conditions';
}

export const ReportsPage = ({
  reports = [],
  patients = [],
  appointments = [],
  surgeries = [],
  investigations = [],
  postOpRecords = [],
  admissions = [],
}) => {
  const [period, setPeriod] = useState('Monthly');
  const [startDate, setStartDate] = useState('2026-07-01');
  const [endDate, setEndDate] = useState('2026-12-31');
  const [detail, setDetail] = useState(null);
  const [selectedReport, setSelectedReport] = useState(null);
  const [exportOpen, setExportOpen] = useState(false);

  const selectedMonths = useMemo(
    () => monthRangeForDates(startDate, endDate),
    [startDate, endDate]
  );
  const reportingWindowLabel = `${period} view · ${startDate || 'start date unavailable'} to ${endDate || 'end date unavailable'}`;
  const demoPeriodScale = PERIOD_SCALE[period];
  const latestVisits = selectedMonths.length
    ? selectedMonths[selectedMonths.length - 1].visits
    : null;
  const demoMetricScale = latestVisits ? (latestVisits / 1248) * demoPeriodScale : null;
  const currentPatients = latestVisits ? Math.round(1248 * demoMetricScale) : null;

  const summaryCards = [
    { label: 'Total Patients', value: currentPatients, change: '+6%', icon: Users, tone: 'blue' },
    {
      label: 'Surgeries Performed',
      value: currentPatients === null ? null : Math.round(186 * demoMetricScale),
      change: '+8%',
      icon: Scissors,
      tone: 'teal',
    },
    {
      label: 'Fracture & Trauma Cases',
      value: currentPatients === null ? null : Math.round(324 * demoMetricScale),
      change: '+5%',
      icon: Activity,
      tone: 'green',
    },
    {
      label: 'Physiotherapy Sessions',
      value: currentPatients === null ? null : Math.round(842 * demoMetricScale),
      change: '+12%',
      icon: HeartPulse,
      tone: 'blue',
    },
    {
      label: 'Improved Patient Outcomes',
      value: currentPatients === null ? null : '76%',
      change: '+4 pp',
      icon: CheckCircle2,
      tone: 'green',
    },
  ];

  const conditionData = CONDITION_DATA.map((condition) => ({
    ...condition,
    count: currentPatients === null ? null : Math.round((currentPatients * condition.value) / 100),
  }));
  const procedureData = PROCEDURES.map((procedure) => ({
    ...procedure,
    count: currentPatients === null ? null : Math.round(procedure.count * demoMetricScale),
  }));
  const recoveryData = RECOVERY_DATA.map((outcome) => ({
    ...outcome,
    count: currentPatients === null ? null : Math.round((currentPatients * outcome.value) / 100),
  }));
  const displayedMonths = selectedMonths.map((month) => ({
    ...month,
    displayedVisits: Math.round(month.visits * demoPeriodScale),
  }));

  const linkedRecordCounts = [
    appointments.filter((record) => dateIsInRange(record.date, startDate, endDate)).length,
    surgeries.filter((record) => record.status === 'Completed' && dateIsInRange(record.surgeryDate, startDate, endDate)).length,
    patients.filter((record) => classifyDiagnosis(record.diagnosis) === 'Fractures & Trauma').length,
    patients.filter((record) => classifyDiagnosis(record.diagnosis) === 'Arthritis & Joint Disorders').length,
    postOpRecords.filter((record) => dateIsInRange(record.surgeryDate, startDate, endDate)).length,
    null,
    investigations.filter((record) => dateIsInRange(record.requestedDate, startDate, endDate)).length,
    null,
    admissions.filter((record) => dateIsInRange(record.admissionDate, startDate, endDate)).length,
  ];
  const reportRows = REPORT_TYPES.map(([title, category], index) => {
    const source = reports[index];
    return {
      id: source?.id || `BLH-RPT-${String(index + 1).padStart(3, '0')}`,
      title,
      category,
      generatedDate: source?.generatedDate || 'Dec 24, 2026',
      generatedBy: 'Dr. Ashraf M.',
      status: 'Ready',
      summary: source?.summary || 'Illustrative report entry. Linked clinical data is shown only when available.',
      linkedCount: linkedRecordCounts[index],
    };
  });

  const filteredReports = reportRows.filter((report) => {
    return dateIsInRange(report.generatedDate, startDate, endDate);
  });

  const topCondition = conditionData.reduce(
    (top, item) => item.value > top.value ? item : top,
    conditionData[0]
  );
  const topProcedure = procedureData.reduce(
    (top, item) => item.count > top.count ? item : top,
    procedureData[0]
  );
  const insightItems = currentPatients === null
    ? [
      'Condition distribution is insufficient for the selected date range.',
      'Procedure ranking is insufficient for the selected date range.',
      'Recovery outcome data is unavailable for the selected date range.',
      'Clinical review data is unavailable for the selected date range.',
      'Physiotherapy trend data is unavailable for the selected date range.',
    ]
    : [
      `${topCondition.label} lead the patient mix with ${formatNumber(topCondition.count)} patients (${topCondition.value}%).`,
      `${topProcedure.name} is the most frequent procedure with ${formatNumber(topProcedure.count)} demo surgeries.`,
      `${RECOVERY_DATA[0].value}% (${formatNumber(recoveryData[0].count)} of ${formatNumber(currentPatients)}) show improved recovery outcomes.`,
      `${RECOVERY_DATA[2].value}% (${formatNumber(recoveryData[2].count)}) require further clinical review.`,
      `Physiotherapy volume is ${formatNumber(summaryCards[3].value)} sessions, up ${TREND_RATES[3]}% vs the previous equivalent period.`,
    ];

  const openDrilldown = (title, module, records, descriptor) => {
    const linkedCount = records.length;
    setDetail({
      title,
      module,
      descriptor,
      linkedCount,
    });
  };

  const openMonthDetail = (month) => {
    const matchingAppointments = appointments.filter((appointment) => {
      const date = parseClinicalDate(appointment.date);
      return date && clinicalDateMonth(date) === month.date;
    });
    openDrilldown(
      `${month.month} patient visits`,
      'Appointments',
      matchingAppointments,
      `${formatNumber(month.visits)} illustrative patient visits`
    );
  };

  const openConditionDetail = (condition) => {
    const matchingPatients = patients.filter(
      (patient) => classifyDiagnosis(patient.diagnosis) === condition.label
    );
    openDrilldown(
      condition.label,
      'Patient registry',
      matchingPatients,
      `${condition.value}% of the illustrative patient cohort`
    );
  };

  const openRecoveryDetail = (outcome) => {
    const statuses =
      outcome.label === 'Improved'
        ? ['Discharge Ready']
        : outcome.label === 'Stable'
          ? ['Stable']
          : ['Monitoring', 'Under Review'];
    const matchingRecords = postOpRecords.filter((record) => statuses.includes(record.recoveryStatus));
    openDrilldown(
      `${outcome.label} recovery`,
      'Post-operative care',
      matchingRecords,
      `${outcome.value}% of completed assessments in the illustrative demo`
    );
  };

  const openProcedureDetail = (procedure) => {
    const matchingSurgeries = surgeries.filter((surgery) =>
      surgery.procedureName?.toLowerCase().includes(procedure.name.split(' ')[0].toLowerCase())
    );
    openDrilldown(
      procedure.name,
      'Surgery module',
      matchingSurgeries,
      `${formatNumber(procedure.count)} illustrative surgeries · outcome assessment count unavailable`
    );
  };

  const buildDashboardCsv = () => {
    const rows = [
      ['BloomLife Hospital — Orthopaedics & Surgeries'],
      ['DEMO DATA — values are illustrative and not for clinical decision-making'],
      ['Period', period],
      ['Date range', reportingWindowLabel],
      ['Periodization note', 'Monthly values normalized for the selected view; partial-month ranges include the full monthly sample.'],
      [],
      ['Summary metric', 'Value', 'Change vs previous equivalent period'],
      ...summaryCards.map((card) => [
        card.label,
        card.value === null ? 'Insufficient Data' : card.value,
        card.change,
      ]),
      [],
      ['Patient visit trend', 'Visits'],
      ...displayedMonths.map((month) => [month.month, month.displayedVisits]),
      [],
      ['Condition distribution', 'Share'],
      ...conditionData.map((condition) => [condition.label, `${condition.value}%`]),
      [],
      ['Clinical quality indicators', 'Illustrative value', 'Eligible population', 'Numerator', 'Denominator'],
      ...QUALITY_INDICATORS.map((indicator) => [
        indicator.label,
        indicator.value,
        indicator.population,
        indicator.numerator,
        indicator.denominator,
      ]),
    ];
    downloadCsv('BloomLife_Clinical_Analytics_Demo.csv', rows);
  };

  const downloadReport = (report) => {
    downloadCsv(`${report.id}_report.csv`, [
      ['Report ID', 'Report Name', 'Report Category', 'Generated Date', 'Generated By', 'Status'],
      [report.id, report.title, report.category, report.generatedDate, report.generatedBy, report.status],
      [],
      ['Summary', report.summary],
      ['Linked record count', report.linkedCount ?? 'Insufficient Data'],
    ]);
  };

  const selectedRangeLabel = selectedMonths.length
    ? `${selectedMonths[0].month} – ${selectedMonths[selectedMonths.length - 1].month} 2026`
    : 'No demo data for selected dates';

  const linePoints = displayedMonths.map((month, index) => {
    const minVisits = Math.min(...displayedMonths.map((item) => item.displayedVisits));
    const maxVisits = Math.max(...displayedMonths.map((item) => item.displayedVisits));
    const chartRange = maxVisits - minVisits || maxVisits || 1;
    return {
      x: displayedMonths.length === 1 ? 220 : 46 + (index * 350) / (displayedMonths.length - 1),
      y: 145 - ((month.displayedVisits - minVisits) / chartRange) * 100,
      ...month,
    };
  });
  const linePath = createLinePath(linePoints);
  const areaPath = linePoints.length
    ? `${linePath} L ${linePoints[linePoints.length - 1].x} 156 L ${linePoints[0].x} 156 Z`
    : '';
  const maxWeeklyTotal = Math.max(
    ...WEEKLY_SURGERIES.map((week) =>
      Math.round((week.elective + week.emergency) * (demoMetricScale || 0))
    ),
    1
  );
  const maxBarHeight = 118;
  const barHeightPerSurgery = maxBarHeight / maxWeeklyTotal;
  const ringCircumference = 2 * Math.PI * 53;

  return (
    <div className="reports-page">
      <header className="reports-header">
        <div className="reports-heading">
          <div className="reports-heading-icon"><BarChart3 size={21} /></div>
          <div>
            <div className="reports-title-line">
              <h1>Reports</h1>
              <span className="demo-label"><span /> Demo data</span>
            </div>
            <p>Orthopaedic care, surgical outcomes and departmental performance.</p>
          </div>
        </div>

        <div className="reports-controls">
          <label className="reports-date-control">
            <CalendarDays size={15} aria-hidden="true" />
            <span className="sr-only">Start date</span>
            <input aria-label="Start date" type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} />
            <span className="date-separator">to</span>
            <span className="sr-only">End date</span>
            <input aria-label="End date" type="date" value={endDate} onChange={(event) => setEndDate(event.target.value)} />
          </label>
          <div className="reports-periods" role="group" aria-label="Reporting period">
            {['Daily', 'Weekly', 'Monthly', 'Yearly'].map((option) => (
              <button
                type="button"
                key={option}
                className={period === option ? 'is-selected' : ''}
                aria-pressed={period === option}
                onClick={() => setPeriod(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <div className="reports-export">
            <button type="button" className="reports-export-button" onClick={() => setExportOpen((open) => !open)}>
              <Download size={15} /> Export Report
            </button>
            {exportOpen && (
              <div className="reports-export-menu">
                <button type="button" onClick={() => { window.print(); setExportOpen(false); }}>
                  <Download size={14} /> Save as PDF
                </button>
                <button type="button" onClick={() => { buildDashboardCsv(); setExportOpen(false); }}>
                  <FileSpreadsheet size={14} /> Export for Excel
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="reports-period-caption">
        <span>{period} view · {selectedRangeLabel}</span>
        <span>Illustrative figures only · Monthly values normalized to this view; partial-month selections include the full month</span>
      </div>

      <section className="reports-summary-grid" aria-label="Clinical summary metrics">
        {summaryCards.map((card, index) => {
          const Icon = card.icon;
          const numericValue = typeof card.value === 'number' ? card.value : null;
          const previousValue =
            numericValue === null
              ? null
              : index === 4
                ? 72
                : Math.round(numericValue / (1 + TREND_RATES[index] / 100));
          const changeDetail = index === 4
            ? `Previous equivalent period: ${previousValue}%`
            : `Previous equivalent period: ${formatNumber(previousValue)}; current: ${formatNumber(numericValue)}`;
          return (
            <article className="reports-summary-card" key={card.label}>
              <div className={`summary-icon ${card.tone}`}><Icon size={19} /></div>
              <div className="summary-copy">
                <div className="summary-label">{card.label}</div>
                <div className="summary-value-line">
                  <strong>{card.value === null ? 'Insufficient Data' : typeof card.value === 'number' ? formatNumber(card.value) : card.value}</strong>
                  {currentPatients === null ? (
                    <span className="summary-trend unavailable-trend">Insufficient Data</span>
                  ) : (
                    <span className="summary-trend" title={`${changeDetail}; illustrative trend`}>
                      <span aria-hidden="true">↗</span> {card.change}
                    </span>
                  )}
                </div>
                <div className="summary-period">vs previous {period.toLowerCase()} period</div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="reports-analytics-grid" aria-label="Clinical analytics">
        <article className="reports-card">
          <div className="reports-card-header">
            <div>
              <h2>Patient Visit Trend</h2>
              <p>Monthly visits · hover or select a point for details</p>
            </div>
            <span className="chart-period-tag">6 months</span>
          </div>
          <div className="line-chart-wrap">
            {linePoints.length ? (
              <svg className="visit-chart" viewBox="0 0 440 190" role="img" aria-label="Monthly patient visit trend">
                <defs>
                  <linearGradient id="visit-area" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#7bb6ed" stopOpacity=".25" />
                    <stop offset="100%" stopColor="#7bb6ed" stopOpacity=".015" />
                  </linearGradient>
                </defs>
                {[35, 75, 115, 155].map((y) => <line key={y} x1="42" x2="420" y1={y} y2={y} className="chart-grid-line" />)}
                <path d={areaPath} fill="url(#visit-area)" />
                <path d={linePath} className="visit-line" />
                {linePoints.map((point) => (
                  <g
                    key={point.date}
                    className="chart-point"
                    role="button"
                    tabIndex="0"
                    aria-label={`${point.month}: ${formatNumber(point.displayedVisits)} visits`}
                    onClick={() => openMonthDetail(point)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') openMonthDetail(point);
                    }}
                  >
                    <title>{`${point.month}: ${formatNumber(point.displayedVisits)} visits (illustrative demo)`}</title>
                    <circle cx={point.x} cy={point.y} r="11" className="point-hit-area" />
                    <circle cx={point.x} cy={point.y} r="4.3" className="visit-point" />
                    <text x={point.x} y="178" textAnchor="middle" className="chart-axis-label">{point.month.slice(0, 3)}</text>
                  </g>
                ))}
              </svg>
            ) : (
              <div className="chart-empty-state">No demo visits are available for this date range.</div>
            )}
          </div>
          <div className="chart-legend"><span className="legend-dot blue-dot" /> Patient visits <span className="demo-inline">Demo data</span></div>
        </article>

        <article className="reports-card">
          <div className="reports-card-header">
            <div>
              <h2>Orthopaedic Condition Distribution</h2>
              <p>Primary diagnosis only · avoids double counting</p>
            </div>
          </div>
          <div className="condition-chart-layout">
            <div className="donut-wrap">
              <svg viewBox="0 0 160 160" className="condition-donut" role="img" aria-label="Primary diagnosis distribution">
                <circle cx="80" cy="80" r="53" className="donut-track" />
                {currentPatients !== null && conditionData.map((condition, index) => {
                  const dash = (ringCircumference * condition.value) / 100;
                  const offset = conditionData
                    .slice(0, index)
                    .reduce((sum, item) => sum + (ringCircumference * item.value) / 100, 0);
                  return (
                    <circle
                      key={condition.label}
                      cx="80"
                      cy="80"
                      r="53"
                      className="donut-segment"
                      stroke={condition.color}
                      strokeDasharray={`${dash} ${ringCircumference - dash}`}
                      strokeDashoffset={-offset}
                      role="button"
                      tabIndex="0"
                      aria-label={`${condition.label}: ${condition.value}%`}
                      onClick={() => openConditionDetail(condition)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') openConditionDetail(condition);
                      }}
                    >
                      <title>{`${condition.label}: ${condition.value}% · ${condition.count === null ? 'Insufficient Data' : formatNumber(condition.count)} illustrative patients`}</title>
                    </circle>
                  );
                })}
                <text x="80" y="76" textAnchor="middle" className="donut-total">{currentPatients === null ? '—' : formatNumber(currentPatients)}</text>
                <text x="80" y="94" textAnchor="middle" className="donut-caption">patients</text>
              </svg>
            </div>
            <div className="condition-legend">
              {conditionData.map((condition) => (
                <button type="button" className="condition-legend-row" key={condition.label} disabled={currentPatients === null} onClick={() => openConditionDetail(condition)}>
                  <span className="legend-dot" style={{ backgroundColor: condition.color }} />
                  <span className="condition-name">{condition.label}</span>
                  <strong>{currentPatients === null ? '—' : `${condition.value}%`}</strong>
                </button>
              ))}
            </div>
          </div>
          <div className="chart-footnote">Illustrative demo · Patients assigned to one primary diagnosis</div>
        </article>

        <article className="reports-card">
          <div className="reports-card-header">
            <div>
              <h2>Post-operative Recovery Outcomes</h2>
              <p>Completed recovery assessments only</p>
            </div>
            <span className="info-tooltip" tabIndex="0" title={`Assessment period: ${reportingWindowLabel}. Eligible completed assessments: ${currentPatients === null ? 'Not Available' : formatNumber(currentPatients)} (illustrative demo).`}>i</span>
          </div>
          <div className="recovery-bars">
            {recoveryData.map((outcome) => (
              <button
                type="button"
                className="recovery-row"
                key={outcome.label}
                disabled={currentPatients === null}
                onClick={() => openRecoveryDetail(outcome)}
                title={`${outcome.label}: ${currentPatients === null ? 'Insufficient Data' : `${outcome.value}%`}; demo assessment period ${reportingWindowLabel}; eligible patient count ${outcome.count === null ? 'not available' : formatNumber(outcome.count)}.`}
              >
                <span className="recovery-label">{outcome.label}</span>
                <span className="recovery-track"><span style={{ width: `${currentPatients === null ? 0 : outcome.value}%`, background: outcome.color }} /></span>
                <strong>{currentPatients === null ? '—' : `${outcome.value}%`}</strong>
              </button>
            ))}
          </div>
          <div className="recovery-summary">
            <div className="recovery-summary-icon"><HeartPulse size={17} /></div>
            <div><strong>Recovery assessment coverage</strong><span>Eligible population and values are illustrative demo data.</span></div>
          </div>
          <div className="chart-footnote">Assessment period: {reportingWindowLabel} · Completed assessments: {currentPatients === null ? 'Insufficient Data' : formatNumber(currentPatients)} demo cases</div>
        </article>

        <article className="reports-card procedure-card">
          <div className="reports-card-header">
            <div>
              <h2>Surgical Procedure Performance</h2>
              <p>Outcome figures are illustrative · assessment counts unavailable</p>
            </div>
          </div>
          <div className="table-wrap">
            <table className="reports-procedure-table">
              <thead><tr><th>Procedure</th><th>Surgeries</th><th>Improved</th></tr></thead>
              <tbody>
                {procedureData.map((procedure) => (
                  <tr
                    key={procedure.name}
                    className="procedure-row"
                    tabIndex={currentPatients === null ? -1 : 0}
                    aria-disabled={currentPatients === null}
                    title={`${procedure.name}: assessment count not available. Illustrative assessment period: ${reportingWindowLabel}.`}
                    onClick={() => { if (currentPatients !== null) openProcedureDetail(procedure); }}
                    onKeyDown={(event) => {
                      if (currentPatients !== null && (event.key === 'Enter' || event.key === ' ')) openProcedureDetail(procedure);
                    }}
                  >
                    <td>{procedure.name}</td>
                    <td>{procedure.count === null ? '—' : formatNumber(procedure.count)}</td>
                    <td><span className="outcome-badge">{procedure.count === null ? '—' : `${procedure.outcome}%`}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="chart-footnote">Outcome assessment denominator unavailable in connected records.</div>
        </article>

        <article className="reports-card volume-card">
          <div className="reports-card-header">
            <div>
              <h2>Surgery Volume</h2>
              <p>Last 6 weeks · elective and emergency</p>
            </div>
          </div>
          <div className="volume-chart-wrap">
            <svg viewBox="0 0 420 200" className="volume-chart" role="img" aria-label="Elective and emergency surgeries over six weeks">
              {[30, 70, 110, 150].map((y) => <line key={y} x1="28" x2="406" y1={y} y2={y} className="chart-grid-line" />)}
              {currentPatients === null ? (
                <text x="210" y="103" textAnchor="middle" className="chart-axis-label">Insufficient data for selected date range</text>
              ) : WEEKLY_SURGERIES.map((week, index) => {
                const x = 43 + index * 62;
                const electiveCount = Math.round(week.elective * demoMetricScale);
                const emergencyCount = Math.round(week.emergency * demoMetricScale);
                const electiveHeight = electiveCount * barHeightPerSurgery;
                const emergencyHeight = emergencyCount * barHeightPerSurgery;
                const bottom = 158;
                const total = electiveCount + emergencyCount;
                return (
                  <g
                    key={week.week}
                    className="volume-bar-group"
                    role="button"
                    tabIndex="0"
                    aria-label={`${week.week}: ${total} surgeries`}
                    onClick={() => openDrilldown(`${week.week} surgery volume`, 'Surgery module', surgeries, `${electiveCount} elective, ${emergencyCount} emergency illustrative surgeries`)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') openDrilldown(`${week.week} surgery volume`, 'Surgery module', surgeries, `${electiveCount} elective, ${emergencyCount} emergency illustrative surgeries`);
                    }}
                  >
                    <title>{`${week.week}: ${total} total surgeries (${electiveCount} elective, ${emergencyCount} emergency)`}</title>
                    <text x={x + 14} y={bottom - electiveHeight - emergencyHeight - 8} textAnchor="middle" className="bar-total">{total}</text>
                    <rect x={x} y={bottom - electiveHeight} width="28" height={Math.max(electiveHeight, 1)} rx="5" className="bar-elective" />
                    <rect x={x} y={bottom - electiveHeight - emergencyHeight} width="28" height={Math.max(emergencyHeight, 1)} rx="5" className="bar-emergency" />
                    <text x={x + 14} y="178" textAnchor="middle" className="chart-axis-label">{index + 1}</text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="chart-legend"><span className="legend-dot blue-dot" /> Elective <span className="legend-dot teal-dot" /> Emergency <span className="demo-inline">Demo data</span></div>
        </article>

        <article className="reports-card insights-card">
          <div className="reports-card-header">
            <div>
              <h2>Top Clinical Insights</h2>
              <p>Generated from the selected illustrative reporting data</p>
            </div>
          </div>
          <div className="insights-list">
            {insightItems.map((insight, index) => (
              <div className={`insight-item insight-${index + 1}`} key={insight}>
                <span className="insight-number">{String(index + 1).padStart(2, '0')}</span>
                <span>{insight}</span>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="reports-quality-section" aria-labelledby="quality-heading">
        <div className="quality-heading">
          <div>
            <h2 id="quality-heading">Surgical Quality &amp; Patient Safety</h2>
            <p>Values below are illustrative demos; numerator and denominator are unavailable in the connected records.</p>
          </div>
          <span className="demo-label"><span /> Not benchmarked</span>
        </div>
        <div className="quality-grid">
          {QUALITY_INDICATORS.map((indicator) => {
            const Icon = indicator.icon;
            const tooltip = `${reportingWindowLabel}. Eligible population: ${indicator.population} Numerator: ${indicator.numerator} Denominator: ${indicator.denominator} No approved benchmark applied.`;
            return (
              <article className="quality-card" key={indicator.label} title={tooltip} tabIndex="0">
                <div className="quality-card-top">
                  <span className="quality-icon"><Icon size={16} /></span>
                  <span className="info-tooltip" aria-label={tooltip}>i</span>
                </div>
                <span className="quality-label">{indicator.label}</span>
                <strong>{selectedMonths.length ? indicator.value : 'Not Available'}</strong>
                <span className="quality-status">Demo value · Not benchmarked</span>
              </article>
            );
          })}
        </div>
        <p className="quality-period-note">Measurement period: {reportingWindowLabel}. Hover or focus an indicator for its eligible population, numerator and denominator definition. Actual numerator/denominator values: Insufficient Data.</p>
      </section>

      <section className="reports-card recent-reports-section">
        <div className="reports-card-header recent-reports-header">
          <div>
            <h2>Recent Clinical Reports</h2>
            <p>Aggregated report metadata only · patient-level reports require authorized clinical access</p>
          </div>
          <span className="reports-count">{filteredReports.length} reports</span>
        </div>
        <div className="table-wrap">
          <table className="reports-recent-table">
            <thead>
              <tr>
                <th>Report ID</th><th>Report Name</th><th>Report Category</th><th>Generated Date</th>
                <th>Generated By</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report) => (
                <tr key={report.id}>
                  <td><span className="report-id">{report.id}</span></td>
                  <td className="report-name">{report.title}</td>
                  <td>{report.category}</td>
                  <td>{report.generatedDate}</td>
                  <td>{report.generatedBy}</td>
                  <td><span className="report-status"><span />{report.status}</span></td>
                  <td>
                    <div className="report-actions">
                      <button type="button" className="report-action-button" onClick={() => setSelectedReport(report)}><Eye size={14} /> View</button>
                      <button type="button" className="report-action-button" onClick={() => downloadReport(report)}><Download size={14} /> Download</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredReports.length === 0 && (
                <tr><td colSpan="7" className="reports-empty-row">No reports were generated within the selected date range.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className="reports-disclaimer">
        <ShieldCheck size={15} />
        <span>Demo data is illustrative and not for clinical decision-making. Missing clinical records, outcomes, and denominators are shown as Insufficient Data. No patient-identifying details are displayed.</span>
      </div>

      <Modal
        open={Boolean(detail)}
        onClose={() => setDetail(null)}
        title={detail?.title || ''}
        subtitle="De-identified reporting details · no patient-level information"
        footer={<button type="button" className="btn btn-teal" onClick={() => setDetail(null)}>Close</button>}
      >
        {detail && (
          <div className="report-detail-content">
            <div className="report-detail-highlight">
              <span>Selected metric</span>
              <strong>{detail.descriptor}</strong>
            </div>
            <div className="report-detail-row"><span>Linked module</span><strong>{detail.module}</strong></div>
            <div className="report-detail-row"><span>Matching linked records</span><strong>{detail.linkedCount}</strong></div>
            <p>Linked-module counts are based only on the records currently available in this local demo. They are not patient-level clinical reports and may not represent the illustrative dashboard totals.</p>
          </div>
        )}
      </Modal>

      <Modal
        open={Boolean(selectedReport)}
        onClose={() => setSelectedReport(null)}
        title={selectedReport?.title || ''}
        subtitle={selectedReport ? `${selectedReport.category} · Generated ${selectedReport.generatedDate}` : ''}
        footer={selectedReport && (
          <>
            <button type="button" className="btn btn-secondary" onClick={() => downloadReport(selectedReport)}><FileSpreadsheet size={14} /> Export for Excel</button>
            <button type="button" className="btn btn-teal" onClick={() => { window.print(); setSelectedReport(null); }}><Download size={14} /> Save as PDF</button>
          </>
        )}
      >
        {selectedReport && (
          <div className="report-detail-content">
            <div className="report-detail-highlight">
              <span>Report summary</span>
              <strong>{selectedReport.summary}</strong>
            </div>
            <div className="report-detail-row"><span>Report ID</span><strong>{selectedReport.id}</strong></div>
            <div className="report-detail-row"><span>Generated by</span><strong>{selectedReport.generatedBy}</strong></div>
            <div className="report-detail-row"><span>Linked record count</span><strong>{selectedReport.linkedCount ?? 'Insufficient Data'}</strong></div>
            <p>Patient-identifying report content is not available in this demo interface. Access it through an authorized clinical workflow.</p>
          </div>
        )}
      </Modal>
    </div>
  );
};
