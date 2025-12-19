# Architecture de Jean Michel Jarvis

## Vue d'ensemble

Jean Michel Jarvis est un système d'orchestration d'agents intelligents conçu pour analyser, planifier et exécuter des tâches complexes en les déléguant à des agents spécialisés.

## Architecture Générale

```
┌─────────────────────────────────────────────────────────────┐
│                    UTILISATEUR                              │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ Demande
                        ▼
┌─────────────────────────────────────────────────────────────┐
│                  JEAN MICHEL JARVIS                         │
│                  (Orchestrateur)                            │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  1. TaskAnalyzer                                     │  │
│  │     - Analyse de la demande                          │  │
│  │     - Détection des domaines                         │  │
│  │     - Décomposition en tâches                        │  │
│  └──────────────────────────────────────────────────────┘  │
│                        │                                    │
│                        ▼                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  2. TaskPlanner                                      │  │
│  │     - Création du plan d'exécution                   │  │
│  │     - Gestion des dépendances                        │  │
│  │     - Attribution des agents                         │  │
│  └──────────────────────────────────────────────────────┘  │
│                        │                                    │
│                        ▼                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  3. Orchestration                                    │  │
│  │     - Exécution coordonnée                           │  │
│  │     - Gestion du workflow                            │  │
│  │     - Agrégation des résultats                       │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ Délégation
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    AGENTS SPÉCIALISÉS                       │
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────┐  │
│  │   Backend    │  │   Frontend   │  │    Designer     │  │
│  │  Developer   │  │  Developer   │  │                 │  │
│  └──────────────┘  └──────────────┘  └─────────────────┘  │
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────┐  │
│  │     N8N      │  │    Thelia    │  │     Thelia      │  │
│  │  Specialist  │  │    Module    │  │    Template     │  │
│  └──────────────┘  └──────────────┘  └─────────────────┘  │
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────┐  │
│  │   Critical   │  │   Analyst    │  │   Architect     │  │
│  │   Thinker    │  │              │  │                 │  │
│  └──────────────┘  └──────────────┘  └─────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Composants Principaux

### 1. Jarvis (Orchestrateur)

**Responsabilités:**
- Point d'entrée principal du système
- Coordination globale de l'exécution
- Gestion du cycle de vie des tâches
- Communication avec les agents

**Fichier:** `src/orchestrator/jarvis.ts`

### 2. TaskAnalyzer

**Responsabilités:**
- Analyse linguistique des demandes
- Détection des domaines techniques impliqués
- Estimation de la complexité
- Génération des tâches atomiques
- Identification des dépendances

**Fichier:** `src/orchestrator/task-analyzer.ts`

**Algorithme:**
```typescript
1. Analyse de la demande
   - Extraction des mots-clés
   - Détection des domaines (backend, frontend, etc.)
   - Identification de l'intention (create, update, etc.)

2. Estimation de complexité
   - Nombre de domaines impliqués
   - Mots-clés de complexité
   - Longueur de la demande

3. Génération des tâches
   - Tâche d'analyse initiale
   - Tâches par domaine
   - Tâche de revue critique
   - Tâche de validation finale

4. Suggestion d'agents
   - Mapping domaine → agent
   - Calcul des scores de pertinence
```

### 3. TaskPlanner

**Responsabilités:**
- Création du plan d'exécution
- Gestion du graphe de dépendances
- Attribution des agents aux tâches
- Suivi de l'avancement

**Fichier:** `src/orchestrator/task-planner.ts`

**Algorithme:**
```typescript
1. Création du plan
   - Initialisation de l'ExecutionPlan
   - Attribution des agents

2. Gestion des dépendances
   - Construction du graphe DAG
   - Identification des tâches exécutables
   - Ordonnancement topologique

3. Exécution
   - Sélection des tâches prêtes
   - Exécution parallèle quand possible
   - Mise à jour des statuts
```

### 4. BaseAgent (Classe Abstraite)

**Responsabilités:**
- Interface commune pour tous les agents
- Système de capacités et compétences
- Scoring de pertinence pour les tâches
- Méthodes abstraites à implémenter

**Fichier:** `src/agents/base-agent.ts`

**Méthodes principales:**
```typescript
- getName(): string
- getRole(): string
- getCapabilities(): AgentCapability[]
- canHandle(task: Task): boolean
- getRelevanceScore(task: Task): number
- execute(task: Task): Promise<AgentResponse>
- analyze(task: Task): Promise<string>
```

## Agents Spécialisés

### Backend Developer
- **Domaines:** API, bases de données, logique métier
- **Technologies:** Node.js, PHP, Express, MySQL, PostgreSQL
- **Fichier:** `src/agents/backend-developer.ts`

### Frontend Developer
- **Domaines:** Interfaces utilisateur, composants, state management
- **Technologies:** React, Vue.js, Tailwind, Redux
- **Fichier:** `src/agents/frontend-developer.ts`

### Designer
- **Domaines:** UI/UX, maquettes, design systems
- **Technologies:** Figma, Sketch, Adobe XD
- **Fichier:** `src/agents/designer.ts`

### N8N Specialist
- **Domaines:** Workflows, automation, intégrations
- **Technologies:** n8n, webhooks, APIs
- **Fichier:** `src/agents/n8n-specialist.ts`

### Thelia Module Developer
- **Domaines:** Modules Thelia, e-commerce
- **Technologies:** Thelia, PHP, Propel ORM
- **Fichier:** `src/agents/thelia-module-developer.ts`

### Thelia Template Developer
- **Domaines:** Templates, thèmes Thelia
- **Technologies:** Smarty, HTML/CSS, JavaScript
- **Fichier:** `src/agents/thelia-template-developer.ts`

### Critical Thinker
- **Domaines:** Code review, QA, optimisations
- **Technologies:** Static analysis, best practices
- **Fichier:** `src/agents/critical-thinker.ts`

### Analyst
- **Domaines:** Analyse de données, BI, spécifications
- **Technologies:** SQL, Analytics, BI tools
- **Fichier:** `src/agents/analyst.ts`

### Architect
- **Domaines:** Architecture logicielle, design patterns
- **Technologies:** Microservices, DDD, Cloud
- **Fichier:** `src/agents/architect.ts`

## Flux d'Exécution

### 1. Réception de la demande
```typescript
await jarvis.processRequest("Créer un module Thelia...");
```

### 2. Analyse
```typescript
const analysis = await analyzer.analyze(request);
// Retourne: {
//   intent: 'create',
//   complexity: 'moderate',
//   domains: ['thelia-module', 'backend'],
//   suggestedAgents: ['analyst', 'thelia-module-developer', ...],
//   tasks: [...]
// }
```

### 3. Planification
```typescript
const plan = planner.createExecutionPlan(request, analysis);
// Assigne les agents aux tâches
// Construit le graphe de dépendances
```

### 4. Exécution
```typescript
// Pour chaque vague de tâches (sans dépendances entre elles)
const executableTasks = planner.getExecutableTasks(plan);

// Exécution parallèle
await Promise.all(
  executableTasks.map(task => executeTask(plan, task))
);
```

### 5. Résultats
```typescript
// Agrégation des résultats
plan.results.forEach((result, taskId) => {
  // Traitement des résultats
});
```

## Patterns Utilisés

### 1. Strategy Pattern
Chaque agent implémente une stratégie spécifique pour exécuter des tâches dans son domaine.

### 2. Template Method Pattern
`BaseAgent` définit le squelette de l'exécution, les agents concrets implémentent les détails.

### 3. Observer Pattern
Le planner observe l'état des tâches et déclenche l'exécution des suivantes.

### 4. Factory Pattern
Jarvis instancie et gère tous les agents disponibles.

### 5. Command Pattern
Chaque tâche est une commande à exécuter par un agent.

## Types de Données

### Task
```typescript
interface Task {
  id: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  assignedAgent?: string;
  dependencies: string[];
  result?: any;
}
```

### ExecutionPlan
```typescript
interface ExecutionPlan {
  id: string;
  originalRequest: string;
  analysis: AnalysisResult;
  tasks: Task[];
  assignedAgents: Map<string, string>;
  status: 'planning' | 'executing' | 'completed' | 'failed';
  results: Map<string, AgentResponse>;
}
```

### AgentResponse
```typescript
interface AgentResponse {
  success: boolean;
  data?: any;
  error?: string;
  suggestions?: string[];
  nextSteps?: string[];
}
```

## Extensibilité

### Ajouter un Nouveau Agent

1. Créer une classe qui étend `BaseAgent`
2. Définir les `AgentCapability`
3. Implémenter `execute()` et `analyze()`
4. Ajouter l'agent dans `Jarvis.initializeAgents()`

```typescript
export class NewAgent extends BaseAgent {
  constructor() {
    const config: AgentConfig = {
      name: 'New Agent',
      role: 'Rôle de l\'agent',
      capabilities: [{
        name: 'Capability',
        description: 'Description',
        keywords: ['mot1', 'mot2'],
        technologies: ['tech1', 'tech2']
      }],
      systemPrompt: 'Prompt système...'
    };
    super(config);
  }

  async execute(task: Task): Promise<AgentResponse> {
    // Implémentation
  }

  async analyze(task: Task): Promise<string> {
    // Analyse
  }
}
```

### Modifier l'Analyse

Éditer `TaskAnalyzer.ts` pour ajouter:
- Nouveaux domaines dans `detectDomains()`
- Nouvelles règles de complexité dans `estimateComplexity()`
- Nouveaux patterns de tâches dans `generateTasks()`

## Performances

- **Exécution parallèle:** Les tâches sans dépendances s'exécutent en parallèle
- **Lazy loading:** Les agents ne sont chargés qu'une fois
- **Caching:** Possibilité d'ajouter un cache pour les analyses récurrentes

## Évolutions Futures

1. **Intégration LLM réelle** pour l'exécution des agents
2. **Persistence** des plans d'exécution (base de données)
3. **API REST** pour utilisation en service
4. **Interface Web** pour visualiser les plans
5. **Webhooks** pour notifications en temps réel
6. **Métriques** et monitoring avancé
7. **Rollback** et gestion d'erreurs avancée
8. **Agents personnalisés** définis par l'utilisateur
