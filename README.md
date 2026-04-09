# FABRIC GUARD AI

AI-powered fabric defect detection system.

## Features
- **Live Camera Detection**: Real-time inspection using your webcam.
- **Image Upload**: Analyze high-resolution fabric images.
- **AI Analysis**: Powered by Gemini 2.0 Flash for accurate defect classification.
- **Defect Types**: Detects stains, holes, broken yarn, and non-fabric items.

## Tech Stack
- **Frontend**: React, Tailwind CSS, shadcn/ui, Framer Motion.
- **Backend**: Node.js, Express.
- **AI**: Google Gemini API (Vision).

## Deployment to Vercel

This application is optimized for deployment on **Vercel** as a Single Page Application (SPA).

1.  **Push your code** to a GitHub/GitLab/Bitbucket repository.
2.  **Import the project** into Vercel.
3.  **Configure Environment Variables**:
    -   Add `GEMINI_API_KEY` in the Vercel project settings (Environment Variables).
4.  **Deploy**: Vercel will automatically detect the Vite configuration and deploy the app.

## Running Locally

1. **Clone the repository**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Set up environment variables**:
   Create a `.env` file and add your Gemini API Key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
4. **Start the development server**:
   ```bash
   npm run dev
   ```
5. **Open the app**:
   Navigate to `http://localhost:3000`.

## AI Model
This application uses the **Gemini 2.0 Flash** model for image classification. It provides state-of-the-art vision capabilities without the need for complex local model hosting.
