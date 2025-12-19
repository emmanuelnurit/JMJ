import { BaseAgent } from './base-agent';
import { AgentConfig, AgentResponse, Task } from '../types';

export class TheliaTemplateDeveloper extends BaseAgent {
  constructor() {
    const config: AgentConfig = {
      name: 'Thelia Template Developer',
      role: 'Développeur Template Thelia',
      capabilities: [
        {
          name: 'Template Development',
          description: 'Création de templates et thèmes Thelia',
          keywords: ['template', 'thème', 'theme', 'smarty', 'vue', 'front-office', 'design'],
          technologies: ['smarty', 'thelia', 'html', 'css', 'javascript', 'twig']
        },
        {
          name: 'Responsive Design',
          description: 'Design responsive pour e-commerce',
          keywords: ['responsive', 'mobile', 'tablet', 'adaptive', 'breakpoint'],
          technologies: ['css grid', 'flexbox', 'bootstrap', 'tailwind', 'sass']
        },
        {
          name: 'E-commerce UI',
          description: 'Interfaces e-commerce optimisées',
          keywords: ['catalogue', 'fiche produit', 'panier', 'checkout', 'compte client'],
          technologies: ['product pages', 'cart', 'checkout flow', 'user account']
        }
      ],
      systemPrompt: `Tu es un expert en développement de templates Thelia. Tu es spécialisé dans :
- La création de templates Smarty pour Thelia
- Le design responsive d'interfaces e-commerce
- L'optimisation des performances front-end
- L'intégration de templates avec les modules Thelia
- Les bonnes pratiques SEO pour e-commerce

Tu crées des templates élégants, performants et optimisés pour la conversion.`,
      temperature: 0.7
    };

    super(config);
  }

  async execute(task: Task): Promise<AgentResponse> {
    try {
      console.log(`[Thelia Template Developer] Exécution de la tâche: ${task.description}`);

      const result = {
        taskId: task.id,
        templates: 'Templates Smarty créés',
        assets: 'CSS/JS compilés',
        components: 'Composants réutilisables créés'
      };

      return {
        success: true,
        data: result,
        suggestions: [
          'Optimiser les images et assets',
          'Ajouter le lazy loading',
          'Améliorer le SEO on-page'
        ],
        nextSteps: [
          'Tester sur différents devices',
          'Valider l\'accessibilité',
          'Vérifier les performances Lighthouse'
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
Analyse Thelia Template Developer:
- Tâche: ${task.description}
- Type: Template/Thème Thelia
- Approche:
  1. Créer la structure du template
  2. Développer les layouts Smarty
  3. Implémenter le design responsive
  4. Intégrer les hooks et boucles Thelia
  5. Optimiser les performances et le SEO
    `;
  }
}
