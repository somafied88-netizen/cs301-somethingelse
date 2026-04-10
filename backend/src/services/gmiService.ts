import axios from 'axios';

export interface GMIRequest {
  model?: string;
  messages: Array<{
    role: 'system' | 'user' | 'assistant';
    content: string;
  }>;
  temperature?: number;
  max_tokens?: number;
  stream?: boolean;
}

export interface GMIResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export class GMIService {
  private apiKey: string;
  private endpoint: string;
  private model: string;

  constructor() {
    this.apiKey = process.env.GMI_API_KEY || '';
    this.endpoint = process.env.GMI_API_ENDPOINT || 'https://api.gmi-serving.com/v1/chat/completions';
    this.model = process.env.GMI_MODEL || 'GLM-5.1-FP8';
  }

  async generateResponse(prompt: string, context?: string): Promise<string> {
    try {
      const messages: GMIRequest['messages'] = [
        {
          role: 'system',
          content: 'You are an AI assistant helping with CS301 project development. Provide helpful, accurate, and educational responses.'
        }
      ];

      if (context) {
        messages.push({
          role: 'user',
          content: `Context: ${context}`
        });
      }

      messages.push({
        role: 'user',
        content: prompt
      });

      const request: GMIRequest = {
        model: this.model,
        messages,
        temperature: 0.7,
        max_tokens: 2000,
        stream: false
      };

      const response = await axios.post<GMIResponse>(this.endpoint, request, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000
      });

      if (response.data.choices && response.data.choices.length > 0) {
        return response.data.choices[0].message.content;
      }

      throw new Error('No response from GMI API');

    } catch (error) {
      console.error('GMI API Error:', error);
      throw new Error(`Failed to generate response: ${error}`);
    }
  }

  async analyzeCode(code: string, language: string): Promise<{
    analysis: string;
    suggestions: string[];
    improvements: string[];
  }> {
    const prompt = `Analyze the following ${language} code and provide:
1. Code quality assessment
2. Potential improvements
3. Best practices recommendations
4. Security considerations

Code to analyze:
\`\`\`${language}
${code}
\`\`\`

Provide a detailed analysis with specific suggestions.`;

    try {
      const response = await this.generateResponse(prompt);
      
      // Parse the response to extract structured data
      const lines = response.split('\n');
      const analysis = lines.filter(line => line.includes('analysis') || line.includes('assessment')).join('\n');
      const suggestions = lines.filter(line => line.includes('suggestion') || line.includes('improvement')).slice(0, 5);
      const improvements = lines.filter(line => line.includes('improvement') || line.includes('best practice')).slice(0, 5);

      return {
        analysis,
        suggestions,
        improvements
      };
    } catch (error) {
      throw new Error(`Code analysis failed: ${error}`);
    }
  }

  async generateDocumentation(title: string, description: string, code?: string): Promise<string> {
    let prompt = `Generate comprehensive documentation for: ${title}

Description: ${description}`;

    if (code) {
      prompt += `\n\nCode:\n\`\`\`\n${code}\n\`\`\``;
    }

    prompt += `\n\nInclude:
1. Overview
2. Installation/Setup
3. Usage examples
4. API reference
5. Configuration options
6. Troubleshooting`;

    return this.generateResponse(prompt);
  }

  async getProjectInsights(projectData: {
    technologies: string[];
    features: string[];
    challenges: string[];
  }): Promise<{
    recommendations: string[];
    optimizations: string[];
    nextSteps: string[];
  }> {
    const prompt = `Analyze this CS301 project and provide insights:

Technologies: ${projectData.technologies.join(', ')}
Features: ${projectData.features.join(', ')}
Challenges: ${projectData.challenges.join(', ')}

Provide:
1. Architecture recommendations
2. Performance optimizations
3. Security improvements
4. Learning opportunities
5. Next development steps`;

    try {
      const response = await this.generateResponse(prompt);
      
      // Parse response for structured insights
      const recommendations = this.extractSection(response, 'recommendations') || [];
      const optimizations = this.extractSection(response, 'optimizations') || [];
      const nextSteps = this.extractSection(response, 'next steps') || [];

      return {
        recommendations,
        optimizations,
        nextSteps
      };
    } catch (error) {
      throw new Error(`Project insights generation failed: ${error}`);
    }
  }

  async assistWithProblem(problem: string, context?: string): Promise<{
    solution: string;
    explanation: string;
    resources: string[];
  }> {
    const prompt = `Help solve this CS301 project problem: ${problem}

${context ? `Context: ${context}` : ''}

Provide:
1. Step-by-step solution
2. Explanation of the approach
3. Code examples if applicable
4. Learning resources or references`;

    try {
      const response = await this.generateResponse(prompt);
      
      const solution = this.extractSection(response, 'solution')?.[0] || response;
      const explanation = this.extractSection(response, 'explanation')?.[0] || '';
      const resources = this.extractSection(response, 'resources') || [];

      return {
        solution,
        explanation,
        resources
      };
    } catch (error) {
      throw new Error(`Problem assistance failed: ${error}`);
    }
  }

  private extractSection(text: string, sectionName: string): string[] | null {
    const patterns = [
      new RegExp(`${sectionName}:?\\s*([\\s\\S]*?)(?=\\n\\d+\\.|$)`, 'i'),
      new RegExp(`${sectionName}:?\\s*([\\s\\S]*?)(?=\\n[A-Z]|$)`, 'i')
    ];

    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match && match[1]) {
        return match[1].split('\n')
          .map(line => line.trim())
          .filter(line => line.length > 0);
      }
    }

    return null;
  }

  async testConnection(): Promise<boolean> {
    try {
      await this.generateResponse('Test connection');
      return true;
    } catch (error) {
      console.error('GMI connection test failed:', error);
      return false;
    }
  }
}

export const gmiService = new GMIService();
