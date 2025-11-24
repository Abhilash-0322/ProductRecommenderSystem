const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export const getProductRecommendations = async (userQuery, products) => {
  if (!API_KEY) {
    throw new Error('API key not configured. Please set VITE_GROQ_API_KEY in your .env file');
  }

  // Create a simplified product list for the AI
  const productList = products.map(p => 
    `ID: ${p.id}, Name: ${p.name}, Price: $${p.price}, Category: ${p.category}, Description: ${p.description}`
  ).join('\n');

  const prompt = `You are a precise product recommendation assistant. Your job is to recommend ONLY products that EXACTLY match the user's requirements.

User Request: "${userQuery}"

Available Products:
${productList}

STRICT Instructions:
1. CAREFULLY analyze the user's request:
   - If they ask for "phone" or "smartphone", ONLY recommend products with Category: "Smartphones"
   - If they mention a budget (e.g., "under $500"), ONLY recommend products where Price is LESS THAN that amount
   - If they ask for "headphones", ONLY recommend Category: "Headphones"
   - If they ask for "laptop", ONLY recommend Category: "Laptops"
   - DO NOT include products from other categories
   
2. Match ALL criteria:
   - Category MUST match exactly what user asked for
   - Price MUST be within the specified budget
   - Only recommend 3-5 products maximum
   
3. If user asks for "phone under $500":
   - ONLY show smartphones (NOT speakers, NOT tablets, NOT accessories)
   - ONLY show products where price < 500

   
4. Respond ONLY with a JSON array of product IDs that meet ALL criteria
5. Format: [1, 5, 8] - just the array, nothing else
6. If no products match, return an empty array: []

Your response (IDs only):`;

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant', // Fast and capable model
        messages: [
          {
            role: 'system',
            content: 'You are a precise product recommendation expert. You ONLY recommend products that EXACTLY match the user\'s category and budget requirements. Follow instructions strictly and respond with only a JSON array of product IDs.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.1,
        max_tokens: 100,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Failed to get recommendations from Groq API');
    }

    const data = await response.json();
    const aiResponse = data.choices[0]?.message?.content?.trim();

    if (!aiResponse) {
      throw new Error('Empty response from AI');
    }

    // Extract JSON array from response
    const match = aiResponse.match(/\[[\d,\s]+\]/);
    if (!match) {
      console.warn('AI response format unexpected:', aiResponse);
      // Fallback: try to parse the entire response
      try {
        return JSON.parse(aiResponse);
      } catch {
        throw new Error('Could not parse AI recommendations');
      }
    }

    const recommendedIds = JSON.parse(match[0]);
    
    // Validate that all IDs exist in our product list
    const validIds = recommendedIds.filter(id => 
      products.some(p => p.id === id)
    );

    return validIds.length > 0 ? validIds : [];
  } catch (error) {
    console.error('Groq API Error:', error);
    throw error;
  }
};

export const validateApiKey = (apiKey) => {
  return apiKey && apiKey.trim().length > 0;
};
