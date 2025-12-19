import { Jarvis } from './orchestrator/jarvis';

/**
 * Point d'entrée principal de Jean Michel Jarvis
 */

// Exporter Jarvis pour utilisation en tant que librairie
export { Jarvis } from './orchestrator/jarvis';
export { TaskAnalyzer } from './orchestrator/task-analyzer';
export { TaskPlanner } from './orchestrator/task-planner';

// Exporter les agents
export { BaseAgent } from './agents/base-agent';
export { BackendDeveloper } from './agents/backend-developer';
export { FrontendDeveloper } from './agents/frontend-developer';
export { Designer } from './agents/designer';
export { N8NSpecialist } from './agents/n8n-specialist';
export { TheliaModuleDeveloper } from './agents/thelia-module-developer';
export { TheliaTemplateDeveloper } from './agents/thelia-template-developer';
export { CriticalThinker } from './agents/critical-thinker';
export { Analyst } from './agents/analyst';
export { Architect } from './agents/architect';

// Exporter les types
export * from './types';

/**
 * Fonction principale pour exécution en CLI
 */
async function main() {
  const jarvis = new Jarvis();

  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║                                                            ║');
  console.log('║           🤖 JEAN MICHEL JARVIS 🤖                        ║');
  console.log('║        Agent Orchestrateur Intelligent                     ║');
  console.log('║                                                            ║');
  console.log('╚════════════════════════════════════════════════════════════╝');
  console.log();

  // Lister les agents disponibles
  jarvis.listAgents();

  // Exemple d'utilisation
  console.log('💡 Exemples d\'utilisation:\n');
  console.log('1. Créer un workflow n8n pour synchroniser Thelia avec un CRM');
  console.log('2. Développer un module Thelia pour gérer les points de fidélité');
  console.log('3. Créer une API REST et un dashboard d\'administration\n');

  // Si des arguments sont passés en ligne de commande
  if (process.argv.length > 2) {
    const request = process.argv.slice(2).join(' ');
    await jarvis.processRequest(request);
  } else {
    console.log('ℹ️  Pour utiliser Jarvis, passez votre demande en argument:');
    console.log('   npm run dev "Votre demande ici"\n');
  }
}

// Exécuter si lancé directement
if (require.main === module) {
  main().catch(error => {
    console.error('❌ Erreur fatale:', error);
    process.exit(1);
  });
}
