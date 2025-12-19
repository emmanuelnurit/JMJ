/**
 * Scénario de test pour Jean Michel Jarvis
 *
 * Ce fichier contient plusieurs exemples d'utilisation
 * pour tester l'orchestrateur avec différents types de demandes
 */

import { Jarvis } from '../src/orchestrator/jarvis';

async function runTests() {
  const jarvis = new Jarvis();

  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║         Tests de Jean Michel Jarvis                       ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  // Test 1: Workflow N8N simple
  console.log('🧪 Test 1: Workflow N8N\n');
  await jarvis.processRequest(
    "Créer un workflow n8n pour envoyer un email de bienvenue après chaque nouvelle inscription"
  );

  console.log('\n' + '─'.repeat(60) + '\n');

  // Test 2: Module Thelia
  console.log('🧪 Test 2: Module Thelia\n');
  await jarvis.processRequest(
    "Développer un module Thelia pour gérer les avis clients avec notation par étoiles"
  );

  console.log('\n' + '─'.repeat(60) + '\n');

  // Test 3: Application Full-Stack
  console.log('🧪 Test 3: Application Full-Stack\n');
  await jarvis.processRequest(
    "Créer une API REST pour gérer les produits et un dashboard React pour l'administration"
  );

  console.log('\n' + '─'.repeat(60) + '\n');

  // Test 4: Intégration complexe
  console.log('🧪 Test 4: Intégration Complexe\n');
  await jarvis.processRequest(
    `Créer une solution complète de synchronisation:
    - Module Thelia pour capturer les commandes
    - Workflow n8n pour envoyer vers le CRM
    - Dashboard de monitoring des synchronisations
    - Gestion des erreurs et retry automatique`
  );

  console.log('\n' + '─'.repeat(60) + '\n');

  // Test 5: Consultation d'agent spécifique
  console.log('🧪 Test 5: Consultation d\'Agent\n');
  const advice = await jarvis.consultAgent(
    'architect',
    'Quelle est la meilleure architecture pour un système de gestion de stock temps réel?'
  );
  console.log('Conseil de l\'architecte:');
  console.log(advice);

  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║         Tous les tests terminés ✅                        ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');
}

// Exécuter les tests
if (require.main === module) {
  runTests().catch(error => {
    console.error('❌ Erreur lors des tests:', error);
    process.exit(1);
  });
}

export { runTests };
