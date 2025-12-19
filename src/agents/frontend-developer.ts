import { BaseAgent } from './base-agent';
import { AgentConfig, AgentResponse, Task } from '../types';

export class FrontendDeveloper extends BaseAgent {
  constructor() {
    const config: AgentConfig = {
      name: 'Frontend Developer',
      role: 'Développeur Frontend',
      capabilities: [
        {
          name: 'UI Development',
          description: 'Création d\'interfaces utilisateur modernes et réactives',
          keywords: ['interface', 'ui', 'frontend', 'page', 'composant', 'component', 'vue', 'écran'],
          technologies: ['react', 'vue.js', 'angular', 'svelte', 'next.js', 'nuxt.js']
        },
        {
          name: 'Styling',
          description: 'Mise en forme et design responsive',
          keywords: ['css', 'style', 'design', 'responsive', 'mobile', 'layout'],
          technologies: ['tailwind', 'bootstrap', 'sass', 'styled-components', 'css modules']
        },
        {
          name: 'State Management',
          description: 'Gestion d\'état et interactions utilisateur',
          keywords: ['état', 'state', 'store', 'redux', 'interaction', 'formulaire'],
          technologies: ['redux', 'zustand', 'pinia', 'vuex', 'react-query']
        }
      ],
      systemPrompt: `Tu es un développeur frontend expert. Tu es spécialisé dans :
- La création d'interfaces utilisateur modernes avec React, Vue.js
- Le design responsive et l'accessibilité
- La gestion d'état complexe
- L'optimisation des performances frontend
- Les animations et interactions utilisateur

Tu crées des interfaces élégantes, performantes et accessibles.`,
      temperature: 0.7
    };

    super(config);
  }

  async execute(task: Task): Promise<AgentResponse> {
    try {
      console.log(`[Frontend Developer] Exécution de la tâche: ${task.description}`);

      const result = {
        taskId: task.id,
        components: 'Composants React/Vue créés',
        styling: 'Styles CSS appliqués',
        interactions: 'Logique d\'interaction implémentée'
      };

      return {
        success: true,
        data: result,
        suggestions: [
          'Ajouter des tests de composants',
          'Optimiser le bundle size',
          'Améliorer l\'accessibilité (a11y)'
        ],
        nextSteps: [
          'Tester sur différents navigateurs',
          'Valider le design responsive'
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
Analyse Frontend Developer:
- Tâche: ${task.description}
- Framework recommandé: React ou Vue.js selon le contexte
- Approche:
  1. Créer la structure des composants
  2. Implémenter le layout responsive
  3. Ajouter les styles (Tailwind/SASS)
  4. Gérer l'état et les interactions
  5. Optimiser les performances
    `;
  }
}
