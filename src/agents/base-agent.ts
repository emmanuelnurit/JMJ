import { AgentConfig, AgentResponse, Task } from '../types';

/**
 * Classe de base pour tous les agents spécialisés
 */
export abstract class BaseAgent {
  protected config: AgentConfig;

  constructor(config: AgentConfig) {
    this.config = config;
  }

  /**
   * Retourne le nom de l'agent
   */
  getName(): string {
    return this.config.name;
  }

  /**
   * Retourne le rôle de l'agent
   */
  getRole(): string {
    return this.config.role;
  }

  /**
   * Retourne les capacités de l'agent
   */
  getCapabilities() {
    return this.config.capabilities;
  }

  /**
   * Vérifie si l'agent peut gérer une tâche donnée
   */
  canHandle(task: Task): boolean {
    const taskDescription = task.description.toLowerCase();

    return this.config.capabilities.some(capability => {
      return capability.keywords.some(keyword =>
        taskDescription.includes(keyword.toLowerCase())
      );
    });
  }

  /**
   * Calcule un score de pertinence pour une tâche
   */
  getRelevanceScore(task: Task): number {
    const taskDescription = task.description.toLowerCase();
    let score = 0;

    this.config.capabilities.forEach(capability => {
      capability.keywords.forEach(keyword => {
        if (taskDescription.includes(keyword.toLowerCase())) {
          score += 1;
        }
      });

      capability.technologies.forEach(tech => {
        if (taskDescription.includes(tech.toLowerCase())) {
          score += 2;
        }
      });
    });

    return score;
  }

  /**
   * Méthode abstraite à implémenter par chaque agent
   */
  abstract execute(task: Task): Promise<AgentResponse>;

  /**
   * Méthode pour analyser une tâche et proposer une approche
   */
  abstract analyze(task: Task): Promise<string>;
}
