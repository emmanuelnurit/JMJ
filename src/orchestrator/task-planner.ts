import { Task, ExecutionPlan, AnalysisResult } from '../types';
import { v4 as uuidv4 } from 'uuid';

/**
 * Planificateur de tâches
 * Organise l'exécution des tâches et gère les dépendances
 */
export class TaskPlanner {
  /**
   * Crée un plan d'exécution à partir de l'analyse
   */
  createExecutionPlan(request: string, analysis: AnalysisResult): ExecutionPlan {
    const plan: ExecutionPlan = {
      id: uuidv4(),
      originalRequest: request,
      analysis,
      tasks: analysis.tasks,
      assignedAgents: new Map(),
      status: 'planning',
      results: new Map()
    };

    // Assigner les agents aux tâches
    this.assignAgentsToTasks(plan);

    return plan;
  }

  /**
   * Assigne les agents appropriés à chaque tâche
   */
  private assignAgentsToTasks(plan: ExecutionPlan): void {
    plan.tasks.forEach(task => {
      const agent = this.selectBestAgent(task, plan.analysis.suggestedAgents);
      if (agent) {
        plan.assignedAgents.set(task.id, agent);
      }
    });
  }

  /**
   * Sélectionne le meilleur agent pour une tâche
   */
  private selectBestAgent(task: Task, suggestedAgents: string[]): string | null {
    const taskDescription = task.description.toLowerCase();

    // Mapping de mots-clés vers agents
    const agentKeywords: Record<string, string[]> = {
      'analyst': ['analyser', 'analyse', 'besoins', 'étudier'],
      'architect': ['concevoir', 'architecture', 'design pattern'],
      'backend-developer': ['api', 'backend', 'database', 'serveur'],
      'frontend-developer': ['interface', 'composant', 'ui', 'frontend'],
      'designer': ['maquette', 'design', 'mockup'],
      'n8n-specialist': ['workflow', 'n8n', 'automation'],
      'thelia-module-developer': ['module thelia'],
      'thelia-template-developer': ['template thelia', 'thème'],
      'critical-thinker': ['revue', 'critique', 'optimisation', 'tests']
    };

    // Trouver l'agent avec le plus de correspondances
    let bestAgent: string | null = null;
    let maxScore = 0;

    for (const [agent, keywords] of Object.entries(agentKeywords)) {
      if (!suggestedAgents.includes(agent)) continue;

      const score = keywords.filter(keyword =>
        taskDescription.includes(keyword)
      ).length;

      if (score > maxScore) {
        maxScore = score;
        bestAgent = agent;
      }
    }

    return bestAgent || suggestedAgents[0] || 'analyst';
  }

  /**
   * Retourne les tâches prêtes à être exécutées
   */
  getExecutableTasks(plan: ExecutionPlan): Task[] {
    return plan.tasks.filter(task => {
      // Tâche déjà terminée ou en cours
      if (task.status === 'completed' || task.status === 'in_progress') {
        return false;
      }

      // Vérifier que toutes les dépendances sont complétées
      return task.dependencies.every(depId => {
        const depTask = plan.tasks.find(t => t.id === depId);
        return depTask?.status === 'completed';
      });
    });
  }

  /**
   * Met à jour le statut d'une tâche
   */
  updateTaskStatus(plan: ExecutionPlan, taskId: string, status: Task['status']): void {
    const task = plan.tasks.find(t => t.id === taskId);
    if (task) {
      task.status = status;
    }

    // Mettre à jour le statut global du plan
    this.updatePlanStatus(plan);
  }

  /**
   * Met à jour le statut global du plan
   */
  private updatePlanStatus(plan: ExecutionPlan): void {
    const allCompleted = plan.tasks.every(t => t.status === 'completed');
    const anyFailed = plan.tasks.some(t => t.status === 'failed');

    if (allCompleted) {
      plan.status = 'completed';
    } else if (anyFailed) {
      plan.status = 'failed';
    } else if (plan.status === 'planning') {
      plan.status = 'executing';
    }
  }

  /**
   * Génère un résumé du plan
   */
  generatePlanSummary(plan: ExecutionPlan): string {
    const { analysis, tasks, assignedAgents } = plan;

    let summary = `📋 Plan d'exécution pour: "${plan.originalRequest}"\n\n`;
    summary += `🎯 Intention: ${analysis.intent}\n`;
    summary += `📊 Complexité: ${analysis.complexity}\n`;
    summary += `🏷️  Domaines: ${analysis.domains.join(', ')}\n`;
    summary += `👥 Agents impliqués: ${analysis.suggestedAgents.join(', ')}\n`;
    summary += `📝 Nombre d'étapes: ${tasks.length}\n\n`;

    summary += `📋 Tâches:\n`;
    tasks.forEach((task, index) => {
      const agent = assignedAgents.get(task.id) || 'non assigné';
      const statusEmoji = this.getStatusEmoji(task.status);
      summary += `${index + 1}. ${statusEmoji} ${task.description}\n`;
      summary += `   👤 Agent: ${agent}\n`;
      summary += `   ⚡ Priorité: ${task.priority}\n`;
      if (task.dependencies.length > 0) {
        summary += `   🔗 Dépendances: ${task.dependencies.join(', ')}\n`;
      }
      summary += `\n`;
    });

    return summary;
  }

  /**
   * Retourne l'emoji correspondant au statut
   */
  private getStatusEmoji(status: Task['status']): string {
    switch (status) {
      case 'pending': return '⏳';
      case 'in_progress': return '🔄';
      case 'completed': return '✅';
      case 'failed': return '❌';
      default: return '❓';
    }
  }
}
