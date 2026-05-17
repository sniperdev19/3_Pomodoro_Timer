# 🍅 Pomodoro Timer

> Minuteur de productivité avec cycles de pause personnalisables — Projet #3 du challenge **30 jours 30 projets**.

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## 📋 Présentation

Le **Pomodoro Timer** est une technique de gestion du temps qui alterne entre des périodes de travail intense et des pauses courtes, avec une pause longue après un certain nombre de cycles.

Cette application web implémente cette méthode avec une interface visuelle moderne et des options de personnalisation complètes.

---

## ✨ Fonctionnalités

- **⏱ Timer animé** — Anneau de progression SVG mis à jour en temps réel
- **3 modes** — Travail, Pause courte, Pause longue
- **🔄 Cycles automatiques** — Transition automatique entre les modes à la fin de chaque période
- **🔔 Notification sonore** — Bip Web Audio API à la fin de chaque période
- **⚙ Paramètres personnalisables** :
  - Durée de chaque mode
  - Nombre de cycles avant la pause longue
  - Activation/désactivation du son
  - Démarrage automatique des périodes suivantes
- **🎯 Indicateur de session** — Points visuels montrant la progression dans le cycle
- **⌨ Raccourcis clavier** — Navigation rapide sans souris

---

## 🚀 Utilisation

Aucune installation requise. Ouvrez simplement `index.html` dans un navigateur moderne.

```
3_Pomodoro_Timer/
├── index.html   # Structure de l'application
├── style.css    # Styles et animations
├── script.js    # Logique du timer
└── README.md
```

---

## ⌨ Raccourcis clavier

| Touche  | Action              |
|---------|---------------------|
| `Space` | Démarrer / Mettre en pause |
| `R`     | Réinitialiser la période en cours |
| `S`     | Passer à la période suivante |

---

## ⚙ Paramètres par défaut

| Paramètre              | Valeur |
|------------------------|--------|
| Durée de travail       | 25 min |
| Pause courte           | 5 min  |
| Pause longue           | 15 min |
| Cycles avant pause longue | 4   |
| Son de notification    | Activé |
| Démarrage automatique  | Désactivé |

---

## 🛠 Technologies

- **HTML5** — Structure sémantique
- **CSS3** — Variables CSS, Flexbox, Grid, animations
- **JavaScript Vanilla** — Web Audio API, SVG dynamique, gestion d'état

---

## 📅 Challenge

Ce projet fait partie du challenge personnel **30 jours 30 projets** — un projet frontend par jour pour progresser en développement web.
