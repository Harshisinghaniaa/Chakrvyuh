export const chartData = {
    trends: [
        { name: 'Jan 1', transactions: 1200, fraud: 100 },
        { name: 'Jan 2', transactions: 1100, fraud: 120 },
        { name: 'Jan 3', transactions: 1400, fraud: 90 },
        { name: 'Jan 4', transactions: 1300, fraud: 150 },
        { name: 'Jan 5', transactions: 1500, fraud: 110 },
        { name: 'Jan 6', transactions: 1450, fraud: 130 },
        { name: 'Jan 7', transactions: 1600, fraud: 100 },
    ],
    accuracy: [
        { name: 'Jan 1', accuracy: 95.5 },
        { name: 'Jan 2', accuracy: 96.2 },
        { name: 'Jan 3', accuracy: 95.8 },
        { name: 'Jan 4', accuracy: 97.1 },
        { name: 'Jan 5', accuracy: 96.5 },
        { name: 'Jan 6', accuracy: 94.9 },
        { name: 'Jan 7', accuracy: 96.8 },
    ],
    suspiciousVsNormal: [
        { name: 'Mon', normal: 1500, suspicious: 120 },
        { name: 'Tue', normal: 1400, suspicious: 160 },
        { name: 'Wed', normal: 1600, suspicious: 100 },
        { name: 'Thu', normal: 1700, suspicious: 180 },
        { name: 'Fri', normal: 1800, suspicious: 210 },
        { name: 'Sat', normal: 1300, suspicious: 90 },
        { name: 'Sun', normal: 1200, suspicious: 80 },
    ],
    fraudPatterns: [
        { name: 'Week 1', phishing: 40, upi_mule: 25, qr_spoof: 15 },
        { name: 'Week 2', phishing: 55, upi_mule: 30, qr_spoof: 20 },
        { name: 'Week 3', phishing: 45, upi_mule: 28, qr_spoof: 22 },
        { name: 'Week 4', phishing: 60, upi_mule: 35, qr_spoof: 25 },
    ],
    riskDistribution: [
        { name: 'Low', value: 45 },
        { name: 'Medium', value: 30 },
        { name: 'High', value: 18 },
        { name: 'Critical', value: 7 },
    ]
};

export const transactions = [
    { id: 'TXN001', userId: 'USER123', amount: 50000, mode: 'UPI ID', location: 'Mumbai, MH', riskScore: 85, status: 'Flagged', timestamp: '2025-01-15 14:30' },
    { id: 'TXN002', userId: 'USER456', amount: 1200, mode: 'QR Code', location: 'Delhi, DL', riskScore: 25, status: 'Safe', timestamp: '2025-01-15 14:10' },
    { id: 'TXN003', userId: 'USER789', amount: 75000, mode: 'Phone Number', location: 'Bangalore, KA', riskScore: 92, status: 'Flagged', timestamp: '2025-01-15 14:05' },
    { id: 'TXN004', userId: 'USER321', amount: 2500, mode: 'QR Code', location: 'Chennai, TN', riskScore: 45, status: 'Under Review', timestamp: '2025-01-15 13:50' },
    { id: 'TXN005', userId: 'USER555', amount: 98000, mode: 'UPI ID', location: 'Pune, MH', riskScore: 98, status: 'Flagged', timestamp: '2025-01-15 13:45' },
];

export const quantumAlerts = [
    { id: 'ALERT-001', title: 'High-Risk Transfer Blocked', description: 'Quantum channel verified anomaly in UPI flow; transfer halted.', timestamp: '2m ago' },
    { id: 'ALERT-002', title: 'Mule Account Cluster Detected', description: 'Graph analysis flagged 8 linked accounts with abnormal inflows.', timestamp: '9m ago' },
    { id: 'ALERT-003', title: 'QR Spoofing Attempt', description: 'Deep image hash mismatch for merchant QR; user warned.', timestamp: '18m ago' },
    { id: 'ALERT-004', title: 'SIM Swap Risk', description: 'Carrier event correlation suggests SIM swap within 24h window.', timestamp: '1h ago' },
];