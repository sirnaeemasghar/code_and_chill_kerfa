export const REPS = [
  { id: 'an', initials: 'AN', name: 'Amara Nwosu', role: 'Head of sales · All channels', color: '#e9d9d2', quota: 25000, booked: 12000, pipeline: 1805, winRate: null },
  { id: 'lz', initials: 'LZ', name: 'Lin Zhao', role: 'Trade accounts · Northeast', color: '#d7e3d6', quota: 70000, booked: 26900, pipeline: 7045, winRate: null },
  { id: 'ma', initials: 'MÁ', name: 'Mateo Álvarez', role: 'Retail partners · National', color: '#d9eae7', quota: 60000, booked: 21300, pipeline: 8428, winRate: 100 },
  { id: 'jw', initials: 'JW', name: 'Jonah Whitfield', role: 'Trade accounts · Southeast', color: '#ecdcc9', quota: 100000, booked: 31000, pipeline: 9193, winRate: 100 },
  { id: 'sn', initials: 'SN', name: 'Sofia Novak', role: 'Direct & showroom · Asheville', color: '#dde4f3', quota: 50000, booked: 9250, pipeline: 12100, winRate: null },
  { id: 'pr', initials: 'PR', name: 'Priya Raman', role: 'Hospitality · Southeast', color: '#f1dfd1', quota: 90000, booked: 15000, pipeline: 66200, winRate: 50 },
];

export const CHANNELS = [
  { key: 'trade', label: 'Trade', fullLabel: 'Trade & designers', colorVar: 'var(--ch-trade)', share: 34, total: 528000 },
  { key: 'hospitality', label: 'Hospitality', fullLabel: 'Hospitality', colorVar: 'var(--ch-hospitality)', share: 28, total: 291000 },
  { key: 'retail', label: 'Retail', fullLabel: 'Retail partners', colorVar: 'var(--ch-retail)', share: 12, total: 232000 },
  { key: 'direct', label: 'Direct', fullLabel: 'Direct & showroom', colorVar: 'var(--ch-direct)', share: 25, total: 270000 },
];

export const REVENUE_SERIES = {
  '30d': {
    label: 'Last 30 days, by day',
    total: 115329,
    delta: '+18%',
    labels: ['Sep 28', 'Oct 5', 'Oct 12', 'Oct 19', 'Oct 26'],
    current: [18, 24, 21, 31, 29, 36, 33, 42, 38, 45, 41, 49, 44],
    previous: [15, 19, 22, 24, 21, 27, 29, 31, 28, 34, 33, 37, 36],
  },
  '13w': {
    label: 'Last 13 weeks, by week',
    total: 431106,
    delta: '+20%',
    labels: ['Jul 28', 'Aug 11', 'Aug 25', 'Sep 8', 'Sep 22', 'Oct 6', 'Oct 20'],
    current: [20, 26, 25, 47, 37, 35, 27, 24, 70, 31, 50, 18, 20],
    previous: [20, 36, 31, 9, 28, 33, 46, 29, 19, 34, 23, 48, 3],
  },
  '12m': {
    label: 'Last 12 months, by month',
    total: 1321480,
    delta: '+24%',
    labels: ['Nov', 'Jan', 'Mar', 'May', 'Jul', 'Sep', 'Oct'],
    current: [72, 86, 94, 88, 108, 114, 121, 106, 128, 134, 118, 152],
    previous: [58, 69, 76, 74, 88, 92, 95, 89, 102, 110, 99, 118],
  },
};

export const QUARTER_PACE_WEEKS = [
  { week: 'W1', val: 28, past: true },
  { week: 'W2', val: 31, past: true },
  { week: 'W3', val: 26, past: true },
  { week: 'W4', val: 30.3, now: true },
  { week: 'W5', val: 0, future: true },
  { week: 'W6', val: 0, future: true },
  { week: 'W7', val: 0, future: true },
  { week: 'W8', val: 0, future: true },
  { week: 'W9', val: 0, future: true },
  { week: 'W10', val: 0, future: true },
  { week: 'W11', val: 0, future: true },
  { week: 'W12', val: 0, future: true },
  { week: 'W13', val: 0, future: true },
];

export const ACCOUNTS = [
  { id: 'acc-1', name: 'Studio Okafor Interiors', contact: 'Chidi Okafor', city: 'Atlanta, GA', channel: 'trade', repId: 'jw', ltv: 128400, openDeals: 2, spark: [18, 24, 22, 31, 29, 38, 44], recent: 'Oct 25' },
  { id: 'acc-2', name: 'The Larkspur Hotel', contact: 'Maren Lind', city: 'Charleston, SC', channel: 'hospitality', repId: 'pr', ltv: 114200, openDeals: 2, spark: [12, 19, 28, 25, 34, 41, 48], recent: 'Oct 24' },
  { id: 'acc-3', name: 'Kettle Pond Interiors', contact: 'Ruth Lindqvist', city: 'Burlington, VT', channel: 'trade', repId: 'lz', ltv: 94600, openDeals: 2, spark: [20, 22, 26, 24, 30, 33, 39], recent: 'Oct 26' },
  { id: 'acc-4', name: 'Saltmarsh Inn', contact: 'Claire Beaumont', city: 'Savannah, GA', channel: 'hospitality', repId: 'pr', ltv: 88900, openDeals: 2, spark: [14, 18, 21, 29, 27, 36, 42], recent: 'Oct 23' },
  { id: 'acc-5', name: 'Juniper Table Group', contact: 'Devon Park', city: 'Durham, NC', channel: 'hospitality', repId: 'pr', ltv: 87900, openDeals: 1, spark: [16, 20, 23, 21, 28, 35, 37], recent: 'Oct 22' },
  { id: 'acc-6', name: 'Lumen & Loom', contact: 'Soren Halvorsen', city: 'Portland, ME', channel: 'retail', repId: 'ma', ltv: 79400, openDeals: 2, spark: [15, 19, 25, 22, 26, 30, 34], recent: 'Oct 25' },
  { id: 'acc-7', name: 'Marlowe & Finch Design', contact: 'Tessa Marlowe', city: 'Charlotte, NC', channel: 'trade', repId: 'jw', ltv: 74200, openDeals: 2, spark: [12, 16, 19, 24, 26, 29, 33], recent: 'Oct 21' },
  { id: 'acc-8', name: 'Common Goods', contact: 'Nadia Patel', city: 'Nashville, TN', channel: 'retail', repId: 'ma', ltv: 68500, openDeals: 1, spark: [10, 14, 18, 22, 24, 28, 31], recent: 'Oct 24' },
  { id: 'acc-9', name: 'Fieldhouse Home', contact: 'Gavin Brooks', city: 'Richmond, VA', channel: 'retail', repId: 'ma', ltv: 56200, openDeals: 2, spark: [14, 15, 17, 19, 22, 25, 27], recent: 'Oct 20' },
  { id: 'acc-10', name: 'Westerly Supply', contact: 'Hannah Cho', city: 'Providence, RI', channel: 'retail', repId: 'ma', ltv: 51800, openDeals: 1, spark: [9, 13, 16, 18, 20, 23, 25], recent: 'Oct 19' },
  { id: 'acc-11', name: 'Inés Duarte Studio', contact: 'Inés Duarte', city: 'Raleigh, NC', channel: 'trade', repId: 'jw', ltv: 63400, openDeals: 1, spark: [11, 15, 18, 21, 23, 27, 29], recent: 'Oct 23' },
  { id: 'acc-12', name: 'Harbor Lane Suites', contact: 'Owen Gallagher', city: 'Annapolis, MD', channel: 'hospitality', repId: 'pr', ltv: 59100, openDeals: 1, spark: [10, 12, 16, 20, 22, 24, 28], recent: 'Oct 21' },
  { id: 'acc-13', name: 'Northwall Design Co.', contact: 'Klara Berg', city: 'Boston, MA', channel: 'trade', repId: 'lz', ltv: 54700, openDeals: 1, spark: [13, 14, 17, 20, 21, 24, 26], recent: 'Oct 18' },
  { id: 'acc-14', name: 'Daniel & Rosa Ferreira', contact: 'Daniel Ferreira', city: 'Asheville, NC', channel: 'direct', repId: 'sn', ltv: 42300, openDeals: 1, spark: [8, 10, 14, 16, 19, 22, 24], recent: 'Oct 24' },
  { id: 'acc-15', name: 'Elena Petrova', contact: 'Elena Petrova', city: 'Asheville, NC', channel: 'direct', repId: 'sn', ltv: 38900, openDeals: 1, spark: [7, 11, 13, 15, 18, 20, 22], recent: 'Oct 22' },
  { id: 'acc-16', name: 'Marcus Bell', contact: 'Marcus Bell', city: 'Greenville, SC', channel: 'direct', repId: 'sn', ltv: 31400, openDeals: 1, spark: [6, 9, 11, 13, 15, 17, 19], recent: 'Oct 19' },
  { id: 'acc-17', name: 'Hana Kobayashi', contact: 'Hana Kobayashi', city: 'Knoxville, TN', channel: 'direct', repId: 'sn', ltv: 29800, openDeals: 1, spark: [8, 10, 12, 14, 16, 18, 20], recent: 'Oct 17' },
  { id: 'acc-18', name: 'Omar Haddad', contact: 'Omar Haddad', city: 'Asheville, NC', channel: 'direct', repId: 'an', ltv: 34200, openDeals: 1, spark: [9, 12, 14, 16, 18, 19, 21], recent: 'Oct 20' },
  { id: 'acc-19', name: 'Alder & Stone Studio', contact: 'Maeve Quinn', city: 'Philadelphia, PA', channel: 'trade', repId: 'lz', ltv: 49200, openDeals: 1, spark: [11, 13, 15, 18, 20, 22, 24], recent: 'Oct 16' },
  { id: 'acc-20', name: 'Bramwell Inn', contact: 'Arthur Bramwell', city: 'Asheville, NC', channel: 'hospitality', repId: 'pr', ltv: 44800, openDeals: 0, spark: [12, 14, 16, 17, 19, 21, 22], recent: 'Oct 12' },
  { id: 'acc-21', name: 'Pine & Plaster', contact: 'Jude Mercer', city: 'Brooklyn, NY', channel: 'trade', repId: 'lz', ltv: 48600, openDeals: 1, spark: [10, 13, 15, 17, 20, 23, 25], recent: 'Oct 15' },
];

export const STAGES = [
  { key: 'lead', label: 'New lead', prob: 10, color: 'var(--muted)' },
  { key: 'visit', label: 'Showroom visit', prob: 25, color: 'var(--info)' },
  { key: 'quote', label: 'Quote out', prob: 50, color: 'var(--accent)' },
  { key: 'neg', label: 'Negotiating', prob: 75, color: 'var(--warn)' },
  { key: 'won', label: 'Won', prob: 100, color: 'var(--good)' },
];

export const INITIAL_DEALS = [
  { id: 'd-1', account: 'Common Goods', title: 'Holiday stool order', value: 7164, stage: 'neg', repId: 'ma', closeDate: 'Oct 30', daysLeft: 4, pieces: 12 },
  { id: 'd-2', account: 'Studio Okafor Interiors', title: 'Ansley Park house — dining', value: 5449, stage: 'neg', repId: 'jw', closeDate: 'Nov 1', daysLeft: 6, pieces: 7 },
  { id: 'd-3', account: 'Elena Petrova', title: 'Fourth Tamsin + ottoman', value: 7550, stage: 'neg', repId: 'sn', closeDate: 'Nov 3', daysLeft: 8, pieces: 2 },
  { id: 'd-4', account: 'The Larkspur Hotel', title: 'Mezzanine lounge seating', value: 22942, stage: 'neg', repId: 'pr', closeDate: 'Nov 6', daysLeft: 11, pieces: 18 },
  { id: 'd-5', account: 'Harbor Lane Suites', title: 'Lobby credenzas & benches', value: 19450, stage: 'neg', repId: 'pr', closeDate: 'Nov 10', daysLeft: 15, pieces: 14 },
  { id: 'd-6', account: 'Kettle Pond Interiors', title: 'Burlington residence dining', value: 18645, stage: 'neg', repId: 'lz', closeDate: 'Nov 14', daysLeft: 19, pieces: 9 },

  { id: 'd-7', account: 'Daniel & Rosa Ferreira', title: 'Primary bedroom', value: 10940, stage: 'quote', repId: 'sn', closeDate: 'Nov 7', daysLeft: 12, pieces: 8 },
  { id: 'd-8', account: 'Fieldhouse Home', title: 'Spring floor set', value: 1548, stage: 'quote', repId: 'ma', closeDate: 'Nov 12', daysLeft: 17, pieces: 3 },
  { id: 'd-9', account: 'Marlowe & Finch Design', title: 'Kiawah beach house', value: 2499, stage: 'quote', repId: 'jw', closeDate: 'Nov 16', daysLeft: 21, pieces: 3 },
  { id: 'd-10', account: 'Northwall Design Co.', title: 'Back Bay study', value: 10370, stage: 'quote', repId: 'lz', closeDate: 'Nov 18', daysLeft: 23, pieces: 6 },
  { id: 'd-11', account: 'Saltmarsh Inn', title: 'Solarium sideboards', value: 18420, stage: 'quote', repId: 'pr', closeDate: 'Nov 20', daysLeft: 25, pieces: 11 },
  { id: 'd-12', account: 'Alder & Stone Studio', title: 'Rittenhouse dining room', value: 13823, stage: 'quote', repId: 'lz', closeDate: 'Nov 22', daysLeft: 27, pieces: 8 },

  { id: 'd-13', account: 'Hana Kobayashi', title: 'Dining set for six', value: 2700, stage: 'visit', repId: 'sn', closeDate: 'Oct 29', daysLeft: 3, pieces: 1 },
  { id: 'd-14', account: 'Saltmarsh Inn', title: 'Porch dining, teak', value: 14502, stage: 'visit', repId: 'pr', closeDate: 'Nov 28', daysLeft: 33, pieces: 10 },
  { id: 'd-15', account: 'Westerly Supply', title: 'First wholesale order', value: 5664, stage: 'visit', repId: 'ma', closeDate: 'Nov 29', daysLeft: 34, pieces: 10 },
  { id: 'd-16', account: 'Studio Okafor Interiors', title: 'Walnut sample review', value: 9840, stage: 'visit', repId: 'jw', closeDate: 'Dec 2', daysLeft: 37, pieces: 5 },
  { id: 'd-17', account: 'Pine & Plaster', title: 'Cobble Hill library', value: 8294, stage: 'visit', repId: 'lz', closeDate: 'Dec 4', daysLeft: 39, pieces: 4 },

  { id: 'd-18', account: 'Marcus Bell', title: 'Home office', value: 2700, stage: 'lead', repId: 'sn', closeDate: 'Nov 19', daysLeft: 24, pieces: 1 },
  { id: 'd-19', account: 'Lumen & Loom', title: 'Nightstand restock', value: 8646, stage: 'lead', repId: 'ma', closeDate: 'Nov 23', daysLeft: 28, pieces: 19 },
  { id: 'd-20', account: 'Omar Haddad', title: 'Living room set', value: 10250, stage: 'lead', repId: 'an', closeDate: 'Dec 9', daysLeft: 44, pieces: 2 },
  { id: 'd-21', account: 'Kettle Pond Interiors', title: 'Stowe guest cottage', value: 7820, stage: 'lead', repId: 'lz', closeDate: 'Dec 11', daysLeft: 46, pieces: 6 },
  { id: 'd-22', account: 'Inés Duarte Studio', title: 'Durham townhouse', value: 6410, stage: 'lead', repId: 'jw', closeDate: 'Dec 12', daysLeft: 47, pieces: 5 },
  { id: 'd-23', account: 'Fieldhouse Home', title: 'Winter bench run', value: 4920, stage: 'lead', repId: 'ma', closeDate: 'Dec 15', daysLeft: 50, pieces: 8 },
  { id: 'd-24', account: 'The Larkspur Hotel', title: 'Suite desks — Phase 2', value: 7354, stage: 'lead', repId: 'pr', closeDate: 'Dec 18', daysLeft: 53, pieces: 9 },

  { id: 'd-25', account: 'Lumen & Loom', title: 'Autumn stools', value: 2940, stage: 'won', repId: 'ma', closeDate: 'Oct 16', daysLeft: 0, pieces: 5 },
  { id: 'd-26', account: 'Juniper Table Group', title: 'Durham patio chairs', value: 4506, stage: 'won', repId: 'pr', closeDate: 'Oct 9', daysLeft: 0, pieces: 8 },
  { id: 'd-27', account: 'Marlowe & Finch Design', title: "Sullivan's Island dining", value: 1938, stage: 'won', repId: 'jw', closeDate: 'Oct 6', daysLeft: 0, pieces: 2 },
];

export const ORDER_STEPS = [
  { key: 'confirmed', label: 'Confirmed', count: 3 },
  { key: 'workshop', label: 'In the workshop', count: 4 },
  { key: 'finishing', label: 'Finishing', count: 15 },
  { key: 'shipped', label: 'Shipped', count: 9 },
  { key: 'delivered', label: 'Delivered', count: 11 },
];

export const ORDERS = [
  { id: 'SO-4478', pieces: 7, summary: 'Linden media console +2', account: 'Inés Duarte Studio', repId: 'jw', shipsBy: 'Oct 30', status: 'finishing', paid: 'Deposit', paidPct: 50, total: 9223 },
  { id: 'SO-4479', pieces: 1, summary: 'Hale bookcase', account: 'Common Goods', repId: 'ma', shipsBy: 'Nov 9', status: 'finishing', paid: 'Deposit', paidPct: 50, total: 1620 },
  { id: 'SO-4485', pieces: 1, summary: 'Tamsin ottoman', account: 'Daniel & Rosa Ferreira', repId: 'sn', shipsBy: 'Nov 10', status: 'finishing', paid: 'Unpaid', paidPct: 0, total: 860 },
  { id: 'SO-4483', pieces: 30, summary: 'Carrow side chair +1', account: 'The Larkspur Hotel', repId: 'pr', shipsBy: 'Nov 14', status: 'finishing', paid: 'Deposit', paidPct: 50, total: 20196 },
  { id: 'SO-4480', pieces: 20, summary: 'Carrow armchair +1', account: 'Juniper Table Group', repId: 'pr', shipsBy: 'Nov 18', status: 'finishing', paid: 'Deposit', paidPct: 50, total: 18938 },
  { id: 'SO-4491', pieces: 14, summary: 'Fenwick bench +1', account: 'Fieldhouse Home', repId: 'ma', shipsBy: 'Nov 18', status: 'workshop', paid: 'Unpaid', paidPct: 0, total: 6912 },
  { id: 'SO-4492', pieces: 3, summary: 'Hale bookcase +2', account: 'Kettle Pond Interiors', repId: 'lz', shipsBy: 'Nov 19', status: 'finishing', paid: 'Deposit', paidPct: 50, total: 7225 },
  { id: 'SO-4493', pieces: 8, summary: 'Mercer dining table +1', account: 'Saltmarsh Inn', repId: 'pr', shipsBy: 'Nov 21', status: 'workshop', paid: 'Deposit', paidPct: 50, total: 15840 },
  { id: 'SO-4494', pieces: 4, summary: 'Barrow counter stool', account: 'Westerly Supply', repId: 'ma', shipsBy: 'Nov 24', status: 'confirmed', paid: 'Unpaid', paidPct: 0, total: 2640 },
  { id: 'SO-4471', pieces: 6, summary: 'Carrow side chair', account: 'Lumen & Loom', repId: 'ma', shipsBy: 'Oct 18', status: 'shipped', paid: 'Paid', paidPct: 100, total: 5340 },
  { id: 'SO-4469', pieces: 2, summary: 'Linden media console', account: 'Studio Okafor Interiors', repId: 'jw', shipsBy: 'Oct 12', status: 'delivered', paid: 'Paid', paidPct: 100, total: 6480 },
];

export const QUOTES = [
  { id: 'Q-1188', account: 'Kettle Pond Interiors', contact: 'Ruth Lindqvist · Burlington, VT', repName: 'Lin Zhao', when: '28 min ago', written: 'Oct 26, 2026', validUntil: 'Nov 25, 2026', daysLeft: 30, status: 'Draft', discountPct: 15, items: [{ name: 'Carrow side chair', meta: 'Walnut · HP-S201 · 5 weeks', qty: 8, each: 890 }] },
  { id: 'Q-1184', account: 'Fieldhouse Home', contact: 'Gavin Brooks · Richmond, VA', repName: 'Mateo Álvarez', when: 'Yesterday, 1:00 PM', written: 'Oct 25, 2026', validUntil: 'Nov 24, 2026', daysLeft: 29, status: 'Draft', discountPct: 15, items: [{ name: 'Fenwick bench', meta: 'White Oak · HP-B104 · 4 weeks', qty: 4, each: 1210 }] },
  { id: 'Q-1193', account: 'Westerly Supply', contact: 'Hannah Cho · Providence, RI', repName: 'Mateo Álvarez', when: 'Sat, 3:00 PM', written: 'Oct 24, 2026', validUntil: 'Nov 23, 2026', daysLeft: 28, status: 'Draft', discountPct: 15, items: [{ name: 'Barrow counter stool', meta: 'Ash · HP-S118 · 4 weeks', qty: 8, each: 628 }] },
  { id: 'Q-1187', account: 'Studio Okafor Interiors', contact: 'Chidi Okafor · Atlanta, GA', repName: 'Jonah Whitfield', when: 'Sat, 9:00 AM', written: 'Oct 24, 2026', validUntil: 'Nov 23, 2026', daysLeft: 28, status: 'Sent', discountPct: 15, items: [{ name: 'Mercer dining table', meta: 'Walnut · HP-D301 · 6 weeks', qty: 1, each: 2940 }] },
  { id: 'Q-1181', account: 'Harbor Lane Suites', contact: 'Owen Gallagher · Annapolis, MD', repName: 'Priya Raman', when: 'Fri, 10:00 AM', written: 'Oct 23, 2026', validUntil: 'Nov 22, 2026', daysLeft: 27, status: 'Opened', discountPct: 15, items: [{ name: 'Linden media console', meta: 'Walnut · HP-ST12 · 6 weeks', qty: 3, each: 3313 }] },
  { id: 'Q-1185', account: 'Daniel & Rosa Ferreira', contact: 'Daniel Ferreira · Asheville, NC', repName: 'Sofia Novak', when: 'Thu, 2:00 PM', written: 'Oct 22, 2026', validUntil: 'Nov 21, 2026', daysLeft: 26, status: 'Opened', discountPct: 0, items: [{ name: 'Alder platform bed', meta: 'Cherry · HP-BD02 · 7 weeks', qty: 1, each: 3890 }, { name: 'Sutton nightstand', meta: 'Cherry · HP-BD11 · 4 weeks', qty: 2, each: 730 }] },
  { id: 'Q-1192', account: 'Elena Petrova', contact: 'Elena Petrova · Asheville, NC', repName: 'Sofia Novak', when: 'Wed, 2:00 PM', written: 'Oct 21, 2026', validUntil: 'Nov 20, 2026', daysLeft: 25, status: 'Sent', discountPct: 0, items: [{ name: 'Tamsin lounge chair', meta: 'Walnut & Wool · HP-S402 · 6 weeks', qty: 1, each: 2520 }, { name: 'Tamsin ottoman', meta: 'Walnut & Wool · HP-S403 · 4 weeks', qty: 1, each: 860 }] },
  { id: 'Q-1180', account: 'The Larkspur Hotel', contact: 'Maren Lind · Charleston, SC', repName: 'Priya Raman', when: 'Tue, 9:00 AM', written: 'Oct 20, 2026', validUntil: 'Nov 19, 2026', daysLeft: 24, status: 'Sent', discountPct: 20, items: [{ name: 'Carrow armchair', meta: 'Teak · HP-S205 · 5 weeks', qty: 24, each: 1195 }] },
  { id: 'Q-1182', account: 'Marlowe & Finch Design', contact: 'Tessa Marlowe · Charlotte, NC', repName: 'Jonah Whitfield', when: 'Oct 17', written: 'Oct 17, 2026', validUntil: 'Nov 16, 2026', daysLeft: 21, status: 'Opened', discountPct: 15, items: [{ name: 'Carrow side chair', meta: 'White Oak · HP-S202 · 5 weeks', qty: 10, each: 883 }] },
  { id: 'Q-1183', account: 'Northwall Design Co.', contact: 'Klara Berg · Boston, MA', repName: 'Lin Zhao', when: 'Oct 14', written: 'Oct 14, 2026', validUntil: 'Nov 13, 2026', daysLeft: 18, status: 'Sent', discountPct: 15, items: [{ name: 'Hale bookcase', meta: 'Walnut · HP-ST04 · 6 weeks', qty: 4, each: 3050 }] },
];

export const PRODUCTS = [
  { sku: 'HP-S201', name: 'Carrow side chair', line: 'Seating', material: 'Black Walnut', lead: '5 weeks', price: 890, stock: 18, sold: 64 },
  { sku: 'HP-S205', name: 'Carrow armchair', line: 'Seating', material: 'White Oak', lead: '5 weeks', price: 1195, stock: 12, sold: 42 },
  { sku: 'HP-S118', name: 'Barrow counter stool', line: 'Seating', material: 'Ash & Brass', lead: '4 weeks', price: 628, stock: 6, low: true, sold: 51 },
  { sku: 'HP-S402', name: 'Tamsin lounge chair', line: 'Seating', material: 'Walnut & Wool', lead: '6 weeks', price: 2520, stock: 9, sold: 19 },
  { sku: 'HP-S403', name: 'Tamsin ottoman', line: 'Seating', material: 'Walnut & Wool', lead: '4 weeks', price: 860, stock: 14, sold: 24 },
  { sku: 'HP-D301', name: 'Mercer dining table', line: 'Dining', material: 'Black Walnut', lead: '6 weeks', price: 2940, stock: 7, sold: 28 },
  { sku: 'HP-D308', name: 'Rowan extension table', line: 'Dining', material: 'White Oak', lead: '7 weeks', price: 3680, stock: 4, low: true, sold: 15 },
  { sku: 'HP-B104', name: 'Fenwick bench', line: 'Dining', material: 'White Oak', lead: '4 weeks', price: 1210, stock: 15, sold: 33 },
  { sku: 'HP-ST12', name: 'Linden media console', line: 'Storage', material: 'Black Walnut', lead: '6 weeks', price: 3313, stock: 5, low: true, sold: 21 },
  { sku: 'HP-ST04', name: 'Hale bookcase', line: 'Storage', material: 'White Oak', lead: '6 weeks', price: 1620, stock: 11, sold: 29 },
  { sku: 'HP-ST19', name: 'Clover sideboard', line: 'Storage', material: 'Cherry', lead: '7 weeks', price: 3490, stock: 6, sold: 14 },
  { sku: 'HP-BD02', name: 'Alder platform bed', line: 'Bedroom', material: 'Cherry', lead: '7 weeks', price: 3890, stock: 8, sold: 17 },
  { sku: 'HP-BD11', name: 'Sutton nightstand', line: 'Bedroom', material: 'Cherry', lead: '4 weeks', price: 730, stock: 22, sold: 39 },
  { sku: 'HP-BD15', name: 'Sutton tall dresser', line: 'Bedroom', material: 'Black Walnut', lead: '7 weeks', price: 3150, stock: 5, low: true, sold: 12 },
  { sku: 'HP-O101', name: 'Saltmarsh dining chair', line: 'Outdoor', material: 'Teak', lead: '5 weeks', price: 940, stock: 16, sold: 26 },
  { sku: 'HP-O108', name: 'Saltmarsh patio table', line: 'Outdoor', material: 'Teak', lead: '6 weeks', price: 2780, stock: 7, sold: 11 },
  { sku: 'HP-O204', name: 'Cove lounge chair', line: 'Outdoor', material: 'Teak & Rope', lead: '5 weeks', price: 1640, stock: 9, sold: 18 },
  { sku: 'HP-D410', name: 'Nolan café table', line: 'Dining', material: 'Ash', lead: '4 weeks', price: 1350, stock: 13, sold: 22 },
];

export const NOTIFICATIONS = [
  { id: 'n1', title: 'Harbor Lane Suites opened Q-1181', sub: 'Viewed 3 times · 14 min ago', unread: true },
  { id: 'n2', title: 'SO-4478 moved to Finishing', sub: 'Inés Duarte Studio · Ships Oct 30', unread: true },
  { id: 'n3', title: 'Walnut sample review in 1 h 6 min', sub: 'Studio Okafor Interiors · 11:30 AM', unread: true },
  { id: 'n4', title: 'Lumen & Loom paid deposit on SO-4471', sub: '$5,340 · Mateo Álvarez', unread: false },
];

export const ACTIVITIES = [
  { id: 'a1', repId: 'lz', text: 'Lin Zhao drafted Q-1188 for Kettle Pond Interiors', time: '28 min ago' },
  { id: 'a2', repId: 'pr', text: 'Priya Raman updated The Larkspur Hotel to Negotiating', time: '1 h ago' },
  { id: 'a3', repId: 'jw', text: 'Jonah Whitfield sent walnut finish samples to Studio Okafor', time: '2 h ago' },
  { id: 'a4', repId: 'ma', text: 'Mateo Álvarez logged wholesale inquiry from Westerly Supply', time: '4 h ago' },
  { id: 'a5', repId: 'sn', text: 'Sofia Novak scheduled showroom visit with Hana Kobayashi', time: 'Yesterday' },
  { id: 'a6', repId: 'an', text: 'Amara Nwosu reviewed Q4 workshop capacity with finishing', time: 'Yesterday' },
];

export const FAQS = [
  { q: 'How are weighted pipeline totals calculated?', cat: 'Pipeline', a: 'Each open stage carries a default probability: New lead 10%, Showroom visit 25%, Quote out 50%, and Negotiating 75%. Weighted pipeline multiplies each deal value by its stage probability.' },
  { q: 'When does a quote convert into a workshop order?', cat: 'Quotes', a: 'When a customer accepts a quote and the 50% deposit is recorded, Kerfa creates a sales order in Confirmed and schedules it into the Asheville workshop queue.' },
  { q: 'How do trade discounts apply across product lines?', cat: 'Pricing', a: 'Registered trade and designer accounts receive a 15% tier discount by default. Hospitality volume orders of 15+ pieces can be adjusted up to 20% in the Quote Builder.' },
  { q: 'Can I drag deals or use the keyboard on the Pipeline board?', cat: 'Pipeline', a: 'Yes. Drag cards between stage columns, or focus a deal card and press the left or right arrow keys to move it a stage with an instant Undo toast.' },
  { q: 'What does the dashed line on the Team leaderboard mean?', cat: 'Team', a: 'The dashed marker shows how far through the current quarter we are (28% today). Reps whose bar extends past the dashed line are pacing ahead of target.' },
  { q: 'How do I export orders or reports to CSV?', cat: 'Exports', a: 'Use the Export button in Orders, Reports, or Settings → Data to download a clean UTF-8 CSV of the active filtered view or all 384 historical orders.' },
  { q: 'How do I switch between glass and solid surfaces?', cat: 'Appearance', a: 'Open Settings → Appearance and toggle Solid surfaces if you prefer opaque cards without backdrop blur, or choose among 7 accent colors and 2 workshop photos.' },
];
