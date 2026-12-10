const fs = require('fs');
const path = require('path');

const inputFile = path.join(
  __dirname,
  'cypress/reports/mochawesome/mochawesome.json'
);
const outputDir = path.join(
  __dirname,
  'cypress/reports/custom-report'
);

const outputFile = path.join(outputDir, 'index.html');
const projectTitle = 'Bondar Academy Automation Testing';
const testerName = 'Sneha K';
const projectUrl = 'https://playground.bondaracademy.com';
const environment = 'QA';
const browser = 'Chrome';
const framework = 'Cypress';
const language = 'JavaScript';
if (!fs.existsSync(inputFile)) {
  console.error('Mochawesome JSON report not found. Run Cypress tests first.');
  process.exit(1);
}
const report = JSON.parse(fs.readFileSync(inputFile, 'utf8'));
const stats = report.stats || {};
const tests = [];
function collectTests(suites) {
  suites.forEach((suite) => {
    if (suite.tests) {
      suite.tests.forEach((test) => {
        tests.push({
          title: test.fullTitle || test.title,
          state: test.state || 'pending',
          duration: test.duration || 0,
          error: test.err?.message || ''
        });
      });
    }
    if (suite.suites) {
      collectTests(suite.suites);
    }
  });
}
collectTests(report.results || []);
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}
const rows = tests.map((test, index) => `
  <tr>
    <td>${index + 1}</td>
    <td>${escapeHtml(test.title)}</td>
    <td class="${escapeHtml(test.state)}">
      ${escapeHtml(test.state.toUpperCase())}
    </td>
    <td>${test.duration} ms</td>
    <td>${escapeHtml(test.error || '-')}</td>
  </tr>
`).join('');
const executionDate = new Date().toLocaleString();
const html = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(projectTitle)} - Test Report</title>
<style>
  body {
    font-family: Arial, sans-serif;
    background: #f3f5f9;
    margin: 0;
    padding: 25px;
    color: #263247;
  }
  .container {
    max-width: 1200px;
    margin: auto;
  }
  .header {
    background: #23395d;
    color: white;
    padding: 28px;
    border-radius: 10px;
  }

  .header h1 {
    margin: 0 0 10px;
  }

  .details, .summary {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
    gap: 15px;
    margin: 20px 0;
  }

  .card {
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 8px #00000010;
  }

  .card h3 {
    margin: 0 0 10px;
    color: #52627a;
  }

  .card p {
    font-weight: bold;
    margin: 0;
    overflow-wrap: anywhere;
  }

  .section {
    background: white;
    padding: 20px;
    border-radius: 8px;
    margin-top: 20px;
    overflow-x: auto;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    min-width: 750px;
  }

  th, td {
    padding: 12px;
    text-align: left;
    border-bottom: 1px solid #ddd;
  }

  th {
    background: #eaf0f8;
  }

  .passed { color: green; font-weight: bold; }
  .failed { color: red; font-weight: bold; }
  .pending { color: #b7791f; font-weight: bold; }
  .skipped { color: #64748b; font-weight: bold; }

  .footer {
    text-align: center;
    margin-top: 25px;
    color: #64748b;
  }
</style>
</head>

<body>
<div class="container">

  <div class="header">
    <h1>${escapeHtml(projectTitle)}</h1>
    <p>Automation Test Execution Report</p>
    <p>Generated: ${escapeHtml(executionDate)}</p>
  </div>

  <div class="details">
    <div class="card">
      <h3>Project Title</h3>
      <p>${escapeHtml(projectTitle)}</p>
    </div>

    <div class="card">
      <h3>Tester Name</h3>
      <p>${escapeHtml(testerName)}</p>
    </div>

    <div class="card">
      <h3>Environment</h3>
      <p>${escapeHtml(environment)}</p>
    </div>

    <div class="card">
      <h3>Browser</h3>
      <p>${escapeHtml(browser)}</p>
    </div>

    <div class="card">
      <h3>Framework</h3>
      <p>${escapeHtml(framework)}</p>
    </div>

    <div class="card">
      <h3>Language</h3>
      <p>${escapeHtml(language)}</p>
    </div>

    <div class="card">
      <h3>Application URL</h3>
      <p>${escapeHtml(projectUrl)}</p>
    </div>
  </div>

  <h2>Test Execution Summary</h2>

  <div class="summary">
    <div class="card">
      <h3>Total Tests</h3>
      <p>${stats.tests || 0}</p>
    </div>

    <div class="card">
      <h3>Passed</h3>
      <p class="passed">${stats.passes || 0}</p>
    </div>

    <div class="card">
      <h3>Failed</h3>
      <p class="failed">${stats.failures || 0}</p>
    </div>

    <div class="card">
      <h3>Pending</h3>
      <p>${stats.pending || 0}</p>
    </div>

    <div class="card">
      <h3>Duration</h3>
      <p>${((stats.duration || 0) / 1000).toFixed(2)} seconds</p>
    </div>
  </div>

  <div class="section">
    <h2>Detailed Test Results</h2>

    <table>
      <thead>
        <tr>
          <th>No.</th>
          <th>Test Case</th>
          <th>Status</th>
          <th>Duration</th>
          <th>Error Details</th>
        </tr>
      </thead>

      <tbody>
        ${rows || '<tr><td colspan="5">No test results found</td></tr>'}
      </tbody>
    </table>
  </div>

  <div class="footer">
    <p>Generated by Cypress Automation Framework</p>
    <p>Bondar Academy - QA Automation Testing</p>
  </div>

</div>
</body>
</html>
`;

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputFile, html);

console.log('Custom HTML report generated successfully!');
console.log('Report location: cypress/reports/custom-report/index.html');
