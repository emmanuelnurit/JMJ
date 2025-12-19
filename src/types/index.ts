/**
 * Types et interfaces pour Jean Michel Jarvis
 */

export interface Task {
  id: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  assignedAgent?: string;
  dependencies: string[];
  result?: any;
  metadata?: Record<string, any>;
}

export interface AnalysisResult {
  intent: string;
  complexity: 'simple' | 'moderate' | 'complex';
  domains: string[];
  suggestedAgents: string[];
  estimatedSteps: number;
  tasks: Task[];
}

export interface AgentCapability {
  name: string;
  description: string;
  keywords: string[];
  technologies: string[];
}

export interface AgentResponse {
  success: boolean;
  data?: any;
  error?: string;
  suggestions?: string[];
  nextSteps?: string[];
}

export interface ExecutionPlan {
  id: string;
  originalRequest: string;
  analysis: AnalysisResult;
  tasks: Task[];
  assignedAgents: Map<string, string>;
  status: 'planning' | 'executing' | 'completed' | 'failed';
  results: Map<string, AgentResponse>;
}

export interface AgentConfig {
  name: string;
  role: string;
  capabilities: AgentCapability[];
  systemPrompt: string;
  temperature?: number;
}

export enum AgentType {
  BACKEND_DEVELOPER = 'backend-developer',
  FRONTEND_DEVELOPER = 'frontend-developer',
  DESIGNER = 'designer',
  N8N_SPECIALIST = 'n8n-specialist',
  THELIA_MODULE_DEVELOPER = 'thelia-module-developer',
  THELIA_TEMPLATE_DEVELOPER = 'thelia-template-developer',
  CRITICAL_THINKER = 'critical-thinker',
  ANALYST = 'analyst',
  ARCHITECT = 'architect'
}
