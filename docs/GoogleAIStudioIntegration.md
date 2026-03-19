
# Integrating with Google AI Studio

Google AI Studio is **currently available** and is the primary tool for prototyping with Gemini models. This project, built using **Genkit**, is fully compatible with the workflows provided in the studio.

## Accessing the Studio
You can access Google AI Studio today at: **[https://aistudio.google.com/](https://aistudio.google.com/)**

## How to use your code in Google AI Studio

### 1. Extracting Prompts
The core AI logic of this app is located in `src/ai/flows/`. To test or iterate on a prompt in Google AI Studio:
*   Open a flow file (e.g., `src/ai/flows/smart-replies-flow.ts`).
*   Copy the string inside `ai.definePrompt({ ..., prompt: "..." })`.
*   Paste this into the **System Instructions** or **Prompt** area in Google AI Studio.
*   Google AI Studio uses a similar variable syntax, making it easy to test how Gemini responds to your specific enterprise context.

### 2. Managing API Keys
If you want to run this app locally or in your own cloud environment:
1.  Go to Google AI Studio.
2.  Click on **"Get API key"** in the sidebar.
3.  Create a new API key for a project.
4.  Add this key to your project's `.env` file as `GOOGLE_GENAI_API_KEY`.

## Moving the Entire Project
To move this project from Firebase Studio to a local development environment:
1.  **Download**: Export the project using the "Download" or "Export" feature in the Firebase Studio interface.
2.  **Install**: Open your terminal in the project folder and run `npm install`.
3.  **Environment**: Ensure your `.env` file contains your Firebase configuration and the Google AI API key you generated.
4.  **Run**: Execute `npm run dev` to start the local Next.js server.

---
*Note: This project uses Genkit v1.x. For more information on Genkit and Gemini integration, visit the [Genkit Documentation](https://firebase.google.com/docs/genkit).*
