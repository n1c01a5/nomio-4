// Airtable API configuration
const AIRTABLE_BASE_ID = import.meta.env.VITE_AIRTABLE_BASE_ID || 'appAYh1IAaySrLTwa';
const AIRTABLE_API_KEY = import.meta.env.VITE_AIRTABLE_API_KEY || '';
const AIRTABLE_TABLE_NAME = 'Investment Interest Submissions';

interface InvestmentSubmission {
  name: string;
  email: string;
  investmentRange: string;
  message?: string;
  onePager?: boolean;
}

// Map frontend values to Airtable select options
const mapInvestmentRange = (value: string): string => {
  const mapping: Record<string, string> = {
    '10k-25k': '$10,000 - $25,000',
    '25k-50k': '$25,000 - $50,000',
    '50k-100k': '$50,000 - $100,000',
    '100k-250k': '$100,000 - $250,000',
    '250k+': '$250,000+',
  };
  return mapping[value] || value;
};

export const submitToAirtable = async (formData: InvestmentSubmission): Promise<void> => {
  const airtableUrl = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(AIRTABLE_TABLE_NAME)}`;
  
  const currentDate = new Date().toISOString().split('T')[0]; // Format: YYYY-MM-DD
  
  const payload = {
    fields: {
      'Full Name': formData.name,
      'Email': formData.email,
      'Investment Range': mapInvestmentRange(formData.investmentRange),
      'Message': formData.message || '',
      'Submission Source': 'Website Nomio.cc',
      'Submission Received Date': currentDate,
      'Follow Up Status': 'Pending',
      'One Pager': Boolean(formData.onePager),
    }
  };

  try {
    const response = await fetch(airtableUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Airtable API Error:', errorData);
      throw new Error(`Failed to submit to Airtable: ${response.status}`);
    }

    const result = await response.json();
    console.log('Successfully submitted to Airtable:', result);
  } catch (error) {
    console.error('Error submitting to Airtable:', error);
    throw error;
  }
};
