# Linecheck (free trial version)

1. Get a Gemini API key at https://aistudio.google.com (don't add billing).
2. Create a GitHub repository and upload everything in this folder, keeping the folders as they are.
3. In Netlify: Add new project > Import from GitHub > pick the repository > Deploy.
4. In the project's environment variables add:
   - GEMINI_API_KEY: your key (never put it in the code)
   - ACCESS_CODE: a long password you share with testers
5. Redeploy, open your .netlify.app address, enter the code and select Analyze RFQ.

Limits: free tiers have usage caps. Google may use free-tier text to improve its products, so test with made-up or non-confidential RFQs. There are no user accounts yet; work is saved in each browser.
