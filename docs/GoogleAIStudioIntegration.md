
# Integrating with Google AI Studio

This project is built using **Genkit** and **Gemini**, making it highly compatible with the tools available in [Google AI Studio](https://aistudio.google.com/).

## How to use your code in Google AI Studio

Google AI Studio is a web-based tool for prototyping with Gemini models. You can use it to refine the prompts used in this application.

### 1. Extracting Prompts
The core AI logic of this app is located in `src/ai/flows/`. To test or iterate on a prompt in Google AI Studio:
*   Open a flow file (e.g., `src/ai/flows/smart-replies-flow.ts`).
*   Copy the string inside `ai.definePrompt({ ..., prompt: "..." })`.
*   Paste this into the **System Instructions** or **Prompt** area in Google AI Studio.

### 2. Managing API Keys
If you want to run this app locally or in your own cloud environment:
*   Go to Google AI Studio and click **"Get API key"**.
*   Create a new API key.
*   Add this key to your project's `.env` file as `GOOGLE_GENAI_API_KEY`.

## Moving the Entire Project
Google AI Studio does not host full Next.js applications. To move this project to a production or development environment:
1.  **Download**: Export the project from the Firebase Studio interface.
2.  **Install**: Run `npm install` in your local terminal.
3.  **Environment**: Ensure your `.env` file contains the necessary Firebase and Google AI credentials.
4.  **Deploy**: Use `firebase deploy` or connect to **Firebase App Hosting** for a seamless Next.js deployment.

---
*Note: This project uses Genkit v1.x. For more information on Genkit and Gemini integration, visit the [Genkit Documentation](https://firebase.google.com/docs/genkit).*
