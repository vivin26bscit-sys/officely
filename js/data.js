/* Officely — Module Registry & Rich Seeded E-Governance Dataset */
(function (O) {
  O.MODULES = [
    // Overview
    { id: 'dashboard', num: '00', group: 'Command Center', title: 'Executive Overview', short: 'Executive Overview', icon: 'dashboard', desc: 'Unified live dashboard across all 25 government office and citizen service systems.' },

    // Core Governance & Directories (1-5)
    { id: 'office-directory', num: '01', group: 'Directories & Info', title: 'Government Office Directory Management System', short: 'Office Directory', icon: 'building', desc: 'Master registry of collectorates, taluk offices, municipal bodies, RTOs, and sub-registrars.' },
    { id: 'service-portal', num: '02', group: 'Directories & Info', title: 'Online Government Service Information Portal', short: 'Service Info Portal', icon: 'info', desc: 'Complete catalog of citizen services with eligibility, fees, SLAs, and required documents.' },
    { id: 'office-finder', num: '12', group: 'Directories & Info', title: 'Government Office Location Finder', short: 'Office Locator Map', icon: 'mapPin', desc: 'Interactive district map with pin filtering, open-now status, and nearest office lookup.' },
    { id: 'employee-directory', num: '09', group: 'Directories & Info', title: 'Government Employee Directory', short: 'Employee Directory', icon: 'users', desc: 'Searchable directory of public officials, designations, departments, and duty availability.' },
    { id: 'hospital-directory', num: '19', group: 'Directories & Info', title: 'Government Hospital Directory', short: 'Hospital Directory', icon: 'hospital', desc: 'Public hospitals, CHCs, and PHCs with live bed availability, emergency numbers, and blood stock.' },

    // Grievances, Requests & Feedback (6-9)
    { id: 'grievance-registration', num: '03', group: 'Citizen Helpdesk', title: 'Public Grievance Registration System', short: 'Grievance Registration', icon: 'megaphone', desc: 'File public grievances with department routing, priority tagging, and auto ticket generation.' },
    { id: 'complaint-tracking', num: '07', group: 'Citizen Helpdesk', title: 'Public Complaint Tracking Application', short: 'Complaint Tracker', icon: 'radar', desc: 'Track complaint lifecycle with visual milestones, escalation controls, and follow-up remarks.' },
    { id: 'service-requests', num: '11', group: 'Citizen Helpdesk', title: 'Public Service Request Management', short: 'Service Requests', icon: 'wrench', desc: 'Civic & municipal maintenance requests for streetlights, roads, drainage, and sanitation.' },
    { id: 'feedback-system', num: '20', group: 'Citizen Helpdesk', title: 'Public Feedback Collection System', short: 'Feedback & Ratings', icon: 'star', desc: 'Citizen satisfaction ratings, sentiment tags, analytics breakdown, and officer responses.' },

    // Certificates, Licences & Verification (10-14)
    { id: 'certificate-applications', num: '04', group: 'Certificates & Identity', title: 'Digital Certificate Application System', short: 'Digital Certificates', icon: 'award', desc: 'Apply, approve, and print Income, Community, Residence, Nativity, and Senior Citizen certificates.' },
    { id: 'document-verification', num: '08', group: 'Certificates & Identity', title: 'Digital Document Verification System', short: 'Document Verification', icon: 'shieldCheck', desc: 'Cross-module authenticity verification engine for certificates, deeds, licences, and records.' },
    { id: 'birth-certificate', num: '13', group: 'Certificates & Identity', title: 'Digital Birth Certificate Management', short: 'Birth Certificates', icon: 'baby', desc: 'Birth registration ledger, copy/correction requests, and printable official birth certificates.' },
    { id: 'ration-card', num: '14', group: 'Certificates & Identity', title: 'Online Ration Card Service Portal', short: 'Ration Card Portal', icon: 'card', desc: 'Family ration cards, monthly PDS grain entitlements, member updates, and new card applications.' },
    { id: 'driving-licence', num: '18', group: 'Certificates & Identity', title: 'Online Driving Licence Application', short: 'Driving Licence', icon: 'car', desc: 'Learner & Permanent DL applications, vehicle class selection, test slots, and printable DL.' },

    // Payments, Taxes & Appointments (15-17)
    { id: 'appointment-booking', num: '06', group: 'Bookings & Payments', title: 'Online Appointment Booking for Government Offices', short: 'Appointment Booking', icon: 'calendar', desc: 'Slot-based office appointments with live capacity, queue token passes, and check-in tracking.' },
    { id: 'tax-payment', num: '10', group: 'Bookings & Payments', title: 'Online Tax Payment Management System', short: 'Tax Payments', icon: 'wallet', desc: 'Unified tax billing for Property, Professional, Trade Licence, and Road taxes with receipts.' },
    { id: 'water-tax', num: '21', group: 'Bookings & Payments', title: 'Online Water Tax Payment Portal', short: 'Water Tax Portal', icon: 'droplet', desc: 'Metered water billing, consumption trend charts, slab calculator, and instant receipt generation.' },

    // Land & Property Records (18-19)
    { id: 'land-records', num: '17', group: 'Land & Property', title: 'Digital Land Record Management', short: 'Land Records', icon: 'map', desc: 'Survey/Patta/Khata records, encumbrance checks, mutation requests, and printable extracts.' },
    { id: 'property-records', num: '22', group: 'Land & Property', title: 'Digital Property Record System', short: 'Property Records', icon: 'home', desc: 'Urban property holdings, ownership chain, guideline valuation, and title transfer requests.' },

    // Welfare, Pensions, Jobs & Scholarships (20-24)
    { id: 'scheme-tracker', num: '05', group: 'Welfare & Opportunities', title: 'Government Scheme Information Tracker', short: 'Scheme Tracker', icon: 'layers', desc: 'Central & state schemes with interactive eligibility checker, deadlines, and bookmarks.' },
    { id: 'pension-tracker', num: '15', group: 'Welfare & Opportunities', title: 'Government Pension Status Tracker', short: 'Pension Tracker', icon: 'clock', desc: 'Track PPO/pension disbursements, digital life certificate (DLC) status, and renewal alerts.' },
    { id: 'welfare-management', num: '16', group: 'Welfare & Opportunities', title: 'Public Welfare Scheme Management', short: 'Welfare Management', icon: 'heartHand', desc: 'Beneficiary enrollment, DBT disbursement queue, and budget utilization monitoring.' },
    { id: 'job-notifications', num: '23', group: 'Welfare & Opportunities', title: 'Government Job Notification Portal', short: 'Job Notifications', icon: 'briefcase', desc: 'Active public sector recruitment notifications, eligibility filters, and online job applications.' },
    { id: 'scholarship-tracker', num: '24', group: 'Welfare & Opportunities', title: 'Online Scholarship Application Tracker', short: 'Scholarship Tracker', icon: 'gradCap', desc: 'Track pre/post-matric, merit, and technical scholarship applications through DBT approval.' },

    // Smart Office Command (25)
    { id: 'smart-office', num: '25', group: 'Smart Administration', title: 'Smart Government Office Management System', short: 'Smart Office Suite', icon: 'cpu', desc: 'Live queue tokens, staff attendance, paperless e-file dispatch tracker, and room bookings.' }
  ];

  O.MODULE_MAP = {};
  O.MODULES.forEach((m) => { O.MODULE_MAP[m.id] = m; });

  O.seedData = function () {
    return {
      role: 'citizen',
      offices: [
        { id: 'OFF-101', name: 'District Collectorate Complex', type: 'Collectorate', zone: 'Central', pincode: '641018', head: 'Dr. Anitha Raman, IAS', phone: '0422-2301100', email: 'collectorate@officely.gov', hours: '10:00 AM - 5:45 PM', openDays: 'Mon - Fri', address: 'State Bank Road, Town Hall, Central Zone', services: ['Revenue Certificates', 'Grievance Redressal', 'Land Patta', 'Pension Approval'], counters: 14, x: 46, y: 42 },
        { id: 'OFF-102', name: 'North Taluk Office', type: 'Taluk Office', zone: 'North', pincode: '641006', head: 'S. Karthikeyan, Tahsildar', phone: '0422-2432210', email: 'northtaluk@officely.gov', hours: '10:00 AM - 5:30 PM', openDays: 'Mon - Fri', address: 'Mettupalayam Main Rd, North Zone', services: ['Income Certificate', 'Community Certificate', 'Birth Records', 'Land Mutation'], counters: 8, x: 34, y: 19 },
        { id: 'OFF-103', name: 'City Municipal Corporation HQ', type: 'Municipal', zone: 'Central', pincode: '641001', head: 'M. Prakash, IAS', phone: '0422-2390261', email: 'corp@officely.gov', hours: '9:30 AM - 5:30 PM', openDays: 'Mon - Sat', address: 'Big Bazaar Street, Central Zone', services: ['Property Tax', 'Water Tax', 'Birth Certificate', 'Streetlight Repair'], counters: 18, x: 58, y: 54 },
        { id: 'OFF-104', name: 'Regional Transport Office (East)', type: 'RTO', zone: 'East', pincode: '641014', head: 'R. Vijayakumar, RTO', phone: '0422-2574018', email: 'rto.east@officely.gov', hours: '10:00 AM - 5:00 PM', openDays: 'Mon - Sat', address: 'Peelamedu Industrial Rd, East Zone', services: ['Learner Licence', 'Driving Licence', 'RC Renewal', 'Road Tax'], counters: 10, x: 76, y: 36 },
        { id: 'OFF-105', name: 'Sub-Registrar Office (West)', type: 'Sub-Registrar', zone: 'West', pincode: '641002', head: 'L. Meenakshi, SR', phone: '0422-2478812', email: 'sro.west@officely.gov', hours: '10:00 AM - 5:30 PM', openDays: 'Mon - Fri', address: 'R.S. Puram West Avenue, West Zone', services: ['Sale Deed Registration', 'Encumbrance Certificate', 'Property Extract'], counters: 6, x: 20, y: 48 },
        { id: 'OFF-106', name: 'Civil Supplies & Ration Office', type: 'Civil Supplies', zone: 'South', pincode: '641023', head: 'P. Senthamarai, DSO', phone: '0422-2411904', email: 'pds.south@officely.gov', hours: '10:00 AM - 5:30 PM', openDays: 'Mon - Fri', address: 'Podanur High Rd, South Zone', services: ['New Ration Card', 'Member Addition', 'PDS Complaints'], counters: 7, x: 52, y: 78 },
        { id: 'OFF-107', name: 'District Treasury & Pension Hub', type: 'Treasury', zone: 'Central', pincode: '641018', head: 'K. Natarajan, DTO', phone: '0422-2305540', email: 'treasury@officely.gov', hours: '10:00 AM - 4:30 PM', openDays: 'Mon - Fri', address: 'Arts College Rd, Central Zone', services: ['Pension Disbursement', 'Life Certificate', 'Scholarship DBT'], counters: 9, x: 40, y: 63 },
        { id: 'OFF-108', name: 'South Taluk e-Sevai Centre', type: 'e-Sevai', zone: 'South', pincode: '641024', head: 'D. Revathi, Manager', phone: '0422-2678102', email: 'esevai.south@officely.gov', hours: '9:00 AM - 6:00 PM', openDays: 'Mon - Sat', address: 'Sundarapuram Main Rd, South Zone', services: ['All Digital Certificates', 'Utility Bill Payment', 'Scheme Applications'], counters: 12, x: 70, y: 72 }
      ],

      services: [
        { id: 'SRV-01', name: 'Income Certificate Issuance', dept: 'Revenue', fee: 60, slaDays: 7, mode: 'Online + e-Sevai', targetRoute: 'certificate-applications', eligibility: 'Resident with annual family income proof', docs: ['Aadhaar Card', 'Ration Card', 'Salary Slip / Self Declaration', 'Passport Photo'] },
        { id: 'SRV-02', name: 'Birth Certificate Digital Copy', dept: 'Municipal', fee: 20, slaDays: 3, mode: 'Fully Online', targetRoute: 'birth-certificate', eligibility: 'Registered birth within municipal limits', docs: ['Hospital Discharge Summary', 'Parent ID Proof', 'Marriage Proof (if applicable)'] },
        { id: 'SRV-03', name: 'Permanent Driving Licence (LMV/MCWG)', dept: 'Transport', fee: 700, slaDays: 14, mode: 'Online + Track Test', targetRoute: 'driving-licence', eligibility: 'Age 18+, holding valid Learner Licence for 30+ days', docs: ['Learner Licence', 'Age & Address Proof', 'Form 1A Medical Certificate', 'Photo & Signature'] },
        { id: 'SRV-04', name: 'Property Tax Online Assessment & Pay', dept: 'Municipal', fee: 0, slaDays: 1, mode: 'Instant Online', targetRoute: 'tax-payment', eligibility: 'Property owner with valid Assessment ID', docs: ['Assessment Number', 'Previous Receipt (optional)'] },
        { id: 'SRV-05', name: 'Land Patta / Chitta Extract', dept: 'Land Revenue', fee: 40, slaDays: 5, mode: 'Fully Online', targetRoute: 'land-records', eligibility: 'Registered landowner or legal heir', docs: ['Survey Number', 'Sale Deed Copy', 'Aadhaar Verification'] },
        { id: 'SRV-06', name: 'New Smart Ration Card (PDS)', dept: 'Civil Supplies', fee: 0, slaDays: 15, mode: 'Online + Verification', targetRoute: 'ration-card', eligibility: 'Household not enrolled on any existing ration card', docs: ['Address Proof', 'Family Aadhaar IDs', 'Gas Connection Bill', 'Head of Family Photo'] },
        { id: 'SRV-07', name: 'Public Grievance & Escalation Filing', dept: 'Collectorate', fee: 0, slaDays: 10, mode: 'Fully Online', targetRoute: 'grievance-registration', eligibility: 'Any citizen, resident, or institution', docs: ['Incident Description', 'Location Details', 'Supporting Photo (optional)'] },
        { id: 'SRV-08', name: 'Metered Water Tax & New Connection', dept: 'Water Board', fee: 0, slaDays: 1, mode: 'Instant Online', targetRoute: 'water-tax', eligibility: 'Registered municipal water consumer', docs: ['Consumer ID', 'Property Tax Receipt (for new tap)'] },
        { id: 'SRV-09', name: 'Digital Life Certificate (Pension DLC)', dept: 'Treasury', fee: 0, slaDays: 2, mode: 'Online + Biometric', targetRoute: 'pension-tracker', eligibility: 'Active Central/State pensioner with PPO number', docs: ['PPO Number', 'Aadhaar ID', 'Registered Mobile'] },
        { id: 'SRV-10', name: 'Post-Matric Scholarship Application', dept: 'Education', fee: 0, slaDays: 30, mode: 'Fully Online', targetRoute: 'scholarship-tracker', eligibility: 'Students meeting income & merit criteria', docs: ['Bonafide Certificate', 'Income Certificate', 'Previous Marksheet', 'Bank Passbook'] }
      ],

      grievances: [
        { id: 'GRV-2026-1041', citizen: 'Ramesh Kumar', phone: '9842100112', dept: 'Municipal', category: 'Water Supply', priority: 'High', status: 'In Progress', office: 'City Municipal Corporation HQ', location: 'Ward 14, Gandhipuram', subject: 'Irregular drinking water supply for 5 days', description: 'Low pressure and missed supply cycle in 3rd cross street affecting 40+ households.', date: '2026-12-22', assignedTo: 'Er. K. Suresh', eta: '2026-12-31', rating: null, timeline: [
          { stage: 'Registered', at: '2026-12-22 09:40', note: 'Ticket generated online via portal.' },
          { stage: 'Assigned', at: '2026-12-22 14:15', note: 'Routed to Water Supply Wing, Zone 2.' },
          { stage: 'Field Inspection', at: '2026-12-25 11:20', note: 'Valve block detected near feeder junction.' }
        ]},
        { id: 'GRV-2026-1042', citizen: 'Priya Dharshini', phone: '9894012233', dept: 'Revenue', category: 'Certificate Delay', priority: 'Medium', status: 'Registered', office: 'North Taluk Office', location: 'Saravanampatti', subject: 'Community certificate pending past SLA', description: 'Application CERT-2026-8802 crossed 7 working days without officer remark.', date: '2026-12-26', assignedTo: 'Unassigned', eta: '2027-01-03', rating: null, timeline: [
          { stage: 'Registered', at: '2026-12-26 16:05', note: 'Awaiting tahsildar queue assignment.' }
        ]},
        { id: 'GRV-2026-1043', citizen: 'Senthil Nathan', phone: '9443209988', dept: 'Transport', category: 'Service Quality', priority: 'Low', status: 'Resolved', office: 'Regional Transport Office (East)', location: 'Peelamedu Test Track', subject: 'Display board malfunction at counter 4', description: 'Token display screen was off during morning slot causing confusion.', date: '2026-12-14', assignedTo: 'R. Vijayakumar, RTO', eta: '2026-12-18', rating: 5, timeline: [
          { stage: 'Registered', at: '2026-12-14 10:12', note: 'Filed via citizen mobile web.' },
          { stage: 'Assigned', at: '2026-12-14 12:00', note: 'Sent to IT Maintenance Cell.' },
          { stage: 'Action Taken', at: '2026-12-16 15:40', note: 'HDMI controller replaced and tested.' },
          { stage: 'Resolved', at: '2026-12-17 11:00', note: 'Confirmed operational by citizen.' }
        ]},
        { id: 'GRV-2026-1044', citizen: 'Fathima Beevi', phone: '9789004411', dept: 'Civil Supplies', category: 'Ration Distribution', priority: 'High', status: 'Escalated', office: 'Civil Supplies & Ration Office', location: 'Ukkadam Depot #12', subject: 'Biometric PoS scanner offline at PDS shop', description: 'Seniors unable to draw monthly rice and sugar quota for three consecutive mornings.', date: '2026-12-19', assignedTo: 'P. Senthamarai, DSO', eta: '2026-12-30', rating: null, timeline: [
          { stage: 'Registered', at: '2026-12-19 08:50', note: 'Priority flag raised.' },
          { stage: 'Assigned', at: '2026-12-19 11:10', note: 'Assigned to Taluk Supply Officer.' },
          { stage: 'Field Inspection', at: '2026-12-23 10:00', note: 'Spare SIM & scanner requested; escalated to DSO.' }
        ]}
      ],

      certificates: [
        { id: 'CERT-2026-8801', type: 'Income Certificate', applicant: 'Arjun Subramanian', parent: 'M. Subramanian', income: 180000, purpose: 'College Scholarship', office: 'North Taluk Office', date: '2026-12-10', validUntil: '2027-12-09', status: 'Issued', hash: 'SHA256-9F4A-22C8-E1B7', verifier: 'S. Karthikeyan, Tahsildar' },
        { id: 'CERT-2026-8802', type: 'Community Certificate', applicant: 'Priya Dharshini', parent: 'R. Murugan', income: 240000, purpose: 'State Recruitment', office: 'North Taluk Office', date: '2026-12-18', validUntil: 'Lifetime', status: 'Under Review', hash: 'PENDING-8802', verifier: 'Pending' },
        { id: 'CERT-2026-8803', type: 'Residence / Domicile Certificate', applicant: 'Kavitha Nair', parent: 'V. Nair', income: 420000, purpose: 'Passport Verification', office: 'District Collectorate Complex', date: '2026-12-20', validUntil: '2029-12-19', status: 'Verified', hash: 'SHA256-4C19-7B82-0D33', verifier: 'Dr. Anitha Raman, IAS' },
        { id: 'CERT-2026-8804', type: 'Senior Citizen Certificate', applicant: 'Gopalakrishnan V.', parent: 'Venkataraman', income: 120000, purpose: 'Concession & Welfare', office: 'South Taluk e-Sevai Centre', date: '2026-12-27', validUntil: 'Lifetime', status: 'Submitted', hash: 'PENDING-8804', verifier: 'Pending' },
        { id: 'CERT-2026-8805', type: 'Nativity Certificate', applicant: 'Deepak Raj', parent: 'S. Rajendran', income: 310000, purpose: 'Higher Education', office: 'North Taluk Office', date: '2026-12-04', validUntil: 'Lifetime', status: 'Issued', hash: 'SHA256-71AA-55D9-3E40', verifier: 'S. Karthikeyan, Tahsildar' }
      ],

      schemes: [
        { id: 'SCH-01', name: 'PM-KISAN Samman Nidhi', level: 'Central', category: 'Agriculture', benefit: '₹6,000 / year DBT', maxIncome: 500000, minAge: 18, maxAge: 90, occupation: 'Farmer', deadline: '2027-03-31', status: 'Open', saved: true, applicants: 14820, summary: 'Direct income support of ₹2,000 every 4 months to eligible landholding farmer families.' },
        { id: 'SCH-02', name: 'State Post-Matric Merit Scholarship', level: 'State', category: 'Education', benefit: 'Up to ₹35,000 / year', maxIncome: 250000, minAge: 15, maxAge: 30, occupation: 'Student', deadline: '2027-02-15', status: 'Open', saved: true, applicants: 9410, summary: 'Tuition reimbursement and maintenance allowance for college students from low-income families.' },
        { id: 'SCH-03', name: 'Pradhan Mantri Awas Yojana (Urban)', level: 'Central', category: 'Housing', benefit: 'Up to ₹2.67L Subsidy', maxIncome: 600000, minAge: 21, maxAge: 70, occupation: 'Any', deadline: '2027-06-30', status: 'Open', saved: false, applicants: 6205, summary: 'Interest subsidy and grant for first-time affordable home buyers and pucca house construction.' },
        { id: 'SCH-04', name: 'Senior Citizen Dignity Pension', level: 'State', category: 'Social Welfare', benefit: '₹1,500 / month', maxIncome: 150000, minAge: 60, maxAge: 110, occupation: 'Senior', deadline: 'Rolling', status: 'Open', saved: false, applicants: 18340, summary: 'Monthly pension credited via Direct Benefit Transfer for citizens aged 60 and above.' },
        { id: 'SCH-05', name: 'Women Entrepreneur Micro-Credit Grant', level: 'State', category: 'Employment', benefit: '₹50,000 + 4% Loan', maxIncome: 400000, minAge: 18, maxAge: 55, occupation: 'Self-Employed', deadline: '2027-01-31', status: 'Closing Soon', saved: true, applicants: 4120, summary: 'Seed capital grant and subsidized credit for women-led micro enterprises and SHGs.' },
        { id: 'SCH-06', name: 'Ayushman Digital Health Cover', level: 'Central', category: 'Healthcare', benefit: '₹5,00,000 / family', maxIncome: 300000, minAge: 0, maxAge: 110, occupation: 'Any', deadline: 'Rolling', status: 'Open', saved: false, applicants: 29450, summary: 'Cashless secondary and tertiary hospitalization coverage across empanelled public & private hospitals.' }
      ],

      appointments: [
        { id: 'APT-2026-301', token: 'A-104', citizen: 'Meera Krishnan', phone: '9842211009', office: 'District Collectorate Complex', service: 'Land Patta Hearing', date: '2026-12-30', slot: '10:30 AM', status: 'Checked In' },
        { id: 'APT-2026-302', token: 'R-208', citizen: 'Vikram Sundar', phone: '9442009911', office: 'Regional Transport Office (East)', service: 'Driving Track Test', date: '2026-12-30', slot: '11:00 AM', status: 'Confirmed' },
        { id: 'APT-2026-303', token: 'M-042', citizen: 'Nandhini P.', phone: '9788123456', office: 'City Municipal Corporation HQ', service: 'Property Tax Assessment', date: '2026-12-31', slot: '02:00 PM', status: 'Confirmed' },
        { id: 'APT-2026-304', token: 'T-019', citizen: 'Suresh Babu', phone: '9003112244', office: 'North Taluk Office', service: 'Community Certificate Verification', date: '2026-12-29', slot: '03:00 PM', status: 'Completed' }
      ],

      employees: [
        { id: 'EMP-001', name: 'Dr. Anitha Raman', designation: 'District Collector', dept: 'Administration', office: 'District Collectorate Complex', phone: '0422-2301101', ext: '101', email: 'collector@officely.gov', status: 'On Duty' },
        { id: 'EMP-002', name: 'S. Karthikeyan', designation: 'Tahsildar', dept: 'Revenue', office: 'North Taluk Office', phone: '0422-2432211', ext: '204', email: 'tahsildar.north@officely.gov', status: 'On Duty' },
        { id: 'EMP-003', name: 'M. Prakash', designation: 'Municipal Commissioner', dept: 'Municipal', office: 'City Municipal Corporation HQ', phone: '0422-2390262', ext: '100', email: 'commr@officely.gov', status: 'In Meeting' },
        { id: 'EMP-004', name: 'R. Vijayakumar', designation: 'Regional Transport Officer', dept: 'Transport', office: 'Regional Transport Office (East)', phone: '0422-2574019', ext: '312', email: 'rto.east@officely.gov', status: 'On Duty' },
        { id: 'EMP-005', name: 'L. Meenakshi', designation: 'Sub-Registrar Grade I', dept: 'Registration', office: 'Sub-Registrar Office (West)', phone: '0422-2478813', ext: '410', email: 'sro.west@officely.gov', status: 'On Field' },
        { id: 'EMP-006', name: 'P. Senthamarai', designation: 'District Supply Officer', dept: 'Civil Supplies', office: 'Civil Supplies & Ration Office', phone: '0422-2411905', ext: '118', email: 'dso@officely.gov', status: 'On Duty' },
        { id: 'EMP-007', name: 'K. Natarajan', designation: 'District Treasury Officer', dept: 'Treasury', office: 'District Treasury & Pension Hub', phone: '0422-2305541', ext: '220', email: 'dto@officely.gov', status: 'On Duty' },
        { id: 'EMP-008', name: 'Er. K. Suresh', designation: 'Assistant Engineer (Water)', dept: 'Water Board', office: 'City Municipal Corporation HQ', phone: '0422-2390299', ext: '514', email: 'ae.water@officely.gov', status: 'On Field' },
        { id: 'EMP-009', name: 'Dr. Malathy S.', designation: 'Chief Medical Officer', dept: 'Health', office: 'Government District Hospital', phone: '0422-2301393', ext: '105', email: 'cmo@officely.gov', status: 'On Duty' }
      ],

      taxes: [
        { id: 'TAX-2026-501', assessmentId: 'ASM-44821', taxpayer: 'Venkatesh Iyer', type: 'Property Tax', period: 'FY 2026-27 (H2)', amount: 4850, penalty: 0, dueDate: '2027-01-15', status: 'Pending', paidOn: null, mode: null },
        { id: 'TAX-2026-502', assessmentId: 'ASM-33109', taxpayer: 'Lakshmi Traders Pvt Ltd', type: 'Trade Licence Fee', period: 'FY 2026-27', amount: 12000, penalty: 600, dueDate: '2026-12-10', status: 'Overdue', paidOn: null, mode: null },
        { id: 'TAX-2026-503', assessmentId: 'ASM-77214', taxpayer: 'Arjun Subramanian', type: 'Professional Tax', period: 'FY 2026-27 (H1)', amount: 1250, penalty: 0, dueDate: '2026-09-30', status: 'Paid', paidOn: '2026-09-18', mode: 'UPI' },
        { id: 'TAX-2026-504', assessmentId: 'TN37-AX-9081', taxpayer: 'Kavitha Nair', type: 'Road Tax', period: 'Annual 2026-27', amount: 3400, penalty: 0, dueDate: '2026-11-30', status: 'Paid', paidOn: '2026-11-12', mode: 'NetBanking' },
        { id: 'TAX-2026-505', assessmentId: 'ASM-55190', taxpayer: 'Senthil Nathan', type: 'Property Tax', period: 'FY 2026-27 (H2)', amount: 6200, penalty: 0, dueDate: '2027-01-31', status: 'Pending', paidOn: null, mode: null }
      ],

      serviceRequests: [
        { id: 'PSR-2026-701', type: 'Streetlight Repair', requester: 'Ward 8 Welfare Assoc.', ward: 'Ward 8 - Race Course', location: 'Near Pillar 14, Park Lane', priority: 'High', status: 'Assigned', team: 'Electrical Squad A', date: '2026-12-27', slaHours: 24 },
        { id: 'PSR-2026-702', type: 'Road Pothole Patch', requester: 'Mohan Raj', ward: 'Ward 22 - Peelamedu', location: 'Avinashi Service Rd', priority: 'High', status: 'In Progress', team: 'Roads Team B', date: '2026-12-24', slaHours: 48 },
        { id: 'PSR-2026-703', type: 'Garbage Pickup Miss', requester: 'Nalini S.', ward: 'Ward 5 - Saibaba Colony', location: 'NSR Road 2nd Cross', priority: 'Medium', status: 'Open', team: 'Unassigned', date: '2026-12-29', slaHours: 12 },
        { id: 'PSR-2026-704', type: 'Storm Drain Desilting', requester: 'Prakash K.', ward: 'Ward 16 - Singanallur', location: 'Trichy Rd Junction', priority: 'Medium', status: 'Completed', team: 'Drainage Unit 3', date: '2026-12-19', slaHours: 72 },
        { id: 'PSR-2026-705', type: 'Tree Branch Trimming', requester: 'Revathi M.', ward: 'Ward 11 - R.S. Puram', location: 'DB Road East', priority: 'Low', status: 'Completed', team: 'Horticulture Wing', date: '2026-12-15', slaHours: 96 }
      ],

      birthCerts: [
        { id: 'BC-2026-00412', childName: 'Aarav Krishnan', gender: 'Male', dob: '2026-11-14', pob: 'Govt District Hospital, Ward 2', father: 'Krishnan S.', mother: 'Divya Krishnan', ward: 'Ward 12', status: 'Issued', regDate: '2026-11-18', hash: 'SHA256-BC41-89D0-112F' },
        { id: 'BC-2026-00413', childName: 'Iniya Murugan', gender: 'Female', dob: '2026-12-03', pob: 'Primary Health Centre, North', father: 'Murugan R.', mother: 'Selvi M.', ward: 'Ward 7', status: 'Issued', regDate: '2026-12-06', hash: 'SHA256-BC42-77A1-49C2' },
        { id: 'BC-2026-00414', childName: 'Reyansh Patel', gender: 'Male', dob: '2026-12-21', pob: 'City Maternity Centre', father: 'Kiran Patel', mother: 'Neha Patel', ward: 'Ward 19', status: 'Pending Verification', regDate: '2026-12-26', hash: 'PENDING-BC414' }
      ],

      rationCards: [
        { id: 'RC-TN-440192', holder: 'Saraswathi Balan', type: 'PHH (Priority Household)', shopCode: 'PDS-CBE-012', address: '42, Gandhi Nagar, South Zone', status: 'Active', members: ['Saraswathi Balan (Head, 54)', 'Balan K. (Spouse, 58)', 'Harish Balan (Son, 22)', 'Kaviya Balan (Daughter, 19)'], riceQuota: 20, riceDrawn: 15, sugarQuota: 2, sugarDrawn: 2, oilQuota: 2, oilDrawn: 1, wheatQuota: 5, wheatDrawn: 0 },
        { id: 'RC-TN-440208', holder: 'Abdul Kareem', type: 'AAY (Antyodaya Anna)', shopCode: 'PDS-CBE-019', address: '18, Mill Road, Ukkadam', status: 'Active', members: ['Abdul Kareem (Head, 63)', 'Zainab Begum (Spouse, 59)', 'Imran K. (Son, 29)'], riceQuota: 35, riceDrawn: 35, sugarQuota: 2, sugarDrawn: 2, oilQuota: 2, oilDrawn: 2, wheatQuota: 5, wheatDrawn: 5 },
        { id: 'RC-TN-440315', holder: 'Deepak Raj', type: 'NPHH (Non-Priority)', shopCode: 'PDS-CBE-005', address: '9, Avinashi Enclave, East Zone', status: 'Address Change Pending', members: ['Deepak Raj (Head, 34)', 'Shruthi D. (Spouse, 31)'], riceQuota: 12, riceDrawn: 0, sugarQuota: 1, sugarDrawn: 0, oilQuota: 1, oilDrawn: 0, wheatQuota: 3, wheatDrawn: 0 }
      ],

      pensions: [
        { id: 'PPO-2026-9012', name: 'Gopalakrishnan V.', type: 'Old Age Pension', monthly: 1500, bank: 'SBI •••• 4421', lastPaid: '2026-12-01', nextDue: '2027-01-01', dlcStatus: 'Verified', dlcExpiry: '2027-11-30', status: 'Active', history: [
          { month: 'Dec 2026', amount: 1500, ref: 'DBT-884120', status: 'Credited' },
          { month: 'Nov 2026', amount: 1500, ref: 'DBT-871092', status: 'Credited' },
          { month: 'Oct 2026', amount: 1500, ref: 'DBT-859340', status: 'Credited' }
        ]},
        { id: 'PPO-2026-9013', name: 'Kamala Devi', type: 'Widow Pension', monthly: 1800, bank: 'Canara •••• 7810', lastPaid: '2026-12-01', nextDue: '2027-01-01', dlcStatus: 'Due Soon', dlcExpiry: '2027-01-15', status: 'Active', history: [
          { month: 'Dec 2026', amount: 1800, ref: 'DBT-884145', status: 'Credited' },
          { month: 'Nov 2026', amount: 1800, ref: 'DBT-871110', status: 'Credited' }
        ]},
        { id: 'PPO-2026-9014', name: 'Raghavan P. (Retd. Teacher)', type: 'Retired Employee Pension', monthly: 28400, bank: 'IOB •••• 9903', lastPaid: '2026-12-02', nextDue: '2027-01-02', dlcStatus: 'Verified', dlcExpiry: '2027-10-31', status: 'Active', history: [
          { month: 'Dec 2026', amount: 28400, ref: 'TRS-551901', status: 'Credited' },
          { month: 'Nov 2026', amount: 28400, ref: 'TRS-540822', status: 'Credited' }
        ]},
        { id: 'PPO-2026-9015', name: 'Manikandan S.', type: 'Disability Pension', monthly: 2000, bank: 'Indian Bank •••• 1154', lastPaid: '2026-10-01', nextDue: '2027-01-01', dlcStatus: 'Expired', dlcExpiry: '2026-10-31', status: 'On Hold (DLC)', history: [
          { month: 'Oct 2026', amount: 2000, ref: 'DBT-859401', status: 'Credited' }
        ]}
      ],

      welfarePrograms: [
        { id: 'WLF-01', name: 'Free Laptop & Digital Literacy Drive', dept: 'Education', budget: 4500000, utilized: 3150000, targetCount: 150, enrolled: 118, status: 'Active' },
        { id: 'WLF-02', name: 'Maternal Nutrition Support Kit', dept: 'Health & Social Welfare', budget: 2800000, utilized: 2420000, targetCount: 400, enrolled: 365, status: 'Active' },
        { id: 'WLF-03', name: 'Solar Rooftop Rural Subsidy', dept: 'Energy & Housing', budget: 6000000, utilized: 2700000, targetCount: 120, enrolled: 58, status: 'Active' },
        { id: 'WLF-04', name: 'Differently-Abled Mobility Aid Grant', dept: 'Social Justice', budget: 1800000, utilized: 1620000, targetCount: 90, enrolled: 84, status: 'Near Cap' }
      ],
      welfareBeneficiaries: [
        { id: 'BEN-301', name: 'Ananya S.', program: 'Free Laptop & Digital Literacy Drive', amount: 28000, dbtStatus: 'Disbursed', date: '2026-12-10' },
        { id: 'BEN-302', name: 'Lavanya K.', program: 'Maternal Nutrition Support Kit', amount: 6000, dbtStatus: 'Queued', date: '2026-12-26' },
        { id: 'BEN-303', name: 'Murugesan T.', program: 'Solar Rooftop Rural Subsidy', amount: 45000, dbtStatus: 'Pending Approval', date: '2026-12-28' },
        { id: 'BEN-304', name: 'Saranya R.', program: 'Differently-Abled Mobility Aid Grant', amount: 18000, dbtStatus: 'Disbursed', date: '2026-12-15' }
      ],

      landRecords: [
        { id: 'LND-2026-701', surveyNo: '245/2A', pattaNo: 'PAT-8812', village: 'Kalapatti', taluk: 'North Taluk', owner: 'Sundararaj M.', area: '1.45 Acres', classification: 'Agricultural (Wet)', guidelineVal: 4200000, encumbrance: 'Clear', mutationStatus: 'Verified', hash: 'SHA256-LR70-4A21-9B10' },
        { id: 'LND-2026-702', surveyNo: '112/4B', pattaNo: 'PAT-5420', village: 'Singanallur', taluk: 'South Taluk', owner: 'Meenakshi & Co.', area: '4,800 Sq.ft', classification: 'Commercial', guidelineVal: 11500000, encumbrance: 'Mortgage Registered', mutationStatus: 'Verified', hash: 'SHA256-LR71-88F3-22C4' },
        { id: 'LND-2026-703', surveyNo: '68/1C', pattaNo: 'PAT-9034', village: 'Vadavalli', taluk: 'West Taluk', owner: 'Nagarajan K.', area: '2,400 Sq.ft', classification: 'Residential Plot', guidelineVal: 3600000, encumbrance: 'Clear', mutationStatus: 'Mutation Pending', hash: 'PENDING-LR703' }
      ],

      drivingLicences: [
        { id: 'DL-TN37-20260041', applicant: 'Karthik Raja', dob: '2001-05-14', appType: 'Permanent DL', classes: ['MCWG', 'LMV'], rto: 'Regional Transport Office (East)', testDate: '2027-01-04', testSlot: '10:00 AM', status: 'Test Scheduled', hash: 'PENDING-DL41' },
        { id: 'DL-TN37-20260012', applicant: 'Nivetha S.', dob: '1997-08-22', appType: 'Permanent DL', classes: ['LMV'], rto: 'Regional Transport Office (East)', testDate: '2026-12-08', testSlot: '11:30 AM', status: 'Issued', hash: 'SHA256-DL12-3D99-66AA' },
        { id: 'DL-TN37-20260058', applicant: 'Aravind Kumar', dob: '2006-02-19', appType: 'Learner Licence (LL)', classes: ['MCWG'], rto: 'Regional Transport Office (East)', testDate: '2027-01-02', testSlot: '02:00 PM', status: 'Under Verification', hash: 'PENDING-DL58' }
      ],

      hospitals: [
        { id: 'HSP-01', name: 'Government District Medical College Hospital', type: 'Tertiary Hospital', zone: 'Central', phone: '0422-2301393', ambulance: '108 / 0422-2301111', specialties: ['Emergency', 'Cardiology', 'Trauma', 'Pediatrics', 'Neurology'], generalBeds: 42, icuBeds: 6, maternityBeds: 14, emergencyBeds: 9, blood: { 'O+': 28, 'A+': 19, 'B+': 22, 'AB+': 8, 'O-': 5 } },
        { id: 'HSP-02', name: 'North Taluk Community Health Centre (CHC)', type: 'CHC', zone: 'North', phone: '0422-2433900', ambulance: '108', specialties: ['General Medicine', 'Maternity', 'Immunization', 'Dental'], generalBeds: 16, icuBeds: 2, maternityBeds: 8, emergencyBeds: 4, blood: { 'O+': 10, 'A+': 6, 'B+': 8, 'AB+': 2, 'O-': 1 } },
        { id: 'HSP-03', name: 'Singanallur Urban Primary Health Centre', type: 'PHC', zone: 'East', phone: '0422-2578210', ambulance: '108', specialties: ['OPD', 'Maternal Care', 'Diabetes Clinic', 'Lab'], generalBeds: 6, icuBeds: 0, maternityBeds: 3, emergencyBeds: 2, blood: { 'O+': 0, 'A+': 0, 'B+': 0, 'AB+': 0, 'O-': 0 } },
        { id: 'HSP-04', name: 'Women & Child Specialty Govt Hospital', type: 'Specialty', zone: 'West', phone: '0422-2472244', ambulance: '102 / 108', specialties: ['Obstetrics', 'NICU', 'Pediatrics', 'Gynecology'], generalBeds: 18, icuBeds: 5, maternityBeds: 26, emergencyBeds: 6, blood: { 'O+': 15, 'A+': 11, 'B+': 13, 'AB+': 4, 'O-': 3 } }
      ],

      feedbacks: [
        { id: 'FB-501', citizen: 'Ramesh Kumar', target: 'City Municipal Corporation HQ', service: 'Water Tax Portal', rating: 5, tags: ['Fast', 'Paperless'], comment: 'Downloaded my water bill receipt in less than 2 minutes without visiting the office.', date: '2026-12-26', reply: 'Thank you! We are glad the digital payment desk saved you a trip.' },
        { id: 'FB-502', citizen: 'Priya Dharshini', target: 'North Taluk Office', service: 'Digital Certificates', rating: 3, tags: ['Helpful Staff', 'Slow'], comment: 'Counters were courteous, but verification approval took longer than the stated 7-day SLA.', date: '2026-12-24', reply: 'Apologies for the delay. Additional verification staff have been assigned this week.' },
        { id: 'FB-503', citizen: 'Nivetha S.', target: 'Regional Transport Office (East)', service: 'Driving Licence', rating: 4, tags: ['Organized'], comment: 'Track test slot timing was accurate and digital licence PDF appeared immediately.', date: '2026-12-19', reply: '' },
        { id: 'FB-504', citizen: 'Dr. S. Balaji', target: 'Government District Medical College Hospital', service: 'Hospital Directory', rating: 5, tags: ['Accurate', 'Accessible'], comment: 'Live bed count and ambulance contact made emergency referral much faster.', date: '2026-12-16', reply: 'Appreciate your feedback. Data refreshes every shift.' }
      ],

      waterBills: [
        { id: 'WTR-2026-801', consumerId: 'WC-90412', owner: 'Venkatesh Iyer', address: '12, Race Course Rd', units: 24, prevUnits: 19, month: 'Dec 2026', amount: 420, status: 'Pending', dueDate: '2027-01-12', history: [18, 21, 20, 22, 19, 24] },
        { id: 'WTR-2026-802', consumerId: 'WC-90455', owner: 'Saraswathi Balan', address: '42, Gandhi Nagar', units: 14, prevUnits: 15, month: 'Dec 2026', amount: 180, status: 'Paid', dueDate: '2026-12-20', paidOn: '2026-12-14', history: [16, 15, 17, 14, 15, 14] },
        { id: 'WTR-2026-803', consumerId: 'WC-90501', owner: 'Metro Residency Assoc.', address: 'Avinashi Rd Block C', units: 68, prevUnits: 61, month: 'Dec 2026', amount: 1840, status: 'Overdue', dueDate: '2026-12-08', history: [58, 60, 64, 59, 61, 68] }
      ],

      properties: [
        { id: 'PRP-2026-101', holdingNo: 'HLD-14-0892', owner: 'Venkatesh Iyer', prevOwner: 'R. Subramanian (2018)', type: 'Residential House', zone: 'Central', address: '12, Race Course Rd', builtUp: '2,250 Sq.ft', plotArea: '3,100 Sq.ft', valuation: 9800000, taxStatus: 'Due (H2)', transferStatus: 'None', hash: 'SHA256-PR10-5E21-7D01' },
        { id: 'PRP-2026-102', holdingNo: 'HLD-22-0411', owner: 'Lakshmi Traders Pvt Ltd', prevOwner: 'City Dev Corp (2020)', type: 'Commercial Shop', zone: 'East', address: '88, Peelamedu Main Rd', builtUp: '1,600 Sq.ft', plotArea: '1,800 Sq.ft', valuation: 12400000, taxStatus: 'Overdue', transferStatus: 'None', hash: 'SHA256-PR11-90C4-12B8' },
        { id: 'PRP-2026-103', holdingNo: 'HLD-05-1102', owner: 'Kavitha Nair', prevOwner: 'V. Nair (2022)', type: 'Apartment Flat', zone: 'West', address: 'Flat 4B, Green Oaks', builtUp: '1,340 Sq.ft', plotArea: 'UDS 580 Sq.ft', valuation: 5600000, taxStatus: 'Paid', transferStatus: 'Transfer Requested', hash: 'SHA256-PR12-33AA-88F0' }
      ],

      jobs: [
        { id: 'JOB-2026-01', title: 'Junior Revenue Assistant', dept: 'Revenue Department', qualification: 'Any Degree', vacancies: 42, payScale: '₹20,600 – ₹75,900', location: 'District-wide', closingDate: '2027-01-25', status: 'Open', applied: false },
        { id: 'JOB-2026-02', title: 'Municipal Assistant Engineer (Civil)', dept: 'Municipal Corporation', qualification: 'B.E. / B.Tech Civil', vacancies: 14, payScale: '₹37,700 – ₹1,38,500', location: 'Central & East Zones', closingDate: '2027-01-12', status: 'Closing Soon', applied: true },
        { id: 'JOB-2026-03', title: 'e-Governance Data Entry Officer', dept: 'IT & Smart Office Cell', qualification: 'B.Sc IT / CS / BCA', vacancies: 28, payScale: '₹25,400 – ₹81,100', location: 'Taluk e-Sevai Centres', closingDate: '2027-02-05', status: 'Open', applied: false },
        { id: 'JOB-2026-04', title: 'Staff Nurse (Grade II)', dept: 'Public Health Dept', qualification: 'B.Sc Nursing / GNM', vacancies: 65, payScale: '₹29,200 – ₹92,300', location: 'Govt Hospitals & CHCs', closingDate: '2027-01-30', status: 'Open', applied: false },
        { id: 'JOB-2026-05', title: 'Motor Vehicle Inspector Gr. II', dept: 'Transport (RTO)', qualification: 'Diploma / B.E. Auto/Mech', vacancies: 8, payScale: '₹36,900 – ₹1,16,600', location: 'Regional Offices', closingDate: '2027-02-18', status: 'Open', applied: false }
      ],
      jobApplications: [
        { id: 'JAPP-901', jobId: 'JOB-2026-02', title: 'Municipal Assistant Engineer (Civil)', applicant: 'Vivin Kumar', qualification: 'B.E. Civil', email: 'vivin@example.com', date: '2026-12-22', status: 'Shortlisted' }
      ],

      scholarships: [
        { id: 'SCHOL-2026-401', student: 'Arjun Subramanian', institution: 'Govt Arts & Science College', scheme: 'Post-Matric Merit Scholarship', course: 'B.Sc Computer Science', amount: 22000, stage: 2, status: 'District Approval', date: '2026-11-28', bank: 'SBI •••• 3011' },
        { id: 'SCHOL-2026-402', student: 'Harish Balan', institution: 'CIT Polytechnic', scheme: 'Technical Diploma Support Grant', course: 'Diploma in IT', amount: 18500, stage: 3, status: 'DBT Disbursed', date: '2026-10-14', bank: 'Canara •••• 6120' },
        { id: 'SCHOL-2026-403', student: 'Shalini R.', institution: 'State Women’s College', scheme: 'Minority Higher Education Aid', course: 'B.Com', amount: 15000, stage: 1, status: 'Institution Verification', date: '2026-12-20', bank: 'IOB •••• 8823' }
      ],

      smartOffice: {
        counters: [
          { id: 'CTR-1', name: 'Revenue & Certificates', officer: 'S. Karthikeyan', currentToken: 'A-104', waiting: 6, status: 'Active' },
          { id: 'CTR-2', name: 'Tax & Utility Payments', officer: 'M. Deepa', currentToken: 'M-042', waiting: 3, status: 'Active' },
          { id: 'CTR-3', name: 'Land & Property Desk', officer: 'L. Meenakshi', currentToken: 'L-015', waiting: 4, status: 'Active' },
          { id: 'CTR-4', name: 'Welfare & Pension Cell', officer: 'K. Natarajan', currentToken: 'P-029', waiting: 2, status: 'Break' }
        ],
        eFiles: [
          { id: 'EFL-2026-88', subject: 'Smart LED Streetlight Phase-III Tender Note', from: 'Municipal Wing', to: 'Collectorate Desk', priority: 'High', status: 'Pending Sign', updated: '2 hrs ago' },
          { id: 'EFL-2026-89', subject: 'Annual Pension Life Certificate Compliance', from: 'Treasury Hub', to: 'State Audit', priority: 'Medium', status: 'In Review', updated: '5 hrs ago' },
          { id: 'EFL-2026-90', subject: 'New PHC Maternity Wing Equipment Sanction', from: 'Health Dept', to: 'Finance Desk', priority: 'High', status: 'Approved', updated: 'Yesterday' },
          { id: 'EFL-2026-91', subject: 'Ward 14 Pipeline Valve Replacement PO', from: 'Water Board', to: 'Commissioner', priority: 'High', status: 'Dispatched', updated: 'Yesterday' }
        ],
        rooms: [
          { id: 'RM-1', name: 'Collector Conference Hall A', capacity: 40, bookedBy: 'Weekly Grievance Review', slot: '11:00 AM - 12:30 PM', status: 'Occupied' },
          { id: 'RM-2', name: 'e-Governance War Room', capacity: 16, bookedBy: 'Available', slot: 'Open', status: 'Available' },
          { id: 'RM-3', name: 'Citizen Hearing Chamber', capacity: 24, bookedBy: 'Land Patta Hearing', slot: '02:00 PM - 04:00 PM', status: 'Reserved' }
        ],
        attendance: { present: 142, onField: 24, onLeave: 11, total: 177 }
      },

      activity: [
        { id: 'ACT-1', text: 'Grievance GRV-2026-1044 escalated to District Supply Officer', time: '18 mins ago', route: 'complaint-tracking' },
        { id: 'ACT-2', text: 'Certificate CERT-2026-8803 verified by Dr. Anitha Raman, IAS', time: '1 hour ago', route: 'certificate-applications' },
        { id: 'ACT-3', text: 'Appointment APT-2026-301 (Token A-104) checked in at Collectorate', time: '2 hours ago', route: 'appointment-booking' },
        { id: 'ACT-4', text: 'Job application JAPP-901 shortlisted for Municipal AE (Civil)', time: 'Yesterday', route: 'job-notifications' },
        { id: 'ACT-5', text: 'Water bill WTR-2026-802 paid online (₹180)', time: '2 days ago', route: 'water-tax' }
      ]
    };
  };
})(window.Officely = window.Officely || {});
