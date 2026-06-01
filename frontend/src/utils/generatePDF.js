import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Analytics data
const analyticsData = {
  monthlyGrowth: {
    label: 'Monthly Growth',
    value: '+24%',
    delta: 'Best month this year'
  },
  successfulHires: {
    label: 'Successful Hires',
    value: '340',
    delta: '↑ 28 this month'
  },
  avgTimeToHire: {
    label: 'Avg Time to Hire',
    value: '12 days',
    delta: '↓ 3 days faster'
  },
  platformScore: {
    label: 'Platform Score',
    value: '4.8/5',
    delta: '1,240 reviews'
  },
  topCities: [
    ['Casablanca', 62],
    ['Rabat', 18],
    ['Marrakech', 12],
    ['Other', 8]
  ],
  topSectors: [
    ['IT & Web', 45],
    ['Industry', 25],
    ['Finance', 18],
    ['Marketing', 12]
  ],
  userBreakdown: [
    ['Students', 95],
    ['Companies', 4],
    ['Admins', 1]
  ]
};

// Helper function to add header
const addHeader = (doc, title) => {
  // Add JobConnect logo placeholder (text-based)
  doc.setFontSize(24);
  doc.setTextColor(59, 130, 246); // Blue color
  doc.text('JobConnect', 105, 20, { align: 'center' });
  
  // Add report title
  doc.setFontSize(16);
  doc.setTextColor(51, 51, 51); // Dark gray
  doc.text(title, 105, 35, { align: 'center' });
  
  // Add generation date
  doc.setFontSize(10);
  doc.setTextColor(128, 128, 128); // Gray
  const date = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
  doc.text(`Generated on: ${date}`, 105, 45, { align: 'center' });
  
  // Add line separator
  doc.setDrawColor(200, 200, 200);
  doc.line(20, 50, 190, 50);
};

// Helper function to add section title
const addSectionTitle = (doc, title, yPos) => {
  doc.setFontSize(14);
  doc.setTextColor(51, 51, 51);
  doc.setFont(undefined, 'bold');
  doc.text(title, 20, yPos);
  doc.setFont(undefined, 'normal');
  return yPos + 10;
};

// Generate Monthly Summary PDF
export const generateMonthlySummaryPDF = () => {
  const doc = new jsPDF();
  
  addHeader(doc, 'Monthly Summary Report');
  
  let yPos = 60;
  
  // Add key metrics
  yPos = addSectionTitle(doc, 'Key Metrics', yPos);
  
  const metricsData = [
    ['Metric', 'Value', 'Trend'],
    [analyticsData.monthlyGrowth.label, analyticsData.monthlyGrowth.value, analyticsData.monthlyGrowth.delta],
    [analyticsData.successfulHires.label, analyticsData.successfulHires.value, analyticsData.successfulHires.delta],
    [analyticsData.avgTimeToHire.label, analyticsData.avgTimeToHire.value, analyticsData.avgTimeToHire.delta],
    [analyticsData.platformScore.label, analyticsData.platformScore.value, analyticsData.platformScore.delta]
  ];
  
  autoTable(doc, {
    startY: yPos,
    head: [['Metric', 'Value', 'Trend']],
    body: metricsData,
    theme: 'grid',
    headStyles: { fillColor: [59, 130, 246], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    margin: { top: 0, left: 20, right: 20 }
  });
  
  yPos = doc.lastAutoTable.finalY + 15;
  
  // Add Top Cities
  yPos = addSectionTitle(doc, 'Top Cities', yPos);
  
  autoTable(doc, {
    startY: yPos,
    head: [['City', 'Percentage']],
    body: analyticsData.topCities.map(([city, pct]) => [city, `${pct}%`]),
    theme: 'grid',
    headStyles: { fillColor: [59, 130, 246], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    margin: { top: 0, left: 20, right: 20 }
  });
  
  yPos = doc.lastAutoTable.finalY + 15;
  
  // Add Top Sectors
  yPos = addSectionTitle(doc, 'Top Sectors', yPos);
  
  autoTable(doc, {
    startY: yPos,
    head: [['Sector', 'Percentage']],
    body: analyticsData.topSectors.map(([sector, pct]) => [sector, `${pct}%`]),
    theme: 'grid',
    headStyles: { fillColor: [59, 130, 246], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    margin: { top: 0, left: 20, right: 20 }
  });
  
  yPos = doc.lastAutoTable.finalY + 15;
  
  // Add User Breakdown
  yPos = addSectionTitle(doc, 'User Breakdown', yPos);
  
  autoTable(doc, {
    startY: yPos,
    head: [['User Type', 'Percentage']],
    body: analyticsData.userBreakdown.map(([type, pct]) => [type, `${pct}%`]),
    theme: 'grid',
    headStyles: { fillColor: [59, 130, 246], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    margin: { top: 0, left: 20, right: 20 }
  });
  
  // Add footer
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(9);
    doc.setTextColor(128, 128, 128);
    doc.text(
      `Page ${i} of ${pageCount} | JobConnect Analytics Report`,
      105,
      285,
      { align: 'center' }
    );
  }
  
  doc.save('Monthly_Summary_Report.pdf');
};

// Generate User Growth Report PDF
export const generateUserGrowthPDF = () => {
  const doc = new jsPDF();
  
  addHeader(doc, 'User Growth Report');
  
  let yPos = 60;
  
  // Add overview
  yPos = addSectionTitle(doc, 'Registration Overview', yPos);
  
  const overviewData = [
    ['Total Users', '100'],
    ['New Registrations (This Month)', '24'],
    ['Growth Rate', '+24%'],
    ['Active Users', '98']
  ];
  
  autoTable(doc, {
    startY: yPos,
    head: [['Metric', 'Value']],
    body: overviewData,
    theme: 'grid',
    headStyles: { fillColor: [59, 130, 246], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    margin: { top: 0, left: 20, right: 20 }
  });
  
  yPos = doc.lastAutoTable.finalY + 15;
  
  // Add User Breakdown
  yPos = addSectionTitle(doc, 'User Demographics', yPos);
  
  autoTable(doc, {
    startY: yPos,
    head: [['User Type', 'Percentage', 'Count']],
    body: analyticsData.userBreakdown.map(([type, pct]) => [type, `${pct}%`, pct]),
    theme: 'grid',
    headStyles: { fillColor: [59, 130, 246], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    margin: { top: 0, left: 20, right: 20 }
  });
  
  yPos = doc.lastAutoTable.finalY + 15;
  
  // Add Top Cities
  yPos = addSectionTitle(doc, 'Geographic Distribution', yPos);
  
  autoTable(doc, {
    startY: yPos,
    head: [['City', 'Percentage']],
    body: analyticsData.topCities.map(([city, pct]) => [city, `${pct}%`]),
    theme: 'grid',
    headStyles: { fillColor: [59, 130, 246], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    margin: { top: 0, left: 20, right: 20 }
  });
  
  yPos = doc.lastAutoTable.finalY + 15;
  
  // Add Top Sectors
  yPos = addSectionTitle(doc, 'Sector Distribution', yPos);
  
  autoTable(doc, {
    startY: yPos,
    head: [['Sector', 'Percentage']],
    body: analyticsData.topSectors.map(([sector, pct]) => [sector, `${pct}%`]),
    theme: 'grid',
    headStyles: { fillColor: [59, 130, 246], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    margin: { top: 0, left: 20, right: 20 }
  });
  
  // Add footer
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(9);
    doc.setTextColor(128, 128, 128);
    doc.text(
      `Page ${i} of ${pageCount} | JobConnect User Growth Report`,
      105,
      285,
      { align: 'center' }
    );
  }
  
  doc.save('User_Growth_Report.pdf');
};

// Generate Hiring Success Report PDF
export const generateHiringSuccessPDF = () => {
  const doc = new jsPDF();
  
  addHeader(doc, 'Hiring Success Report');
  
  let yPos = 60;
  
  // Add hiring metrics
  yPos = addSectionTitle(doc, 'Hiring Metrics', yPos);
  
  const hiringData = [
    ['Successful Hires', '340'],
    ['Hiring Rate', '68%'],
    ['Avg Time to Hire', '12 days'],
    ['Company Satisfaction', '4.7/5'],
    ['Student Satisfaction', '4.9/5']
  ];
  
  autoTable(doc, {
    startY: yPos,
    head: [['Metric', 'Value']],
    body: hiringData,
    theme: 'grid',
    headStyles: { fillColor: [59, 130, 246], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    margin: { top: 0, left: 20, right: 20 }
  });
  
  yPos = doc.lastAutoTable.finalY + 15;
  
  // Add Top Sectors
  yPos = addSectionTitle(doc, 'Hiring by Sector', yPos);
  
  autoTable(doc, {
    startY: yPos,
    head: [['Sector', 'Percentage', 'Hires']],
    body: analyticsData.topSectors.map(([sector, pct]) => [sector, `${pct}%`, Math.round(pct * 3.4)]),
    theme: 'grid',
    headStyles: { fillColor: [59, 130, 246], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    margin: { top: 0, left: 20, right: 20 }
  });
  
  yPos = doc.lastAutoTable.finalY + 15;
  
  // Add Top Cities
  yPos = addSectionTitle(doc, 'Hiring by City', yPos);
  
  autoTable(doc, {
    startY: yPos,
    head: [['City', 'Percentage', 'Hires']],
    body: analyticsData.topCities.map(([city, pct]) => [city, `${pct}%`, Math.round(pct * 3.4)]),
    theme: 'grid',
    headStyles: { fillColor: [59, 130, 246], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    margin: { top: 0, left: 20, right: 20 }
  });
  
  yPos = doc.lastAutoTable.finalY + 15;
  
  // Add Platform Score
  yPos = addSectionTitle(doc, 'Platform Performance', yPos);
  
  const performanceData = [
    ['Platform Score', analyticsData.platformScore.value, analyticsData.platformScore.delta],
    ['Total Reviews', '1,240'],
    ['Response Rate', '92%'],
    ['Placement Success Rate', '68%']
  ];
  
  autoTable(doc, {
    startY: yPos,
    head: [['Metric', 'Value', 'Notes']],
    body: performanceData,
    theme: 'grid',
    headStyles: { fillColor: [59, 130, 246], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    margin: { top: 0, left: 20, right: 20 }
  });
  
  // Add footer
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(9);
    doc.setTextColor(128, 128, 128);
    doc.text(
      `Page ${i} of ${pageCount} | JobConnect Hiring Success Report`,
      105,
      285,
      { align: 'center' }
    );
  }
  
  doc.save('Hiring_Success_Report.pdf');
};
