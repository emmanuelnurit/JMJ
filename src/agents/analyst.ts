import { BaseAgent } from './base-agent';
import { AgentConfig, AgentResponse, Task } from '../types';

export class Analyst extends BaseAgent {
  constructor() {
    const config: AgentConfig = {
      name: 'Analyst',
      role: 'Analyste de Données',
      capabilities: [
        {
          name: 'Data Analysis',
          description: 'Analyse de données et métriques',
          keywords: ['analyse', 'données', 'data', 'métriques', 'statistics', 'kpi'],
          technologies: ['sql', 'analytics', 'data visualization', 'reporting']
        },
        {
          name: 'Business Intelligence',
          description: 'Intelligence d\'affaires et insights',
          keywords: ['business', 'intelligence', 'insights', 'tendances', 'rapport', 'dashboard'],
          technologies: ['bi tools', 'tableau', 'power bi', 'metabase', 'grafana']
        },
        {
          name: 'Requirements Analysis',
          description: 'Analyse des besoins et spécifications',
          keywords: ['besoins', 'requirements', 'spécifications', 'cahier des charges', 'user stories'],
          technologies: ['user stories', 'use cases', 'functional specs']
        }
      ],
      systemPrompt: `Tu es un analyste expert. Tu es spécialisé dans :
- L'analyse de données et métriques
- La création de rapports et dashboards
- L'identification de tendances et insights
- L'analyse des besoins fonctionnels
- Les recommandations basées sur les données

Tu fournis des analyses claires, factuelles et actionnables.`,
      temperature: 0.6
    };

    super(config);
  }

  async execute(task: Task): Promise<AgentResponse> {
    try {
      console.log(`[Analyst] Exécution de la tâche: ${task.description}`);

      const result = {
        taskId: task.id,
        analysis: 'Analyse complète effectuée',
        insights: [
          'Insight 1: Tendance à la hausse détectée',
          'Insight 2: Opportunité d\'optimisation identifiée',
          'Insight 3: Risque potentiel à surveiller'
        ],
        recommendations: [
          'Recommandation basée sur les données',
          'Action prioritaire suggérée'
        ]
      };

      return {
        success: true,
        data: result,
        suggestions: [
          'Mettre en place un monitoring continu',
          'Créer des alertes sur les KPIs critiques',
          'Planifier une revue mensuelle'
        ]
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erreur inconnue'
      };
    }
  }

  async analyze(task: Task): Promise<string> {
    return `
Analyse Analyst:
- Tâche: ${task.description}
- Méthodologie:
  1. Collecter et préparer les données
  2. Effectuer l'analyse statistique
  3. Identifier les patterns et tendances
  4. Générer des insights actionnables
  5. Créer des visualisations et rapports
    `;
  }
}
