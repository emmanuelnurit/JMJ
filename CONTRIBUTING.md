# Guide de Contribution à Jean Michel Jarvis

Merci de votre intérêt pour contribuer à Jean Michel Jarvis ! Ce document vous guidera à travers le processus de contribution.

## Table des Matières

1. [Code de Conduite](#code-de-conduite)
2. [Comment Contribuer](#comment-contribuer)
3. [Ajouter un Nouvel Agent](#ajouter-un-nouvel-agent)
4. [Standards de Code](#standards-de-code)
5. [Tests](#tests)
6. [Documentation](#documentation)

## Code de Conduite

Soyez respectueux et constructif dans vos interactions. Nous visons à créer une communauté accueillante pour tous.

## Comment Contribuer

### 1. Fork et Clone

```bash
git clone https://github.com/votre-username/JMJ.git
cd JMJ
npm install
```

### 2. Créer une Branche

```bash
git checkout -b feature/ma-nouvelle-fonctionnalite
```

### 3. Faire vos Modifications

Suivez les standards de code décrits ci-dessous.

### 4. Tester

```bash
npm run build
npm run dev "Test de ma fonctionnalité"
```

### 5. Commit et Push

```bash
git add .
git commit -m "feat: description de la fonctionnalité"
git push origin feature/ma-nouvelle-fonctionnalite
```

### 6. Créer une Pull Request

Créez une PR avec une description détaillée de vos modifications.

## Ajouter un Nouvel Agent

### Étape 1: Créer le fichier de l'agent

Créez un nouveau fichier dans `src/agents/`:

```typescript
// src/agents/mon-agent.ts
import { BaseAgent } from './base-agent';
import { AgentConfig, AgentResponse, Task } from '../types';

export class MonAgent extends BaseAgent {
  constructor() {
    const config: AgentConfig = {
      name: 'Mon Agent',
      role: 'Description du rôle',
      capabilities: [
        {
          name: 'Capacité Principale',
          description: 'Description de la capacité',
          keywords: ['mot-clé1', 'mot-clé2', 'mot-clé3'],
          technologies: ['tech1', 'tech2', 'tech3']
        }
      ],
      systemPrompt: `Tu es un expert en...
Tes spécialités sont:
- Spécialité 1
- Spécialité 2
...`,
      temperature: 0.7
    };

    super(config);
  }

  async execute(task: Task): Promise<AgentResponse> {
    try {
      console.log(`[Mon Agent] Exécution de: ${task.description}`);

      // Votre logique d'exécution ici
      const result = {
        taskId: task.id,
        // ... vos résultats
      };

      return {
        success: true,
        data: result,
        suggestions: ['suggestion 1', 'suggestion 2'],
        nextSteps: ['étape suivante 1', 'étape suivante 2']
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
Analyse de Mon Agent:
- Tâche: ${task.description}
- Approche recommandée:
  1. Étape 1
  2. Étape 2
  3. Étape 3
    `;
  }
}
```

### Étape 2: Exporter l'agent

Ajoutez l'export dans `src/agents/index.ts`:

```typescript
export { MonAgent } from './mon-agent';
```

### Étape 3: Enregistrer l'agent dans Jarvis

Modifiez `src/orchestrator/jarvis.ts`:

```typescript
import { MonAgent } from '../agents/mon-agent';

// Dans initializeAgents()
const agentInstances = [
  // ... agents existants
  new MonAgent(),
];
```

### Étape 4: Ajouter le type d'agent

Dans `src/types/index.ts`:

```typescript
export enum AgentType {
  // ... types existants
  MON_AGENT = 'mon-agent',
}
```

### Étape 5: Mettre à jour la documentation

- Ajoutez votre agent au README.md
- Documentez ses capacités dans ARCHITECTURE.md
- Ajoutez des exemples d'utilisation dans examples/

## Standards de Code

### TypeScript

- Utilisez TypeScript strict
- Typez tous les paramètres et retours
- Évitez `any`, préférez les types explicites

### Nomenclature

- **Classes:** PascalCase (`MonAgent`)
- **Variables/Fonctions:** camelCase (`monAgent`, `executeTask()`)
- **Constantes:** UPPER_SNAKE_CASE (`MAX_RETRIES`)
- **Fichiers:** kebab-case (`mon-agent.ts`)

### Structure

```typescript
// 1. Imports
import { ... } from '...';

// 2. Interfaces/Types (si nécessaire)
interface MonInterface {
  // ...
}

// 3. Classe principale
export class MaClasse {
  // Propriétés privées
  private propriete: string;

  // Constructeur
  constructor() {
    // ...
  }

  // Méthodes publiques
  public methodePublique(): void {
    // ...
  }

  // Méthodes privées
  private methodePrivee(): void {
    // ...
  }
}
```

### Commentaires

```typescript
/**
 * Description de la fonction
 *
 * @param param1 - Description du paramètre
 * @returns Description du retour
 */
public maFonction(param1: string): boolean {
  // Logique
  return true;
}
```

### Gestion d'Erreurs

```typescript
try {
  // Code qui peut échouer
} catch (error) {
  return {
    success: false,
    error: error instanceof Error ? error.message : 'Erreur inconnue'
  };
}
```

## Tests

### Structure des Tests

```typescript
// tests/agents/mon-agent.test.ts
import { MonAgent } from '../../src/agents/mon-agent';
import { Task } from '../../src/types';

describe('MonAgent', () => {
  let agent: MonAgent;

  beforeEach(() => {
    agent = new MonAgent();
  });

  test('should handle relevant tasks', () => {
    const task: Task = {
      id: 'test-1',
      description: 'mot-clé1 dans la description',
      priority: 'high',
      status: 'pending',
      dependencies: []
    };

    expect(agent.canHandle(task)).toBe(true);
  });

  test('should execute task successfully', async () => {
    const task: Task = {
      id: 'test-2',
      description: 'Tâche de test',
      priority: 'medium',
      status: 'pending',
      dependencies: []
    };

    const result = await agent.execute(task);
    expect(result.success).toBe(true);
  });
});
```

### Exécuter les Tests

```bash
npm test
```

## Documentation

### README.md

- Gardez le README à jour avec les nouvelles fonctionnalités
- Ajoutez des exemples d'utilisation clairs

### ARCHITECTURE.md

- Documentez les choix architecturaux importants
- Expliquez les patterns utilisés
- Maintenez les diagrammes à jour

### Exemples

- Ajoutez des exemples concrets dans `examples/`
- Documentez les cas d'usage typiques

## Checklist de PR

Avant de soumettre une Pull Request, vérifiez que:

- [ ] Le code compile sans erreurs (`npm run build`)
- [ ] Les tests passent (`npm test`)
- [ ] Le code suit les standards définis
- [ ] La documentation est mise à jour
- [ ] Les commits sont clairs et descriptifs
- [ ] Pas de fichiers sensibles (.env, credentials, etc.)

## Types de Contributions Appréciées

### Nouveaux Agents

- Agents spécialisés dans de nouvelles technologies
- Agents pour des domaines spécifiques (DevOps, Data Science, etc.)

### Améliorations

- Optimisations de performance
- Meilleure gestion des erreurs
- Logging amélioré
- Métriques et monitoring

### Documentation

- Tutoriels
- Cas d'usage réels
- Traductions
- Améliorations de la documentation existante

### Intégrations

- Support de nouveaux LLMs
- Intégration avec des outils tiers
- APIs et webhooks

## Questions ?

N'hésitez pas à ouvrir une issue pour:
- Poser des questions
- Proposer de nouvelles fonctionnalités
- Signaler des bugs
- Discuter d'améliorations

Merci de contribuer à Jean Michel Jarvis ! 🚀
