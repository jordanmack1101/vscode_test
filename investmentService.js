const { properties, investments } = require('./data');

function getProperty(propertyId) {
  return properties.find((property) => property.id === propertyId) || null;
}

function getAvailableTokens(propertyId) {
  const property = getProperty(propertyId);
  if (!property) return null;

  const soldTokens = investments
    .filter((investment) => investment.propertyId === propertyId)
    .reduce((sum, investment) => sum + investment.tokens, 0);

  return property.totalTokens - soldTokens;
}

function quoteInvestment(propertyId, tokens) {
  const property = getProperty(propertyId);
  if (!property) return { error: 'PROPERTY_NOT_FOUND' };
  if (!Number.isInteger(tokens) || tokens <= 0) {
    return { error: 'INVALID_TOKEN_AMOUNT' };
  }

  return {
    propertyId,
    tokens,
    costUsd: tokens * property.tokenPriceUsd,
    availableTokens: getAvailableTokens(propertyId),
  };
}

// LIVE CODING: Complete this function using the task in README.md.
function reserveTokens({ propertyId, wallet, tokens }) {
  throw new Error('Not implemented');
}

module.exports = { getProperty, getAvailableTokens, quoteInvestment, reserveTokens };
