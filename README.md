# Jean Michel Jarvis - Agent Orchestrateur pour Claude Code

Agent orchestrateur intelligent qui analyse vos demandes, les décompose en tâches, et délègue chaque tâche à des agents spécialisés via le Claude Agent SDK.

## 🎯 Vue d'ensemble

Jarvis est conçu spécifiquement pour **Claude Code** et utilise :
- **Skills** personnalisés pour chaque spécialité
- **Task tool** pour lancer des sous-agents
- **Slash commands** pour l'invocation rapide

## 🤖 Agents Spécialisés (Skills)

Jarvis coordonne 9 agents experts :

| Skill | Spécialité |
|-------|-----------|
| `backend-developer` | APIs, bases de données, logique métier |
| `frontend-developer` | React, Vue.js, interfaces utilisateur |
| `designer` | UI/UX, maquettes, design systems |
| `n8n-specialist` | Workflows d'automation, intégrations |
| `thelia-module-developer` | Modules e-commerce Thelia |
| `thelia-template-developer` | Templates et thèmes Thelia |
| `critical-thinker` | Code review, QA, optimisations |
| `analyst` | Analyse fonctionnelle, spécifications |
| `architect` | Architecture logicielle, design patterns |

## 🚀 Utilisation

### Via Slash Command

```
/jarvis Créer un workflow n8n pour synchroniser les commandes Thelia avec Salesforce
```

### Direct dans Claude Code

```
Utilise Jarvis pour développer un module Thelia de points de fidélité avec :
- Backend API pour gérer les points
- Interface d'administration
- Intégration avec le checkout
```

## 📋 Comment ça marche

1. **Analyse** : Jarvis analyse votre demande
2. **Décomposition** : Identifie les tâches et domaines techniques
3. **Sélection** : Choisit les skills appropriés pour chaque tâche
4. **Délégation** : Lance les agents via le Task tool
5. **Coordination** : Gère les dépendances entre tâches
6. **Agrégation** : Consolide les résultats

## 💡 Exemples

### Workflow N8N
```
/jarvis Créer un workflow n8n qui envoie un email de bienvenue après chaque inscription
et synchronise le nouveau client avec Mailchimp
```

### Module Thelia
```
/jarvis Développer un module Thelia pour gérer les avis clients avec notation par étoiles,
modération, et affichage sur les fiches produits
```

### Application Full-Stack
```
/jarvis Créer une API REST pour gérer un catalogue de produits et un dashboard React
pour l'administration avec authentification JWT
```

## 📁 Structure

```
.claude/
├── commands/
│   └── jarvis.md          # Slash command /jarvis
└── skills/
    ├── backend-developer.md
    ├── frontend-developer.md
    ├── designer.md
    ├── n8n-specialist.md
    ├── thelia-module-developer.md
    ├── thelia-template-developer.md
    ├── critical-thinker.md
    ├── analyst.md
    └── architect.md
```

## 🎓 Skills Disponibles

Chaque skill est un agent expert que Jarvis peut invoquer. Les skills sont des fichiers markdown dans `.claude/skills/` qui définissent l'expertise, l'approche et les instructions pour chaque agent.

## 🔧 Personnalisation

Pour ajouter un nouveau skill :

1. Créez un fichier `.claude/skills/mon-skill.md`
2. Définissez l'expertise et l'approche
3. Jarvis pourra automatiquement l'utiliser

## 📖 Documentation

- Chaque skill contient sa propre documentation
- Les exemples sont dans `examples/`
- Architecture détaillée dans `ARCHITECTURE.md`

## 🌟 Avantages

- ✅ **Spécialisation** : Chaque agent est expert dans son domaine
- ✅ **Coordination** : Jarvis orchestre intelligemment
- ✅ **Évolutif** : Facile d'ajouter de nouveaux skills
- ✅ **Natif Claude Code** : Utilise le SDK officiel
- ✅ **Contexte préservé** : Les agents partagent le contexte du projet

---

Propulsé par Claude Code et le Claude Agent SDK
