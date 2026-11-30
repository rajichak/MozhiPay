// VaniPay backend/proxy skeleton.  Run:  node server.js   (Node 18+, no packages needed)
// Then set CONFIG.API_URL = 'http://localhost:3000' in vanipay.html.
//
// Browsers cannot call electricity-board websites directly (CORS, captchas, logins),
// so VaniPay talks to THIS server, and this server talks to the board.
// Use the board's official/authorised API (or a BBPS biller aggregator) where available.
const http = require('http');

// TODO: replace with a real call to your electricity board / BBPS aggregator.
async function fetchFromBoard(consumerNo) {
  // const r = await fetch(`https://<board-api>/bill?consumer=${consumerNo}`, {headers:{Authorization:'Bearer ...'}});
  // const j = await r.json();
  // return { amount: j.currentBill, previousDue: j.arrears, units: j.units };
  return { amount: 1248, previousDue: 150, units: 245 };   // demo data
}

http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/bill') {
    try { res.end(JSON.stringify(await fetchFromBoard(u.searchParams.get('consumer')))); }
    catch (e) { res.statusCode = 502; res.end('{"error":"board unreachable"}'); }
  } else { res.statusCode = 404; res.end('{}'); }
}).listen(3000, () => console.log('VaniPay API on http://localhost:3000'));
