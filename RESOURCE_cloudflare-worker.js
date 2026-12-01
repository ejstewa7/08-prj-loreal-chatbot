// Copy this code into your Cloudflare Worker script

export default {
  async fetch(request, env) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json'
    };

    // Handle CORS preflight requests
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    const apiKey = env.OPENAI_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: { message: 'Worker secret OPENAI_API_KEY is not configured.' } }),
        { status: 500, headers: corsHeaders }
      );
    }

    const apiUrl = 'https://api.openai.com/v1/chat/completions';
    let userInput;
    try {
      userInput = await request.json();
    } catch {
      return new Response(
        JSON.stringify({ error: { message: 'Request body must be valid JSON.' } }),
        { status: 400, headers: corsHeaders }
      );
    }

    if (!userInput || !Array.isArray(userInput.messages) || userInput.messages.length === 0) {
      return new Response(
        JSON.stringify({ error: { message: 'Request must include a messages array.' } }),
        { status: 400, headers: corsHeaders }
      );
    }

    const requestBody = {
      model: 'gpt-4.1',
      messages: userInput.messages,
      max_completion_tokens: 300,
    };

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json();

    return new Response(JSON.stringify(data), {
      status: response.status,
      headers: corsHeaders
    });
  }
};
