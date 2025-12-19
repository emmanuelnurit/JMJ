import { AnalysisResult, Task } from '../types';

/**
 * Analyseur de tâches intelligent
 * Décompose les demandes complexes en tâches atomiques
 */
export class TaskAnalyzer {
  /**
   * Analyse une demande utilisateur et la décompose en tâches
   */
  async analyze(request: string): Promise<AnalysisResult> {
    const lowercaseRequest = request.toLowerCase();

    // Détection des domaines impliqués
    const domains = this.detectDomains(lowercaseRequest);

    // Détection de la complexité
    const complexity = this.estimateComplexity(request, domains);

    // Génération des tâches
    const tasks = this.generateTasks(request, domains);

    // Suggestion d'agents
    const suggestedAgents = this.suggestAgents(domains, tasks);

    // Extraction de l'intention
    const intent = this.extractIntent(request);

    return {
      intent,
      complexity,
      domains,
      suggestedAgents,
      estimatedSteps: tasks.length,
      tasks
    };
  }

  /**
   * Détecte les domaines techniques impliqués
   */
  private detectDomains(request: string): string[] {
    const domains: string[] = [];

    const domainPatterns = {
      'backend': ['api', 'backend', 'serveur', 'server', 'database', 'bdd'],
      'frontend': ['frontend', 'interface', 'ui', 'page', 'composant', 'vue'],
      'design': ['design', 'maquette', 'mockup', 'ux', 'interface'],
      'n8n': ['n8n', 'workflow', 'automation', 'automatisation'],
      'thelia-module': ['module thelia', 'extension thelia', 'plugin thelia'],
      'thelia-template': ['template thelia', 'thème thelia', 'theme thelia'],
      'analysis': ['analyse', 'rapport', 'données', 'métriques'],
      'architecture': ['architecture', 'conception', 'design pattern']
    };

    for (const [domain, patterns] of Object.entries(domainPatterns)) {
      if (patterns.some(pattern => request.includes(pattern))) {
        domains.push(domain);
      }
    }

    return domains.length > 0 ? domains : ['general'];
  }

  /**
   * Estime la complexité de la demande
   */
  private estimateComplexity(request: string, domains: string[]): 'simple' | 'moderate' | 'complex' {
    let complexityScore = 0;

    // Plus il y a de domaines, plus c'est complexe
    complexityScore += domains.length * 2;

    // Détection de mots-clés de complexité
    const complexKeywords = ['intégration', 'synchronisation', 'workflow', 'système', 'complet'];
    complexKeywords.forEach(keyword => {
      if (request.toLowerCase().includes(keyword)) {
        complexityScore += 1;
      }
    });

    // Longueur de la demande
    if (request.length > 200) complexityScore += 2;
    else if (request.length > 100) complexityScore += 1;

    if (complexityScore <= 3) return 'simple';
    if (complexityScore <= 6) return 'moderate';
    return 'complex';
  }

  /**
   * Génère les tâches à partir de la demande
   */
  private generateTasks(request: string, domains: string[]): Task[] {
    const tasks: Task[] = [];
    let taskId = 1;

    // Tâche d'analyse initiale (toujours présente)
    tasks.push({
      id: `task-${taskId++}`,
      description: `Analyser les besoins: ${request}`,
      priority: 'high',
      status: 'pending',
      dependencies: []
    });

    // Génération de tâches par domaine
    domains.forEach(domain => {
      switch (domain) {
        case 'backend':
          tasks.push({
            id: `task-${taskId++}`,
            description: 'Concevoir et implémenter l\'API backend',
            priority: 'high',
            status: 'pending',
            dependencies: [`task-1`]
          });
          tasks.push({
            id: `task-${taskId++}`,
            description: 'Configurer la base de données et les modèles',
            priority: 'high',
            status: 'pending',
            dependencies: [`task-1`]
          });
          break;

        case 'frontend':
          tasks.push({
            id: `task-${taskId++}`,
            description: 'Créer les composants et interfaces utilisateur',
            priority: 'high',
            status: 'pending',
            dependencies: [`task-1`]
          });
          break;

        case 'design':
          tasks.push({
            id: `task-${taskId++}`,
            description: 'Créer les maquettes et le design system',
            priority: 'medium',
            status: 'pending',
            dependencies: [`task-1`]
          });
          break;

        case 'n8n':
          tasks.push({
            id: `task-${taskId++}`,
            description: 'Concevoir et créer le workflow n8n',
            priority: 'high',
            status: 'pending',
            dependencies: [`task-1`]
          });
          break;

        case 'thelia-module':
          tasks.push({
            id: `task-${taskId++}`,
            description: 'Développer le module Thelia',
            priority: 'high',
            status: 'pending',
            dependencies: [`task-1`]
          });
          break;

        case 'thelia-template':
          tasks.push({
            id: `task-${taskId++}`,
            description: 'Créer le template Thelia',
            priority: 'high',
            status: 'pending',
            dependencies: [`task-1`]
          });
          break;
      }
    });

    // Tâche de revue critique
    tasks.push({
      id: `task-${taskId++}`,
      description: 'Revue critique et optimisations',
      priority: 'medium',
      status: 'pending',
      dependencies: tasks.slice(1).map(t => t.id)
    });

    // Tâche de tests et validation
    tasks.push({
      id: `task-${taskId++}`,
      description: 'Tests et validation finale',
      priority: 'high',
      status: 'pending',
      dependencies: [`task-${taskId - 1}`]
    });

    return tasks;
  }

  /**
   * Suggère les agents appropriés
   */
  private suggestAgents(domains: string[], tasks: Task[]): string[] {
    const agents: Set<string> = new Set();

    // Toujours inclure l'analyste pour la tâche d'analyse initiale
    agents.add('analyst');

    // Mapping domaine -> agent
    const domainAgentMap: Record<string, string> = {
      'backend': 'backend-developer',
      'frontend': 'frontend-developer',
      'design': 'designer',
      'n8n': 'n8n-specialist',
      'thelia-module': 'thelia-module-developer',
      'thelia-template': 'thelia-template-developer',
      'architecture': 'architect'
    };

    domains.forEach(domain => {
      const agent = domainAgentMap[domain];
      if (agent) {
        agents.add(agent);
      }
    });

    // Toujours inclure le critical thinker pour la revue
    agents.add('critical-thinker');

    return Array.from(agents);
  }

  /**
   * Extrait l'intention principale de la demande
   */
  private extractIntent(request: string): string {
    const lowercaseRequest = request.toLowerCase();

    if (lowercaseRequest.includes('créer') || lowercaseRequest.includes('développer')) {
      return 'create';
    }
    if (lowercaseRequest.includes('modifier') || lowercaseRequest.includes('mettre à jour')) {
      return 'update';
    }
    if (lowercaseRequest.includes('analyser') || lowercaseRequest.includes('étudier')) {
      return 'analyze';
    }
    if (lowercaseRequest.includes('optimiser') || lowercaseRequest.includes('améliorer')) {
      return 'optimize';
    }
    if (lowercaseRequest.includes('corriger') || lowercaseRequest.includes('réparer')) {
      return 'fix';
    }

    return 'general';
  }
}
