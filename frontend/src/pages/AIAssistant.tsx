import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Tabs,
  Tab,
  CircularProgress,
  Alert,
  Chip,
  Paper,
  Divider,
} from '@mui/material';
import { SmartToy, Code, Description, Lightbulb, HelpOutline } from '@mui/icons-material';
import { gmiApi } from '@/services/gmiApi';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div hidden={value !== index} {...other}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export const AIAssistant: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState('');

  // Chat state
  const [prompt, setPrompt] = useState('');
  const [context, setContext] = useState('');

  // Code analysis state
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('typescript');

  // Documentation state
  const [docTitle, setDocTitle] = useState('');
  const [docDescription, setDocDescription] = useState('');

  // Problem assistance state
  const [problem, setProblem] = useState('');
  const [problemContext, setProblemContext] = useState('');

  const handleGenerateResponse = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError('');
    setResult('');
    try {
      const response = await gmiApi.generateResponse({ prompt, context });
      setResult(response.data?.response || 'No response generated');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to generate response');
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyzeCode = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setError('');
    setResult('');
    try {
      const response = await gmiApi.analyzeCode({ code, language });
      setResult(JSON.stringify(response.data, null, 2));
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to analyze code');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateDocs = async () => {
    if (!docTitle.trim()) return;
    setLoading(true);
    setError('');
    setResult('');
    try {
      const response = await gmiApi.generateDocumentation({
        title: docTitle,
        description: docDescription,
      });
      setResult(response.data?.documentation || 'No documentation generated');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to generate documentation');
    } finally {
      setLoading(false);
    }
  };

  const handleAssistProblem = async () => {
    if (!problem.trim()) return;
    setLoading(true);
    setError('');
    setResult('');
    try {
      const response = await gmiApi.assistWithProblem({
        problem,
        context: problemContext,
      });
      setResult(JSON.stringify(response.data, null, 2));
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to assist with problem');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        <SmartToy sx={{ mr: 1, verticalAlign: 'middle' }} />
        GMI AI Assistant
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Powered by GLM-5.1-FP8 — Ask questions, analyze code, generate docs, and get project help.
      </Typography>

      <Card>
        <Tabs
          value={tabValue}
          onChange={(_, newValue) => setTabValue(newValue)}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab icon={<SmartToy />} label="Chat" />
          <Tab icon={<Code />} label="Code Analysis" />
          <Tab icon={<Description />} label="Generate Docs" />
          <Tab icon={<HelpOutline />} label="Problem Help" />
        </Tabs>

        {/* Chat Tab */}
        <TabPanel value={tabValue} index={0}>
          <TextField
            fullWidth
            label="Ask the AI anything..."
            multiline
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Context (optional)"
            multiline
            rows={2}
            value={context}
            onChange={(e) => setContext(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Button
            variant="contained"
            onClick={handleGenerateResponse}
            disabled={loading || !prompt.trim()}
            startIcon={loading ? <CircularProgress size={20} /> : <SmartToy />}
          >
            Generate Response
          </Button>
        </TabPanel>

        {/* Code Analysis Tab */}
        <TabPanel value={tabValue} index={1}>
          <TextField
            fullWidth
            label="Programming Language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Paste your code here..."
            multiline
            rows={8}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            sx={{ mb: 2 }}
            InputProps={{ style: { fontFamily: 'monospace' } }}
          />
          <Button
            variant="contained"
            onClick={handleAnalyzeCode}
            disabled={loading || !code.trim()}
            startIcon={loading ? <CircularProgress size={20} /> : <Code />}
          >
            Analyze Code
          </Button>
        </TabPanel>

        {/* Generate Docs Tab */}
        <TabPanel value={tabValue} index={2}>
          <TextField
            fullWidth
            label="Document Title"
            value={docTitle}
            onChange={(e) => setDocTitle(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Description"
            multiline
            rows={3}
            value={docDescription}
            onChange={(e) => setDocDescription(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Button
            variant="contained"
            onClick={handleGenerateDocs}
            disabled={loading || !docTitle.trim()}
            startIcon={loading ? <CircularProgress size={20} /> : <Description />}
          >
            Generate Documentation
          </Button>
        </TabPanel>

        {/* Problem Help Tab */}
        <TabPanel value={tabValue} index={3}>
          <TextField
            fullWidth
            label="Describe your problem..."
            multiline
            rows={3}
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Additional context (optional)"
            multiline
            rows={2}
            value={problemContext}
            onChange={(e) => setProblemContext(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Button
            variant="contained"
            onClick={handleAssistProblem}
            disabled={loading || !problem.trim()}
            startIcon={loading ? <CircularProgress size={20} /> : <HelpOutline />}
          >
            Get Help
          </Button>
        </TabPanel>
      </Card>

      {/* Results Section */}
      {(error || result) && (
        <Box sx={{ mt: 3 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          {result && (
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                <Lightbulb sx={{ mr: 1, verticalAlign: 'middle' }} />
                AI Response
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Box
                sx={{
                  whiteSpace: 'pre-wrap',
                  fontFamily: 'monospace',
                  fontSize: '0.9rem',
                  lineHeight: 1.6,
                  maxHeight: '500px',
                  overflow: 'auto',
                }}
              >
                {result}
              </Box>
            </Paper>
          )}
        </Box>
      )}

      {/* Status Chips */}
      <Box sx={{ mt: 3, display: 'flex', gap: 1 }}>
        <Chip label="GLM-5.1-FP8" color="primary" variant="outlined" />
        <Chip label="GMI Cloud API" color="secondary" variant="outlined" />
        <Chip label="Hybrid Architecture" variant="outlined" />
      </Box>
    </Container>
  );
};
