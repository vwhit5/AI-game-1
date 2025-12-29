# The Trust Gap — Interactive Quiz

An interactive quiz that tests AI founders' understanding of user trust metrics in artificial intelligence.

## Features

- 5 interactive questions about AI trust statistics
- Real-time answer feedback with visual effects
- Performance scoring and comparison
- Email collection with Airtable integration
- Fully responsive design

## Deployment Instructions

### Deploy to Netlify (Recommended)

1. **Fork/Clone this repository**

2. **Set up Airtable**
   - Create an Airtable base with a table named "Quiz Responses"
   - Add the following columns:
     - `Name` (Single line text)
     - `Email` (Email)
     - `Company` (Single line text)
     - `Question 1` (Number)
     - `Question 2` (Number)
     - `Question 3` (Number)
     - `Question 4` (Number)
     - `Question 5` (Number)
     - `Performance Tier` (Single line text)
     - `Follow-up Status` (Single select)
     - `Notes` (Long text)

3. **Get your Airtable credentials**
   - API Key: Go to https://airtable.com/account and create a personal access token
   - Base ID: Found in your Airtable API documentation (https://airtable.com/api)

4. **Deploy to Netlify**
   - Go to https://app.netlify.com/
   - Click "Add new site" → "Import an existing project"
   - Connect to your Git repository
   - Configure build settings:
     - Build command: (leave empty)
     - Publish directory: `.`

5. **Set environment variables in Netlify**
   - Go to Site settings → Environment variables
   - Add the following variables:
     - `AIRTABLE_API_KEY` = your Airtable API key
     - `AIRTABLE_BASE_ID` = your Airtable base ID
     - `AIRTABLE_TABLE_NAME` = `Quiz Responses`

6. **Deploy!**
   - Netlify will automatically deploy your site
   - Your quiz will be live at: `https://your-site-name.netlify.app`

### Alternative: Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Set environment variables in Vercel dashboard
4. Deploy!

## Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create a `.env` file** (copy from `.env.example`)
   ```bash
   cp .env.example .env
   ```

3. **Add your Airtable credentials to `.env`**
   ```
   AIRTABLE_API_KEY=your_key_here
   AIRTABLE_BASE_ID=your_base_id_here
   AIRTABLE_TABLE_NAME=Quiz Responses
   ```

4. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

5. **Run locally**
   ```bash
   netlify dev
   ```

6. **Open in browser**
   - Go to http://localhost:8888

## Sharing the Link

Once deployed, you can share your Netlify URL with anyone. The quiz will:
- Collect responses securely through the serverless function
- Store data in your Airtable base
- Keep your API key hidden from users

## File Structure

```
.
├── index.html              # Main quiz interface
├── netlify/
│   └── functions/
│       └── submit-quiz.js  # Serverless function for Airtable
├── netlify.toml            # Netlify configuration
├── package.json            # Dependencies
├── .env.example            # Environment variable template
└── README.md               # This file
```

## Security

- API keys are stored as environment variables
- Never commit `.env` to version control
- The serverless function handles all API calls securely

## Support

For issues or questions, please open an issue in this repository.
