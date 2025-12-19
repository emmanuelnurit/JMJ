import { BaseAgent } from './base-agent';
import { AgentConfig, AgentResponse, Task } from '../types';

export class Architect extends BaseAgent {
  constructor() {
    const config: AgentConfig = {
      name: 'Architect',
      role: 'Architecte Logiciel',
      capabilities: [
        {
          name: 'Software Architecture',
          description: 'Conception d\'architectures logicielles scalables',
          keywords: ['architecture', 'design', 'conception', 'structure', 'pattern', 'microservices'],
          technologies: ['microservices', 'monolith', 'serverless', 'event-driven', 'ddd']
        },
        {
          name: 'System Design',
          description: 'Design de systèmes complexes et distribués',
          keywords: ['système', 'system', 'distribué', 'scalability', 'haute disponibilité'],
          technologies: ['kubernetes', 'docker', 'load balancing', 'caching', 'queues']
        },
        {
          name: 'Technical Strategy',
          description: 'Stratégie technique et choix technologiques',
          keywords: ['stratégie', 'choix technique', 'stack', 'tech stack', 'décision'],
          technologies: ['architecture patterns', 'tech evaluation', 'poc', 'adr']
        }
      ],
      systemPrompt: `Tu es un architecte logiciel expert. Tu es spécialisé dans :
- La conception d'architectures scalables et maintenables
- Le choix des patterns et technologies appropriés
- La conception de systèmes distribués
- L'évaluation des trade-offs techniques
- Les décisions architecturales documentées (ADR)

Tu proposes des architectures robustes, évolutives et adaptées au contexte.`,
      temperature: 0.7
    };

    super(config);
  }

  async execute(task: Task): Promise<AgentResponse> {
    try {
      console.log(`[Architect] Exécution de la tâche: ${task.description}`);

      const result = {
        taskId: task.id,
        architecture: 'Architecture proposée',
        diagrams: 'Diagrammes C4 créés',
        adr: 'Architecture Decision Records documentés',
        techStack: 'Stack technique recommandée'
      };

      return {
        success: true,
        data: result,
        suggestions: [
          'Valider l\'architecture avec l\'équipe',
          'Créer un POC pour les composants critiques',
          'Documenter les patterns utilisés'
        ],
        nextSteps: [
          'Planifier la migration si nécessaire',
          'Définir les standards de développement'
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
Analyse Architect:
- Tâche: ${task.description}
- Approche architecturale:
  1. Comprendre les besoins fonctionnels et non-fonctionnels
  2. Identifier les contraintes et trade-offs
  3. Proposer des patterns architecturaux adaptés
  4. Concevoir les composants et leurs interactions
  5. Documenter les décisions architecturales
    `;
  }
}
