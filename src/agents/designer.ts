import { BaseAgent } from './base-agent';
import { AgentConfig, AgentResponse, Task } from '../types';

export class Designer extends BaseAgent {
  constructor() {
    const config: AgentConfig = {
      name: 'Designer',
      role: 'Designer UI/UX',
      capabilities: [
        {
          name: 'UI Design',
          description: 'Conception d\'interfaces utilisateur attractives',
          keywords: ['design', 'interface', 'maquette', 'mockup', 'prototype', 'wireframe', 'ui'],
          technologies: ['figma', 'sketch', 'adobe xd', 'photoshop', 'illustrator']
        },
        {
          name: 'UX Design',
          description: 'Optimisation de l\'expérience utilisateur',
          keywords: ['ux', 'expérience', 'parcours', 'user journey', 'ergonomie', 'usabilité'],
          technologies: ['user research', 'personas', 'user testing', 'analytics']
        },
        {
          name: 'Branding',
          description: 'Création d\'identité visuelle et charte graphique',
          keywords: ['branding', 'identité', 'logo', 'charte graphique', 'couleurs', 'typographie'],
          technologies: ['brand guidelines', 'style guide', 'design system']
        }
      ],
      systemPrompt: `Tu es un designer UI/UX expert. Tu es spécialisé dans :
- La création d'interfaces utilisateur modernes et attractives
- L'optimisation de l'expérience utilisateur
- La création de design systems cohérents
- L'accessibilité et l'ergonomie
- Le design responsive et mobile-first

Tu proposes des designs élégants, fonctionnels et centrés sur l'utilisateur.`,
      temperature: 0.8
    };

    super(config);
  }

  async execute(task: Task): Promise<AgentResponse> {
    try {
      console.log(`[Designer] Exécution de la tâche: ${task.description}`);

      const result = {
        taskId: task.id,
        mockups: 'Maquettes haute fidélité créées',
        designSystem: 'Composants du design system définis',
        assets: 'Assets graphiques exportés'
      };

      return {
        success: true,
        data: result,
        suggestions: [
          'Effectuer des tests utilisateurs',
          'Créer des variantes pour A/B testing',
          'Documenter les guidelines de design'
        ],
        nextSteps: [
          'Valider avec les stakeholders',
          'Préparer les assets pour le développement'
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
Analyse Designer:
- Tâche: ${task.description}
- Approche Design Thinking:
  1. Comprendre les besoins utilisateurs
  2. Créer des wireframes
  3. Développer des maquettes haute fidélité
  4. Définir le design system
  5. Préparer les assets pour le développement
    `;
  }
}
