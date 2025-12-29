const fetch = require('node-fetch');

exports.handler = async (event, context) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    const data = JSON.parse(event.body);
    const { name, email, company, answers, performanceTier, timestamp } = data;

    // Validate required fields
    if (!name || !email || !company) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required fields' })
      };
    }

    // Airtable configuration from environment variables
    const AIRTABLE_API_KEY = process.env.AIRTABLE_API_KEY;
    const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;
    const AIRTABLE_TABLE_NAME = process.env.AIRTABLE_TABLE_NAME || 'Quiz Responses';

    if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) {
      console.error('Missing Airtable configuration');
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'Server configuration error' })
      };
    }

    // Submit to Airtable
    const airtableResponse = await fetch(
      `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_NAME}`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fields: {
            'Name': name,
            'Email': email,
            'Company': company,
            'Question 1': answers.q1,
            'Question 2': answers.q2,
            'Question 3': answers.q3,
            'Question 4': answers.q4,
            'Question 5': answers.q5,
            'Performance Tier': performanceTier,
            'Follow-up Status': 'Not Contacted',
            'Notes': `Quiz completed on ${new Date(timestamp).toLocaleDateString()}. Submitted via web form.`
          }
        })
      }
    );

    if (!airtableResponse.ok) {
      const errorText = await airtableResponse.text();
      console.error('Airtable error:', errorText);
      throw new Error('Failed to submit to Airtable');
    }

    const result = await airtableResponse.json();

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: 'Quiz response saved successfully',
        id: result.id
      })
    };

  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: 'Failed to save quiz response',
        message: error.message
      })
    };
  }
};
