# Exemples d'utilisation de Jean Michel Jarvis

## Utilisation Basique

### En ligne de commande

```bash
npm run dev "Créer un workflow n8n pour synchroniser les commandes Thelia avec Salesforce"
```

### En tant que librairie

```typescript
import { Jarvis } from 'jean-michel-jarvis';

const jarvis = new Jarvis();

// Traiter une demande
const result = await jarvis.processRequest(
  "Développer un module Thelia pour gérer les points de fidélité clients"
);

console.log('Plan d\'exécution:', result);
```

## Exemples par Domaine

### 1. Workflow N8N

```typescript
const jarvis = new Jarvis();

await jarvis.processRequest(`
  Créer un workflow n8n qui:
  - Écoute les nouvelles commandes Thelia via webhook
  - Enrichit les données client depuis le CRM
  - Envoie un email de confirmation personnalisé
  - Notifie l'équipe sur Slack
`);
```

**Agents impliqués:**
- N8N Specialist: Création du workflow
- Analyst: Analyse des besoins
- Critical Thinker: Revue et optimisations

### 2. Module Thelia

```typescript
await jarvis.processRequest(`
  Développer un module Thelia "LoyaltyPoints" qui:
  - Ajoute un système de points de fidélité
  - Permet de gagner des points sur chaque achat
  - Offre des réductions basées sur les points
  - Affiche le solde de points dans le compte client
`);
```

**Agents impliqués:**
- Thelia Module Developer: Développement du module
- Backend Developer: Logique métier et API
- Analyst: Spécifications fonctionnelles
- Critical Thinker: Tests et validation

### 3. Template Thelia E-commerce

```typescript
await jarvis.processRequest(`
  Créer un template Thelia moderne:
  - Design responsive mobile-first
  - Pages produit optimisées pour la conversion
  - Checkout simplifié en 3 étapes
  - Intégration avec le module de points de fidélité
`);
```

**Agents impliqués:**
- Designer: Maquettes et design system
- Thelia Template Developer: Intégration Smarty
- Frontend Developer: Interactions et animations
- Critical Thinker: Tests d'accessibilité et performance

### 4. Application Full-Stack

```typescript
await jarvis.processRequest(`
  Développer une application de gestion de catalogue produits:
  - API REST avec authentification JWT
  - Dashboard d'administration React
  - Gestion CRUD complète des produits
  - Upload d'images avec compression
  - Export CSV et PDF
`);
```

**Agents impliqués:**
- Architect: Architecture système
- Backend Developer: API et base de données
- Frontend Developer: Dashboard React
- Designer: Interface utilisateur
- Critical Thinker: Sécurité et performances

### 5. Intégration Complexe

```typescript
await jarvis.processRequest(`
  Créer une intégration complète:
  - Module Thelia pour gérer les abonnements
  - Workflow n8n pour les paiements récurrents
  - Dashboard de suivi des abonnements
  - Notifications automatiques par email et SMS
`);
```

**Agents impliqués:**
- Tous les agents selon les besoins

## Consulter un Agent Spécifique

Vous pouvez demander conseil à un agent spécifique:

```typescript
const jarvis = new Jarvis();

// Consulter l'architecte
const advice = await jarvis.consultAgent(
  'architect',
  'Quelle architecture recommandes-tu pour un système de notifications temps réel?'
);

console.log(advice);
```

## Lister les Agents Disponibles

```typescript
const jarvis = new Jarvis();
jarvis.listAgents();
```

## Suivi du Plan d'Exécution

```typescript
const jarvis = new Jarvis();

const plan = await jarvis.processRequest("Votre demande");

// Récupérer le plan en cours
const currentPlan = jarvis.getCurrentPlan();

// Vérifier le statut
console.log('Statut du plan:', currentPlan.status);
console.log('Tâches complétées:',
  currentPlan.tasks.filter(t => t.status === 'completed').length
);

// Accéder aux résultats des agents
currentPlan.results.forEach((result, taskId) => {
  console.log(`Résultat de ${taskId}:`, result);
});
```

## Cas d'Usage Avancés

### Analyse Préalable

```typescript
import { TaskAnalyzer } from 'jean-michel-jarvis';

const analyzer = new TaskAnalyzer();

const analysis = await analyzer.analyze(
  "Migrer notre plateforme vers une architecture microservices"
);

console.log('Complexité:', analysis.complexity);
console.log('Domaines:', analysis.domains);
console.log('Agents suggérés:', analysis.suggestedAgents);
console.log('Étapes estimées:', analysis.estimatedSteps);
```

### Utilisation Personnalisée des Agents

```typescript
import { BackendDeveloper } from 'jean-michel-jarvis';

const backendDev = new BackendDeveloper();

const task = {
  id: 'custom-task',
  description: 'Créer une API GraphQL pour les produits',
  priority: 'high' as const,
  status: 'pending' as const,
  dependencies: []
};

// Analyser la tâche
const analysis = await backendDev.analyze(task);
console.log(analysis);

// Exécuter la tâche
const result = await backendDev.execute(task);
console.log(result);
```

## Exemples de Réponses

### Exemple de Plan Généré

```
📋 Plan d'exécution pour: "Créer un module Thelia de points de fidélité"

🎯 Intention: create
📊 Complexité: moderate
🏷️  Domaines: thelia-module, backend
👥 Agents impliqués: analyst, thelia-module-developer, backend-developer, critical-thinker
📝 Nombre d'étapes: 6

📋 Tâches:
1. ⏳ Analyser les besoins: Créer un module Thelia de points de fidélité
   👤 Agent: analyst
   ⚡ Priorité: high

2. ⏳ Développer le module Thelia
   👤 Agent: thelia-module-developer
   ⚡ Priorité: high
   🔗 Dépendances: task-1

3. ⏳ Concevoir et implémenter l'API backend
   👤 Agent: backend-developer
   ⚡ Priorité: high
   🔗 Dépendances: task-1

4. ⏳ Revue critique et optimisations
   👤 Agent: critical-thinker
   ⚡ Priorité: medium
   🔗 Dépendances: task-2, task-3

5. ⏳ Tests et validation finale
   👤 Agent: critical-thinker
   ⚡ Priorité: high
   🔗 Dépendances: task-4
```

## Bonnes Pratiques

1. **Soyez spécifique**: Plus votre demande est détaillée, meilleur sera le plan généré

2. **Contexte important**: Mentionnez les technologies déjà utilisées

3. **Contraintes**: Précisez les contraintes techniques ou temporelles

4. **Objectifs clairs**: Définissez ce que vous voulez accomplir

### ✅ Bonne demande
```
"Créer un workflow n8n qui synchronise les nouveaux clients Thelia
avec Mailchimp toutes les heures, en mappant les champs nom, email
et date d'inscription"
```

### ❌ Demande vague
```
"Faire un truc avec n8n et Thelia"
```
