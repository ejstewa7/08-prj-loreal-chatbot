# Project 8: L'Oréal Chatbot

L’Oréal is exploring the power of AI, and your job is to showcase what's possible. Your task is to build a chatbot that helps users discover and understand L’Oréal’s extensive range of products—makeup, skincare, haircare, and fragrances—as well as provide personalized routines and recommendations.

## 🚀 Launch via GitHub Codespaces

1. In the GitHub repo, click the **Code** button and select **Open with Codespaces → New codespace**.
2. Once your codespace is ready, open the `index.html` file via the live preview.

## ☁️ Cloudflare Note

When deploying through Cloudflare, make sure your API request body (in `script.js`) includes a `messages` array and handle the response by extracting `data.choices[0].message.content`.

### Connect your deployed Worker

1. Deploy `RESOURCE_cloudflare-worker.js` as a Cloudflare Worker.
2. Add your OpenAI key in the Worker dashboard as a secret named `OPENAI_API_KEY`. Never add the key to this repository or to browser JavaScript.
3. Copy the deployed Worker URL into the `WORKER_URL` value near the top of `script.js`, replacing the sample `your-subdomain` address.
4. Open the site and send a beauty-related question to test the connection.

The chat keeps successful turns in browser memory so the assistant can use earlier messages during the current page visit. Refreshing the page starts a new conversation.

Enjoy building your L’Oréal beauty assistant! 💄
