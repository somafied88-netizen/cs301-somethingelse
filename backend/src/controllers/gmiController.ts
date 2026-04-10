import { Request, Response } from 'express';
import { gmiService } from '@/services/gmiService';
import { logger } from '@/utils/logger';

export const generateResponse = async (req: Request, res: Response): Promise<void> => {
  try {
    const { prompt, context } = req.body;

    if (!prompt) {
      res.status(400).json({
        success: false,
        error: 'Prompt is required'
      });
      return;
    }

    const response = await gmiService.generateResponse(prompt, context);

    res.status(200).json({
      success: true,
      data: {
        response,
        model: process.env.GMI_MODEL || 'glm-5-1-fp8'
      }
    });
  } catch (error) {
    logger.error('GMI generate response error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate AI response'
    });
  }
};

export const analyzeCode = async (req: Request, res: Response): Promise<void> => {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      res.status(400).json({
        success: false,
        error: 'Code and language are required'
      });
      return;
    }

    const analysis = await gmiService.analyzeCode(code, language);

    res.status(200).json({
      success: true,
      data: analysis
    });
  } catch (error) {
    logger.error('GMI code analysis error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to analyze code'
    });
  }
};

export const generateDocumentation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, code } = req.body;

    if (!title || !description) {
      res.status(400).json({
        success: false,
        error: 'Title and description are required'
      });
      return;
    }

    const documentation = await gmiService.generateDocumentation(title, description, code);

    res.status(200).json({
      success: true,
      data: { documentation }
    });
  } catch (error) {
    logger.error('GMI documentation generation error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate documentation'
    });
  }
};

export const getProjectInsights = async (req: Request, res: Response): Promise<void> => {
  try {
    const { technologies, features, challenges } = req.body;

    if (!technologies || !features) {
      res.status(400).json({
        success: false,
        error: 'Technologies and features are required'
      });
      return;
    }

    const insights = await gmiService.getProjectInsights({
      technologies,
      features,
      challenges: challenges || []
    });

    res.status(200).json({
      success: true,
      data: insights
    });
  } catch (error) {
    logger.error('GMI project insights error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get project insights'
    });
  }
};

export const assistWithProblem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { problem, context } = req.body;

    if (!problem) {
      res.status(400).json({
        success: false,
        error: 'Problem description is required'
      });
      return;
    }

    const assistance = await gmiService.assistWithProblem(problem, context);

    res.status(200).json({
      success: true,
      data: assistance
    });
  } catch (error) {
    logger.error('GMI problem assistance error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to assist with problem'
    });
  }
};

export const testConnection = async (req: Request, res: Response): Promise<void> => {
  try {
    const isConnected = await gmiService.testConnection();

    res.status(200).json({
      success: true,
      data: {
        connected: isConnected,
        model: process.env.GMI_MODEL || 'GLM-5.1-FP8',
        endpoint: process.env.GMI_API_ENDPOINT || 'https://api.gmi-serving.com/v1/chat/completions'
      }
    });
  } catch (error) {
    logger.error('GMI connection test error:', error);
    res.status(500).json({
      success: false,
      error: 'GMI connection test failed'
    });
  }
};
