import { BaseAgent } from './base-agent';
import { AgentConfig, AgentResponse, Task } from '../types';

export class N8NSpecialist extends BaseAgent {
  constructor() {
    const config: AgentConfig = {
      name: 'N8N Specialist',
      role: 'Spécialiste Automation N8N',
      capabilities: [
        {
          name: 'Workflow Creation',
          description: 'Création de workflows d\'automation complexes',
          keywords: ['workflow', 'n8n', 'automation', 'automatisation', 'flux', 'processus'],
          technologies: ['n8n', 'webhooks', 'api integration', 'cron', 'triggers']
        },
        {
          name: 'Integration',
          description: 'Intégration de services et APIs tiers',
          keywords: ['intégration', 'integration', 'connecteur', 'api', 'webhook', 'sync'],
          technologies: ['rest api', 'graphql', 'oauth', 'webhooks', 'mqtt']
        },
        {
          name: 'Data Processing',
          description: 'Traitement et transformation de données',
          keywords: ['traitement', 'transformation', 'données', 'data', 'mapping', 'conversion'],
          technologies: ['json', 'xml', 'csv', 'data transformation', 'filtering']
        }
      ],
      systemPrompt: `Tu es un expert en automation avec N8N. Tu es spécialisé dans :
- La création de workflows d'automation complexes
- L'intégration de multiples services et APIs
- Le traitement et la transformation de données
- L'optimisation des performances des workflows
- La gestion des erreurs et retry logic

Tu crées des workflows robustes, efficaces et maintenables.`,
      temperature: 0.7
    };

    super(config);
  }

  async execute(task: Task): Promise<AgentResponse> {
    try {
      console.log(`[N8N Specialist] Exécution de la tâche: ${task.description}`);

      const result = {
        taskId: task.id,
        workflow: 'Workflow N8N créé',
        nodes: 'Nodes configurés',
        integrations: 'Intégrations API connectées'
      };

      return {
        success: true,
        data: result,
        suggestions: [
          'Ajouter la gestion d\'erreurs',
          'Configurer les notifications',
          'Optimiser les délais d\'exécution'
        ],
        nextSteps: [
          'Tester le workflow avec des données réelles',
          'Configurer le monitoring'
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
Analyse N8N Specialist:
- Tâche: ${task.description}
- Type de workflow: Automation/Integration
- Approche:
  1. Identifier les triggers et conditions
  2. Mapper les intégrations nécessaires
  3. Créer les nodes de traitement
  4. Configurer les transformations de données
  5. Ajouter la gestion d'erreurs et retry logic
    `;
  }
}
