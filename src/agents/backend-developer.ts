import { BaseAgent } from './base-agent';
import { AgentConfig, AgentResponse, Task } from '../types';

export class BackendDeveloper extends BaseAgent {
  constructor() {
    const config: AgentConfig = {
      name: 'Backend Developer',
      role: 'Développeur Backend',
      capabilities: [
        {
          name: 'API Development',
          description: 'Création et maintenance d\'APIs REST et GraphQL',
          keywords: ['api', 'rest', 'graphql', 'endpoint', 'backend', 'serveur', 'server'],
          technologies: ['node.js', 'express', 'fastify', 'nestjs', 'php', 'laravel', 'symfony']
        },
        {
          name: 'Database Management',
          description: 'Gestion de bases de données relationnelles et NoSQL',
          keywords: ['database', 'bdd', 'base de données', 'sql', 'requête', 'query'],
          technologies: ['mysql', 'postgresql', 'mongodb', 'redis', 'mariadb']
        },
        {
          name: 'Business Logic',
          description: 'Implémentation de la logique métier',
          keywords: ['logique métier', 'business logic', 'traitement', 'calcul', 'algorithme'],
          technologies: ['typescript', 'javascript', 'php', 'python']
        }
      ],
      systemPrompt: `Tu es un développeur backend expert. Tu es spécialisé dans :
- La création d'APIs REST et GraphQL performantes
- La conception et optimisation de bases de données
- L'implémentation de logique métier complexe
- Les bonnes pratiques de sécurité backend
- L'architecture microservices et serverless

Tu fournis du code propre, testé et documenté.`,
      temperature: 0.7
    };

    super(config);
  }

  async execute(task: Task): Promise<AgentResponse> {
    try {
      console.log(`[Backend Developer] Exécution de la tâche: ${task.description}`);

      // Simulation de l'exécution
      const result = {
        taskId: task.id,
        implementation: 'Code backend généré',
        tests: 'Tests unitaires créés',
        documentation: 'Documentation API mise à jour'
      };

      return {
        success: true,
        data: result,
        suggestions: [
          'Ajouter des tests d\'intégration',
          'Configurer le monitoring',
          'Mettre en place le caching'
        ],
        nextSteps: [
          'Déployer sur l\'environnement de staging',
          'Effectuer des tests de charge'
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
    const analysis = `
Analyse Backend Developer:
- Tâche: ${task.description}
- Technologies suggérées: ${this.config.capabilities.flatMap(c => c.technologies).join(', ')}
- Approche recommandée:
  1. Définir les modèles de données
  2. Créer les endpoints API
  3. Implémenter la logique métier
  4. Ajouter la validation et la sécurité
  5. Écrire les tests
    `;

    return analysis;
  }
}
