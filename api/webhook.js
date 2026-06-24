const VERIFY_TOKEN = process.env.WA_BLAST_VERIFY_TOKEN || 'wa_blast_manager_verify_2026';

function sendText(res, statusCode, text) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end(text);
}

module.exports = async function webhookHandler(req, res) {
  if (req.method === 'GET') {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode === 'subscribe' && token === VERIFY_TOKEN && challenge) {
      return sendText(res, 200, String(challenge));
    }

    return sendText(res, 403, 'Webhook verification failed');
  }

  if (req.method === 'POST') {
    console.log('WA Blast webhook event:', JSON.stringify(req.body || {}));
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.end(JSON.stringify({ received: true }));
  }

  res.setHeader('Allow', 'GET, POST');
  return sendText(res, 405, 'Method not allowed');
};

