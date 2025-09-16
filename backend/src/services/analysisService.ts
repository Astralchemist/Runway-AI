// AI service integration - configure your preferred AI provider
// import OpenAI from 'openai';

interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category?: string;
}

interface AnalysisResult {
  currentRunway: number;
  monthlyBurnRate: number;
  spendingCategories: {
    category: string;
    amount: number;
    percentage: number;
  }[];
  predictions: {
    nextMonthSpending: number;
    runwayInMonths: number;
    recommendedActions: string[];
  };
}

class AnalysisService {
  // private aiClient: any; // Configure your AI service client here

  constructor() {
    // Initialize your AI service client
    // this.aiClient = new YourAIService({
    //   apiKey: process.env.AI_API_KEY,
    // });
  }

  async analyzeTransactions(transactions: Transaction[]): Promise<AnalysisResult> {
    try {
      const transactionSummary = this.prepareTransactionData(transactions);
      const analysis = await this.requestAIAnalysis(transactionSummary);
      return this.formatAnalysisResponse(analysis);
    } catch (error) {
      throw new Error(`Analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private prepareTransactionData(transactions: Transaction[]) {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const expensesByCategory = this.categorizeExpenses(transactions);
    
    const monthlyBreakdown = this.getMonthlyBreakdown(transactions);

    return {
      totalIncome,
      totalExpenses,
      netCashFlow: totalIncome - totalExpenses,
      expensesByCategory,
      monthlyBreakdown,
      transactionCount: transactions.length,
      dateRange: {
        start: Math.min(...transactions.map(t => new Date(t.date).getTime())),
        end: Math.max(...transactions.map(t => new Date(t.date).getTime()))
      }
    };
  }

  private categorizeExpenses(transactions: Transaction[]) {
    const categories: { [key: string]: number } = {};
    
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        const category = this.inferCategory(t.description) || 'Other';
        categories[category] = (categories[category] || 0) + t.amount;
      });

    return categories;
  }

  private inferCategory(description: string): string {
    const lowerDesc = description.toLowerCase();
    
    if (lowerDesc.includes('rent') || lowerDesc.includes('mortgage')) return 'Housing';
    if (lowerDesc.includes('grocery') || lowerDesc.includes('food') || lowerDesc.includes('restaurant')) return 'Food';
    if (lowerDesc.includes('gas') || lowerDesc.includes('uber') || lowerDesc.includes('transport')) return 'Transportation';
    if (lowerDesc.includes('utility') || lowerDesc.includes('electric') || lowerDesc.includes('water')) return 'Utilities';
    if (lowerDesc.includes('netflix') || lowerDesc.includes('spotify') || lowerDesc.includes('entertainment')) return 'Entertainment';
    if (lowerDesc.includes('software') || lowerDesc.includes('saas') || lowerDesc.includes('subscription')) return 'Software';
    if (lowerDesc.includes('marketing') || lowerDesc.includes('ads') || lowerDesc.includes('advertising')) return 'Marketing';
    
    return 'Other';
  }

  private getMonthlyBreakdown(transactions: Transaction[]) {
    const monthlyData: { [key: string]: { income: number; expenses: number } } = {};
    
    transactions.forEach(t => {
      const monthKey = new Date(t.date).toISOString().substring(0, 7); // YYYY-MM
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { income: 0, expenses: 0 };
      }
      
      if (t.type === 'income') {
        monthlyData[monthKey].income += t.amount;
      } else {
        monthlyData[monthKey].expenses += t.amount;
      }
    });

    return monthlyData;
  }

  private async requestAIAnalysis(data: any): Promise<string> {
    const prompt = `
Analyze the following financial transaction data and provide insights about spending patterns, burn rate, and cash flow predictions.

Transaction Data:
- Total Income: $${data.totalIncome.toLocaleString()}
- Total Expenses: $${data.totalExpenses.toLocaleString()}
- Net Cash Flow: $${data.netCashFlow.toLocaleString()}
- Transaction Count: ${data.transactionCount}

Expenses by Category:
${Object.entries(data.expensesByCategory).map(([cat, amount]: [string, any]) => `- ${cat}: $${amount.toLocaleString()}`).join('\n')}

Monthly Breakdown:
${Object.entries(data.monthlyBreakdown).map(([month, data]: [string, any]) => 
  `- ${month}: Income $${data.income.toLocaleString()}, Expenses $${data.expenses.toLocaleString()}, Net: $${(data.income - data.expenses).toLocaleString()}`
).join('\n')}

Please provide a JSON response with the following structure:
{
  "currentRunway": <number of months current cash can sustain current burn rate>,
  "monthlyBurnRate": <average monthly expenses>,
  "spendingCategories": [
    {
      "category": "string",
      "amount": number,
      "percentage": number
    }
  ],
  "predictions": {
    "nextMonthSpending": <predicted spending for next month>,
    "runwayInMonths": <estimated runway in months>,
    "recommendedActions": ["array of actionable recommendations"]
  }
}

Focus on:
1. Identifying the current monthly burn rate
2. Calculating runway based on current cash flow patterns
3. Analyzing spending categories and their trends
4. Providing actionable recommendations for improving financial runway
5. Predicting future spending based on historical patterns

Please ensure the response is valid JSON only, without any additional text or markdown formatting.
    `;

    // TODO: Replace with your AI service implementation
    // Example for OpenAI:
    // const response = await this.aiClient.chat.completions.create({
    //   model: 'gpt-4',
    //   messages: [{ role: 'user', content: prompt }],
    //   max_tokens: 2000
    // });
    // return response.choices[0].message.content;

    // Mock response for development - replace with actual AI service
    return JSON.stringify({
      currentRunway: 18,
      monthlyBurnRate: data.totalExpenses / 12,
      spendingCategories: Object.entries(data.expensesByCategory).map(([category, amount]: [string, any]) => ({
        category,
        amount,
        percentage: ((amount / data.totalExpenses) * 100).toFixed(1)
      })),
      trends: {
        spendingTrend: 'increasing',
        cashFlowTrend: 'stable'
      },
      recommendedActions: [
        'Review and optimize largest expense categories',
        'Consider implementing cost-cutting measures',
        'Diversify revenue streams'
      ]
    });
  }

  private formatAnalysisResponse(aiResponse: string): AnalysisResult {
    try {
      // Clean the response in case AI returns markdown or extra formatting
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      const jsonString = jsonMatch ? jsonMatch[0] : aiResponse;
      
      const parsed = JSON.parse(jsonString);
      
      // Validate and ensure all required fields are present
      const result: AnalysisResult = {
        currentRunway: parsed.currentRunway || 0,
        monthlyBurnRate: parsed.monthlyBurnRate || 0,
        spendingCategories: parsed.spendingCategories || [],
        predictions: {
          nextMonthSpending: parsed.predictions?.nextMonthSpending || 0,
          runwayInMonths: parsed.predictions?.runwayInMonths || 0,
          recommendedActions: parsed.predictions?.recommendedActions || []
        }
      };

      return result;
    } catch (error) {
      throw new Error(`Failed to parse AI response: ${error instanceof Error ? error.message : 'Invalid JSON'}`);
    }
  }
}

export default AnalysisService;
export { Transaction, AnalysisResult };