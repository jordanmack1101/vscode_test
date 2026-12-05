// Mock in-memory data. No database or blockchain connection is required.
const properties = [
  { id: 'p-101', title: 'Austin Duplex', tokenPriceUsd: 100, totalTokens: 1000 },
  { id: 'p-102', title: 'Miami Studio', tokenPriceUsd: 250, totalTokens: 400 },
];

const investments = [
  { id: 'inv-001', propertyId: 'p-101', wallet: '0xabc', tokens: 100 },
  { id: 'inv-002', propertyId: 'p-101', wallet: '0xdef', tokens: 200 },
  { id: 'inv-003', propertyId: 'p-102', wallet: '0xabc', tokens: 50 },
];

module.exports = { properties, investments };
