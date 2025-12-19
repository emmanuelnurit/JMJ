import { TaskAnalyzer } from './task-analyzer';
import { TaskPlanner } from './task-planner';
import { BaseAgent } from '../agents/base-agent';
import { BackendDeveloper } from '../agents/backend-developer';
import { FrontendDeveloper } from '../agents/frontend-developer';
import { Designer } from '../agents/designer';
import { N8NSpecialist } from '../agents/n8n-specialist';
import { TheliaModuleDeveloper } from '../agents/thelia-module-developer';
import { TheliaTemplateDeveloper } from '../agents/thelia-template-developer';
import { CriticalThinker } from '../agents/critical-thinker';
import { Analyst } from '../agents/analyst';
import { Architect } from '../agents/architect';
import { ExecutionPlan, Task, AgentResponse } from '../types';

/**
 * Jean Michel Jarvis - Orchestrateur Intelligent
 *
 * Analyse les demandes, décompose en tâches,
 * délègue aux agents spécialisés et coordonne l'exécution
 */
export class Jarvis {
  private analyzer: TaskAnalyzer;
  private planner: TaskPlanner;
  private agents: Map<string, BaseAgent>;
  private currentPlan: ExecutionPlan | null = null;

  constructor() {
    this.analyzer = new TaskAnalyzer();
    this.planner = new TaskPlanner();
    this.agents = new Map();

    // Initialiser tous les agents disponibles
    this.initializeAgents();
  }

  /**
   * Initialise tous les agents spécialisés
   */
  private initializeAgents(): void {
    const agentInstances = [
      new BackendDeveloper(),
      new FrontendDeveloper(),
      new Designer(),
      new N8NSpecialist(),
      new TheliaModuleDeveloper(),
      new TheliaTemplateDeveloper(),
      new CriticalThinker(),
      new Analyst(),
      new Architect()
    ];

    agentInstances.forEach(agent => {
      // Convertir le nom en clé (ex: "Backend Developer" -> "backend-developer")
      const key = agent.getName().toLowerCase().replace(/\s+/g, '-');
      this.agents.set(key, agent);
    });

    console.log(`✅ ${this.agents.size} agents initialisés`);
  }

  /**
   * Point d'entrée principal - Traite une demande utilisateur
   */
  async processRequest(request: string): Promise<ExecutionPlan> {
    console.log('\n🎯 Jean Michel Jarvis démarre...\n');
    console.log(`📝 Demande: "${request}"\n`);

    try {
      // 1. Analyse de la demande
      console.log('🔍 Analyse de la demande...');
      const analysis = await this.analyzer.analyze(request);
      console.log(`✅ Analyse terminée: ${analysis.estimatedSteps} étapes identifiées\n`);

      // 2. Création du plan d'exécution
      console.log('📋 Création du plan d\'exécution...');
      this.currentPlan = this.planner.createExecutionPlan(request, analysis);
      console.log('✅ Plan créé\n');

      // 3. Affichage du plan
      console.log(this.planner.generatePlanSummary(this.currentPlan));

      // 4. Exécution du plan
      console.log('🚀 Démarrage de l\'exécution...\n');
      await this.executePlan(this.currentPlan);

      // 5. Résumé final
      this.displayFinalSummary(this.currentPlan);

      return this.currentPlan;

    } catch (error) {
      console.error('❌ Erreur lors du traitement:', error);
      throw error;
    }
  }

  /**
   * Exécute le plan d'exécution
   */
  private async executePlan(plan: ExecutionPlan): Promise<void> {
    let executedTasks = 0;
    const totalTasks = plan.tasks.length;

    while (executedTasks < totalTasks) {
      // Récupérer les tâches prêtes à être exécutées
      const executableTasks = this.planner.getExecutableTasks(plan);

      if (executableTasks.length === 0) {
        // Plus de tâches exécutables - soit tout est fait, soit il y a un problème
        const remainingTasks = plan.tasks.filter(t => t.status !== 'completed');
        if (remainingTasks.length > 0) {
          console.warn('⚠️  Certaines tâches ne peuvent pas être exécutées (dépendances non satisfaites)');
          remainingTasks.forEach(t => {
            t.status = 'failed';
          });
        }
        break;
      }

      // Exécuter les tâches en parallèle quand c'est possible
      await Promise.all(
        executableTasks.map(task => this.executeTask(plan, task))
      );

      executedTasks += executableTasks.length;
    }
  }

  /**
   * Exécute une tâche individuelle
   */
  private async executeTask(plan: ExecutionPlan, task: Task): Promise<void> {
    const agentKey = plan.assignedAgents.get(task.id);

    if (!agentKey) {
      console.error(`❌ Aucun agent assigné pour la tâche ${task.id}`);
      task.status = 'failed';
      return;
    }

    const agent = this.agents.get(agentKey);

    if (!agent) {
      console.error(`❌ Agent "${agentKey}" non trouvé`);
      task.status = 'failed';
      return;
    }

    try {
      // Marquer comme en cours
      this.planner.updateTaskStatus(plan, task.id, 'in_progress');
      console.log(`🔄 [${agent.getName()}] Exécution: ${task.description}`);

      // Analyser d'abord
      const analysis = await agent.analyze(task);
      console.log(`   📊 ${analysis.trim()}`);

      // Exécuter la tâche
      const result = await agent.execute(task);

      if (result.success) {
        // Sauvegarder le résultat
        plan.results.set(task.id, result);
        task.result = result.data;

        // Marquer comme complété
        this.planner.updateTaskStatus(plan, task.id, 'completed');
        console.log(`✅ [${agent.getName()}] Terminé: ${task.description}\n`);

        // Afficher les suggestions si présentes
        if (result.suggestions && result.suggestions.length > 0) {
          console.log(`   💡 Suggestions:`);
          result.suggestions.forEach(s => console.log(`      - ${s}`));
          console.log();
        }
      } else {
        this.planner.updateTaskStatus(plan, task.id, 'failed');
        console.error(`❌ [${agent.getName()}] Échec: ${result.error}\n`);
      }

    } catch (error) {
      this.planner.updateTaskStatus(plan, task.id, 'failed');
      console.error(`❌ [${agent.getName()}] Erreur:`, error);
    }
  }

  /**
   * Affiche le résumé final de l'exécution
   */
  private displayFinalSummary(plan: ExecutionPlan): void {
    console.log('\n' + '='.repeat(60));
    console.log('📊 RÉSUMÉ FINAL');
    console.log('='.repeat(60) + '\n');

    const completed = plan.tasks.filter(t => t.status === 'completed').length;
    const failed = plan.tasks.filter(t => t.status === 'failed').length;
    const total = plan.tasks.length;

    console.log(`✅ Tâches complétées: ${completed}/${total}`);
    console.log(`❌ Tâches échouées: ${failed}/${total}`);
    console.log(`📈 Taux de réussite: ${Math.round((completed / total) * 100)}%\n`);

    if (plan.status === 'completed') {
      console.log('🎉 Mission accomplie avec succès!\n');
    } else if (plan.status === 'failed') {
      console.log('⚠️  La mission s\'est terminée avec des erreurs\n');
    }

    console.log('='.repeat(60) + '\n');
  }

  /**
   * Retourne le plan d'exécution en cours
   */
  getCurrentPlan(): ExecutionPlan | null {
    return this.currentPlan;
  }

  /**
   * Liste tous les agents disponibles
   */
  listAgents(): void {
    console.log('\n👥 Agents disponibles:\n');

    this.agents.forEach((agent, key) => {
      console.log(`🤖 ${agent.getName()} (${key})`);
      console.log(`   Rôle: ${agent.getRole()}`);
      console.log(`   Capacités:`);

      agent.getCapabilities().forEach(cap => {
        console.log(`   - ${cap.name}: ${cap.description}`);
        console.log(`     Technologies: ${cap.technologies.join(', ')}`);
      });
      console.log();
    });
  }

  /**
   * Demande conseil à un agent spécifique
   */
  async consultAgent(agentKey: string, question: string): Promise<string> {
    const agent = this.agents.get(agentKey);

    if (!agent) {
      throw new Error(`Agent "${agentKey}" non trouvé`);
    }

    const task: Task = {
      id: 'consultation',
      description: question,
      priority: 'medium',
      status: 'pending',
      dependencies: []
    };

    return await agent.analyze(task);
  }
}
