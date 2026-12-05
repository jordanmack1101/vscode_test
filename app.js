// Minimal HTTP API using Node.js built-ins only (no npm dependencies).
const http = require('node:http');
const { quoteInvestment, reserveTokens, getAvailableTokens } = require('./investmentService');

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const parts = url.pathname.split('/').filter(Boolean);

  function send(status, body) {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  }

  if (req.method === 'GET' && parts[0] === 'properties' && parts[2] === 'availability') {
    const availableTokens = getAvailableTokens(parts[1]);
    return send(availableTokens === null ? 404 : 200,
      availableTokens === null ? { error: 'PROPERTY_NOT_FOUND' } : { availableTokens });
  }

  if (req.method === 'GET' && parts[0] === 'quote') {
    const result = quoteInvestment(url.searchParams.get('propertyId'), Number(url.searchParams.get('tokens')));
    return send(result.error ? 400 : 200, result);
  }

  if (req.method === 'POST' && url.pathname === '/investments') {
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; });
    req.on('end', () => {
      try {
        const result = reserveTokens(JSON.parse(raw));
        send(result.error ? 400 : 201, result);
      } catch {
        send(400, { error: 'INVALID_REQUEST' });
      }
    });
    return;
  }

  return send(404, { error: 'NOT_FOUND' });
});

if (require.main === module) server.listen(3000);
module.exports = server;
