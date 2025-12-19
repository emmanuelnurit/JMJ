# Jean Michel Jarvis - Agent Orchestrateur Intelligent

## Vue d'ensemble

Jean Michel Jarvis est un agent orchestrateur intelligent capable d'analyser vos demandes complexes, de les décomposer en étapes réalisables, et de déléguer le travail à des agents spécialisés.

## Architecture

### Orchestrateur Principal
- **Jarvis**: Analyse les demandes, planifie les étapes, coordonne les agents

### Agents Spécialisés

#### Développement
- **Backend Developer**: Développement d'APIs, bases de données, logique métier
- **Frontend Developer**: Interfaces utilisateur, React, Vue.js, design responsive
- **Thelia Module Developer**: Création et maintenance de modules Thelia
- **Thelia Template Developer**: Développement de templates et thèmes Thelia

#### Automation & Workflow
- **N8N Specialist**: Création et optimisation de workflows n8n

#### Design & UX
- **Designer**: Design d'interfaces, expérience utilisateur, maquettes

#### Analyse & Stratégie
- **Analyst**: Analyse de données, métriques, rapports
- **Architect**: Architecture logicielle, patterns, scalabilité
- **Critical Thinker**: Revue critique, identification de problèmes, optimisations

## Fonctionnement

1. **Analyse de la demande**: Jarvis analyse votre requête pour comprendre les objectifs
2. **Décomposition**: Création d'un plan d'action avec les étapes nécessaires
3. **Sélection d'agents**: Identification des agents spécialisés requis
4. **Orchestration**: Coordination du travail entre les agents
5. **Synthèse**: Consolidation des résultats et retour utilisateur

## Installation

```bash
npm install
npm run build
```

## Utilisation

```typescript
import { Jarvis } from './src/orchestrator/jarvis';

const jarvis = new Jarvis();

// Exemple de demande
await jarvis.processRequest(
  "Je veux créer un workflow n8n qui synchronise les commandes Thelia avec notre CRM"
);
```

## Exemples d'utilisation

### Création de module Thelia
```
"Crée un module Thelia pour gérer les points de fidélité clients"
```

### Workflow n8n
```
"Configure un workflow n8n pour envoyer des emails automatiques après chaque commande"
```

### Développement full-stack
```
"Développe une API REST pour gérer les produits et un dashboard d'administration"
```

## Agents Disponibles

| Agent | Spécialité | Cas d'usage |
|-------|-----------|-------------|
| Backend Developer | Node.js, PHP, APIs | Développement serveur |
| Frontend Developer | React, Vue, CSS | Interfaces utilisateur |
| Thelia Module Dev | Modules Thelia | Extensions e-commerce |
| Thelia Template Dev | Templates Smarty | Thèmes Thelia |
| N8N Specialist | Workflows, Automation | Automatisation |
| Designer | UI/UX, Maquettes | Design |
| Analyst | Données, Analytics | Analyse |
| Architect | Architecture | Conception système |
| Critical Thinker | Review, QA | Qualité |

## Extensibilité

Vous pouvez facilement ajouter de nouveaux agents spécialisés en étendant la classe `BaseAgent`.
