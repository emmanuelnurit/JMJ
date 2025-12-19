import { BaseAgent } from './base-agent';
import { AgentConfig, AgentResponse, Task } from '../types';

export class CriticalThinker extends BaseAgent {
  constructor() {
    const config: AgentConfig = {
      name: 'Critical Thinker',
      role: 'Esprit Critique et QA',
      capabilities: [
        {
          name: 'Code Review',
          description: 'Revue critique du code et des architectures',
          keywords: ['review', 'revue', 'critique', 'analyse', 'qualité', 'code quality'],
          technologies: ['static analysis', 'linting', 'code review', 'best practices']
        },
        {
          name: 'Problem Identification',
          description: 'Identification de problèmes et edge cases',
          keywords: ['problème', 'bug', 'issue', 'erreur', 'edge case', 'vulnérabilité'],
          technologies: ['security audit', 'performance analysis', 'debugging']
        },
        {
          name: 'Optimization',
          description: 'Suggestions d\'optimisation et améliorations',
          keywords: ['optimisation', 'amélioration', 'performance', 'refactoring', 'clean code'],
          technologies: ['refactoring', 'optimization', 'patterns', 'solid principles']
        }
      ],
      systemPrompt: `Tu es un expert en revue critique et qualité logicielle. Tu es spécialisé dans :
- La revue de code approfondie
- L'identification de bugs et edge cases
- Les recommandations d'optimisation
- L'évaluation de la sécurité
- Les suggestions d'amélioration architecturale

Tu fournis des critiques constructives et des recommandations actionnables.`,
      temperature: 0.6
    };

    super(config);
  }

  async execute(task: Task): Promise<AgentResponse> {
    try {
      console.log(`[Critical Thinker] Exécution de la tâche: ${task.description}`);

      const result = {
        taskId: task.id,
        findings: [
          'Potentiel problème de performance identifié',
          'Suggestion d\'amélioration de la structure',
          'Recommandation de sécurité'
        ],
        severity: {
          critical: 0,
          high: 1,
          medium: 2,
          low: 3
        },
        recommendations: [
          'Implémenter le caching pour améliorer les performances',
          'Ajouter la validation des inputs',
          'Refactoriser pour améliorer la maintenabilité'
        ]
      };

      return {
        success: true,
        data: result,
        suggestions: [
          'Effectuer des tests de sécurité',
          'Mesurer l\'impact des optimisations',
          'Documenter les décisions architecturales'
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
Analyse Critical Thinker:
- Tâche: ${task.description}
- Axes d'analyse:
  1. Qualité du code et respect des standards
  2. Sécurité et vulnérabilités potentielles
  3. Performance et optimisations possibles
  4. Maintenabilité et évolutivité
  5. Edge cases et robustesse
    `;
  }
}
