# Documentation Technique Complète - JobConnect

---

## 1. Présentation Générale

**Nom du projet :** JobConnect

**Type d'application :** Plateforme web full-stack de mise en relation étudiants-entreprises

**Objectif principal :** Faciliter la connexion entre les étudiants OFPPT et les entreprises marocaines pour les opportunités de stages et d'emplois, en offrant une interface moderne et sécurisée.

**Utilisateurs cibles :**
- **Étudiants OFPPT** : Cherchant des stages et premiers emplois
- **Entreprises marocaines** : Recrutant des jeunes talents
- **Administrateurs** : Gérant la plateforme et modérant le contenu

---

## 2. Technologies Utilisées

### Frontend

| Technologie | Utilisation |
|-------------|-------------|
| React.js | Bibliothèque principale pour l'interface utilisateur |
| React Router | Gestion du routing et des routes protégées |
| Tailwind CSS | Framework CSS pour le styling responsive |
| Axios | Client HTTP pour les requêtes API |
| Vite | Build tool et serveur de développement |
| Context API | Gestion de l'état global (authentification) |
| Lucide React | Bibliothèque d'icônes |

### Backend

| Technologie | Utilisation |
|-------------|-------------|
| Node.js | Runtime JavaScript côté serveur |
| Express.js | Framework web pour l'API REST |
| MongoDB | Base de données NoSQL |
| Mongoose | ODM pour MongoDB |
| JWT | Authentification basée sur des tokens |
| bcryptjs | Hachage des mots de passe |
| Multer | Upload de fichiers (CV, logos) |
| Helmet | Sécurité des headers HTTP |
| express-rate-limit | Limitation des requêtes |

### Base de données
- **MongoDB** : Base de données NoSQL flexible pour stocker les utilisateurs, entreprises, offres et candidatures

### Outils et bibliothèques
- **Docker** : Conteneurisation pour le déploiement
- **Nodemon** : Redémarrage automatique en développement
- **Morgan** : Logging des requêtes HTTP
- **Validator** : Validation des données

---

## 3. Explication de l'Architecture

### Architecture générale du système

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT (Navigateur)                     │
│                  React Application (Vite)                   │
└──────────────────────┬────────────────────────────────────┘
                       │ HTTPS
                       ▼
┌─────────────────────────────────────────────────────────────┐
│              FRONTEND (React.js + Tailwind)                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │  Pages       │  │  Components  │  │  Context     │    │
│  │  (Public,    │  │  (Cards,     │  │  (Auth)      │    │
│  │   Auth,      │  │   Forms,     │  │              │    │
│  │   Dashboards)│  │   Layouts)   │  │              │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
└──────────────────────┬────────────────────────────────────┘
                       │ HTTP/REST API
                       ▼
┌─────────────────────────────────────────────────────────────┐
│              BACKEND (Node.js + Express)                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │  Routes      │  │  Controllers │  │  Middleware  │    │
│  │  (auth,      │  │  (CRUD ops)  │  │  (auth,      │    │
│  │   students,  │  │              │  │   error,     │    │
│  │   companies, │  │              │  │   upload)    │    │
│  │   offers,    │  │              │  │              │    │
│  │   apps,      │  │              │  │              │    │
│  │   messages,  │  │              │  │              │    │
│  │   admin)     │  │              │  │              │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
└──────────────────────┬────────────────────────────────────┘
                       │ Mongoose ODM
                       ▼
┌─────────────────────────────────────────────────────────────┐
│              BASE DE DONNÉES (MongoDB)                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Users    │  │ Company  │  │ JobOffer │  │ Application│ │
│  │          │  │ Profiles │  │          │  │            │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Fonctionnement détaillé

1. **Client → Frontend** : L'utilisateur accède à l'application React via le navigateur
2. **Frontend → Backend** : Les actions utilisateur déclenchent des appels API via Axios
3. **Backend → Base de données** : Express.js traite les requêtes via Mongoose vers MongoDB
4. **Base de données → Backend** : MongoDB retourne les données
5. **Backend → Frontend** : Express envoie la réponse JSON
6. **Frontend → Client** : React met à jour l'interface utilisateur

### Concepts clés utilisés

- **Architecture RESTful** : API avec verbes HTTP standard (GET, POST, PUT, DELETE)
- **JWT Authentication** : Tokens stateless pour l'authentification
- **Role-Based Access Control (RBAC)** : Autorisation basée sur les rôles
- **Context API** : Gestion de l'état global pour l'authentification
- **Protected Routes** : Routes accessibles uniquement aux utilisateurs authentifiés
- **Middleware Pattern** : Chaînage de fonctions pour le traitement des requêtes
- **Glassmorphism Design** : Design moderne avec effets de transparence et flou

---

## 4. Fonctionnalités Principales

### Authentification et autorisation

- **Inscription** : Création de compte avec validation des données
- **Connexion** : Authentification via email/mot de passe avec JWT
- **Rôles** : Student, Company, Admin avec permissions spécifiques
- **Routes protégées** : Accès restreint selon le rôle de l'utilisateur
- **Token management** : Stockage et rafraîchissement des tokens JWT

### Gestion des utilisateurs

- **Profils étudiants** : Compétences, spécialisation, ville, CV
- **Profils entreprises** : Nom, description, secteur, logo, vérification
- **Mise à jour** : Modification des informations personnelles
- **Upload de fichiers** : CV pour étudiants, logo pour entreprises

### Gestion des données principales

- **Offres d'emploi** : Création, modification, suppression par les entreprises
- **Candidatures** : Postulation des étudiants aux offres
- **Messagerie** : Communication directe entre étudiants et entreprises
- **Sauvegarde** : Marquage des offres favorites par les étudiants

### Tableau de bord

- **Dashboard étudiant** : Statistiques, offres récentes, candidatures, messages
- **Dashboard entreprise** : Offres postées, candidatures reçues, analytics
- **Dashboard admin** : Statistiques globales, modération, gestion utilisateurs

### Fonctionnalités spécifiques du projet

- **Landing page moderne** : Dark mode avec glassmorphism et animations
- **Recherche avancée** : Filtrage par compétences, ville, type d'offre
- **Suivi des candidatures** : États (pending, interview, accepted, rejected)
- **Notifications** : Alertes en temps réel pour les activités importantes
- **Analytics** : Statistiques et rapports pour les entreprises et admin

### Sécurité et contrôle d'accès

- **Hachage des mots de passe** : bcryptjs avec salt
- **JWT tokens** : Tokens signés avec expiration
- **CORS** : Configuration pour les requêtes cross-origin
- **Helmet** : Sécurisation des headers HTTP
- **Rate limiting** : Protection contre les attaques brute-force
- **Validation des données** : Vérification des entrées utilisateur

---

## 5. Structure de la Base de Données

### Collection Users

```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: ['student', 'company', 'admin']),
  skills: [String],           // Pour étudiants
  specialization: String,     // Pour étudiants
  city: String,               // Pour étudiants
  profileComplete: Number,    // Pourcentage
  cv: String,                 // URL du fichier CV
  createdAt: Date,
  updatedAt: Date
}
```

**Rôle** : Stocker les informations de base de tous les utilisateurs avec leurs rôles.

### Collection Companies

```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: Users),
  companyName: String,
  description: String,
  location: String,
  industry: String,
  website: String,
  logo: String,               // URL du fichier logo
  verified: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

**Rôle** : Stocker les informations détaillées des entreprises.

### Collection JobOffers

```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  skills: [String],
  company: ObjectId (ref: Companies),
  type: String (enum: ['Internship', 'Full-time', 'Part-time']),
  city: String,
  status: String (enum: ['active', 'closed', 'pending']),
  createdAt: Date,
  updatedAt: Date
}
```

**Rôle** : Stocker les offres d'emploi et de stage.

### Collection Applications

```javascript
{
  _id: ObjectId,
  offer: ObjectId (ref: JobOffers),
  student: ObjectId (ref: Users),
  company: ObjectId (ref: Companies),
  coverLetter: String,
  status: String (enum: ['pending', 'reviewed', 'shortlisted', 'interview', 'accepted', 'rejected']),
  createdAt: Date,
  updatedAt: Date
}
```

**Rôle** : Stocker les candidatures des étudiants aux offres.

### Collection Messages

```javascript
{
  _id: ObjectId,
  sender: ObjectId (ref: Users),
  receiver: ObjectId (ref: Users),
  content: String,
  read: Boolean,
  createdAt: Date
}
```

**Rôle** : Stocker les messages entre utilisateurs.

---

## 6. Flux de Données

### Exemple : Processus de candidature d'un étudiant

```
┌─────────────────────────────────────────────────────────────┐
│ ÉTAPE 1 : Étudiant consulte les offres                      │
├─────────────────────────────────────────────────────────────┤
│ 1. Étudiant connecté → Frontend affiche Dashboard            │
│ 2. Frontend → GET /api/offers → Backend                    │
│ 3. Backend → Vérifie token JWT → Middleware auth            │
│ 4. Backend → MongoDB : JobOffer.find({ status: 'active' })  │
│ 5. MongoDB → Retourne liste des offres                       │
│ 6. Backend → JSON response → Frontend                       │
│ 7. Frontend → Affiche les offres dans JobCard components    │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ ÉTAPE 2 : Étudiant postule à une offre                      │
├─────────────────────────────────────────────────────────────┤
│ 1. Étudiant clique "Apply" → Frontend ouvre formulaire      │
│ 2. Étudiant remplit lettre de motivation → Frontend          │
│ 3. Frontend → POST /api/applications → Backend              │
│    Body: { offerId, coverLetter }                           │
│ 4. Backend → Middleware auth → Vérifie token                │
│ 5. Backend → Vérifie si déjà postulé                        │
│ 6. Backend → MongoDB : Application.create({...})             │
│ 7. MongoDB → Crée document Application                      │
│ 8. Backend → Retourne application créée → Frontend           │
│ 9. Frontend → Met à jour UI → Affiche "Applied"             │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ ÉTAPE 3 : Entreprise consulte les candidatures              │
├─────────────────────────────────────────────────────────────┤
│ 1. Entreprise connectée → Dashboard entreprise              │
│ 2. Frontend → GET /api/applications/company → Backend       │
│ 3. Backend → Middleware auth + role check (company)         │
│ 4. Backend → MongoDB : Application.find({ company: ... })    │
│ 5. MongoDB → Retourne candidatures avec infos étudiants     │
│ 6. Backend → JSON response → Frontend                       │
│ 7. Frontend → Affiche liste des candidats                   │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ ÉTAPE 4 : Entreprise met à jour le statut                  │
├─────────────────────────────────────────────────────────────┤
│ 1. Entreprise sélectionne candidat → Change statut          │
│ 2. Frontend → PUT /api/applications/:id/status → Backend    │
│    Body: { status: 'interview' }                           │
│ 3. Backend → Middleware auth + role check                  │
│ 4. Backend → MongoDB : Application.findByIdAndUpdate(...)     │
│ 5. MongoDB → Met à jour document                            │
│ 6. Backend → Retourne application mise à jour → Frontend    │
│ 7. Frontend → Met à jour UI → Affiche nouveau statut       │
└─────────────────────────────────────────────────────────────┘
```

---

## 7. Processus de Développement

### Phase d'analyse
- Étude des besoins des étudiants OFPPT et entreprises marocaines
- Analyse des fonctionnalités requises (auth, offres, candidatures, messagerie)
- Définition des rôles utilisateurs et leurs permissions
- Choix des technologies adaptées (React, Node.js, MongoDB)

### Phase de conception
- Conception de l'architecture RESTful
- Modélisation de la base de données MongoDB
- Design de l'interface utilisateur (wireframes)
- Planification des routes API et composants React

### Développement Backend
- Configuration de l'environnement Node.js et Express
- Création des modèles Mongoose (User, Company, JobOffer, Application)
- Implémentation des contrôleurs et routes API
- Intégration de l'authentification JWT
- Configuration du middleware (auth, error handling, upload)
- Création du script de seed pour les données de test

### Développement Frontend
- Initialisation du projet React avec Vite
- Configuration de Tailwind CSS
- Création des composants réutilisables (Card, Button, Badge)
- Implémentation des pages (HomePage, Login, Register, Dashboards)
- Configuration de React Router avec routes protégées
- Intégration de Context API pour l'authentification
- Design de la landing page avec glassmorphism

### Intégration
- Connexion frontend-backend via Axios
- Configuration du proxy Vite pour les requêtes API
- Gestion des erreurs et loading states
- Test des flux utilisateurs complets

### Tests
- Test de l'authentification (login, register, logout)
- Test des CRUD operations pour les offres
- Test du système de candidatures
- Test des permissions par rôle
- Test de l'upload de fichiers

---

## 8. Défis Rencontrés et Solutions

### Défi 1 : Authentification multi-rôles
**Problème** : Gérer l'accès différencié selon les rôles (student, company, admin)

**Solution** :
- Implémentation de middleware d'authentification JWT
- Création de middleware de vérification de rôle
- Utilisation de composants ProtectedRoute et GuestRoute dans React Router
- Redirection automatique selon le rôle après connexion

### Défi 2 : Upload de fichiers sécurisé
**Problème** : Permettre l'upload de CV et logos de manière sécurisée

**Solution** :
- Utilisation de Multer pour la gestion des uploads
- Configuration des limites de taille de fichiers
- Stockage dans le dossier uploads avec accès statique
- Validation des types de fichiers acceptés

### Défi 3 : Synchronisation des données
**Problème** : Maintenir l'état de l'authentification entre les pages

**Solution** :
- Utilisation de Context API pour l'état global
- Stockage du token JWT dans localStorage
- Interceptor Axios pour attacher automatiquement le token
- Gestion automatique de la déconnexion (401 errors)

### Défi 4 : Routes protégées
**Problème** : Empêcher l'accès non autorisé aux pages sensibles

**Solution** :
- Création de composants ProtectedRoute et GuestRoute
- Vérification du token et du rôle avant l'accès
- Redirection vers login si non authentifié
- Redirection vers dashboard approprié selon le rôle

### Défi 5 : Design moderne responsive
**Problème** : Créer une interface moderne et responsive

**Solution** :
- Utilisation de Tailwind CSS pour le styling
- Implémentation du glassmorphism avec backdrop-filter
- Création d'animations CSS personnalisées
- Design mobile-first avec breakpoints responsive

---

## 9. Script de Présentation Orale

**Durée : 2-3 minutes**

"Bonjour, je vous présente JobConnect, une plateforme web full-stack que j'ai développée pour faciliter la mise en relation entre les étudiants OFPPT et les entreprises marocaines.

Le projet répond à un besoin réel : les étudiants ont souvent du mal à trouver des stages qualifiés, tandis que les entreprises peinent à recruter des jeunes talents. JobConnect résout ce problème en offrant une interface centralisée et moderne.

Techniquement, j'ai utilisé React.js pour le frontend avec Tailwind CSS pour le design moderne, Node.js et Express pour l'API backend, et MongoDB comme base de données. L'architecture repose sur une API RESTful sécurisée avec JWT pour l'authentification.

Les fonctionnalités principales incluent une inscription multi-rôles (étudiant, entreprise, admin), des tableaux de bord personnalisés, la gestion des offres d'emploi et de stage, un système de candidatures avec suivi, et une messagerie directe.

J'ai relevé plusieurs défis techniques, notamment l'implémentation de l'authentification multi-rôles, la gestion sécurisée des uploads de fichiers, et la synchronisation de l'état entre les composants React.

La plateforme est maintenant fonctionnelle avec une landing page moderne en dark mode, des tableaux de bord complets, et un système de permissions robuste. Elle peut servir de base pour un déploiement en production."

---

## 10. Résumé Visuel

```
╔════════════════════════════════════════════════════════════════════╗
║                    RAPPORT DE PROJET - JobConnect                  ║
╠════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  ┌──────────────────────────────────────────────────────────────┐  ║
║  │                    PRÉSENTATION GÉNÉRALE                     │  ║
║  ├──────────────────────────────────────────────────────────────┤  ║
║  │  Nom : JobConnect                                             │  ║
║  │  Type : Plateforme web full-stack                            │  ║
║  │  Objectif : Mise en relation étudiants-entreprises           │  ║
║  │  Cibles : Étudiants OFPPT, Entreprises marocaines           │  ║
║  └──────────────────────────────────────────────────────────────┘  ║
║                                                                      ║
║  ┌──────────────────────────────────────────────────────────────┐  ║
║  │                    TECHNOLOGIES                               │  ║
║  ├──────────────────────────────────────────────────────────────┤  ║
║  │  Frontend : React.js, Tailwind CSS, React Router, Axios      │  ║
║  │  Backend  : Node.js, Express.js, JWT, bcryptjs, Multer       │  ║
║  │  Database : MongoDB + Mongoose                               │  ║
║  │  Tools    : Vite, Docker, Nodemon                            │  ║
║  └──────────────────────────────────────────────────────────────┘  ║
║                                                                      ║
║  ┌──────────────────────────────────────────────────────────────┐  ║
║  │                    FONCTIONNALITÉS                           │  ║
║  ├──────────────────────────────────────────────────────────────┤  ║
║  │  ✓ Authentification JWT multi-rôles                           │  ║
║  │  ✓ Tableaux de bord (Student, Company, Admin)                │  ║
║  │  ✓ Gestion des offres d'emploi/stage                         │  ║
║  │  ✓ Système de candidatures avec suivi                        │  ║
║  │  ✓ Messagerie temps réel                                      │  ║
║  │  ✓ Upload de CV et logos                                     │  ║
║  │  ✓ Landing page moderne (dark mode + glassmorphism)          │  ║
║  └──────────────────────────────────────────────────────────────┘  ║
║                                                                      ║
║  ┌──────────────────────────────────────────────────────────────┐  ║
║  │                    ARCHITECTURE                               │  ║
║  ├──────────────────────────────────────────────────────────────┤  ║
║  │  Client (React) → API REST (Express) → MongoDB                │  ║
║  │  JWT Authentication + Role-Based Access Control               │  ║
║  │  Protected Routes + Context API (State Management)            │  ║
║  └──────────────────────────────────────────────────────────────┘  ║
║                                                                      ║
║  ┌──────────────────────────────────────────────────────────────┐  ║
║  │                    DÉFIS & SOLUTIONS                         │  ║
║  ├──────────────────────────────────────────────────────────────┤  ║
║  │  Défi : Auth multi-rôles → Solution : Middleware RBAC        │  ║
║  │  Défi : Upload fichiers   → Solution : Multer + validation   │  ║
║  │  Défi : Sync données     → Solution : Context API + localStorage║  ║
║  │  Défi : Routes protégées → Solution : ProtectedRoute composant║  ║
║  └──────────────────────────────────────────────────────────────┘  ║
║                                                                      ║
║  ┌──────────────────────────────────────────────────────────────┐  ║
║  │                    STATISTIQUES                              │  ║
║  ├──────────────────────────────────────────────────────────────┤  ║
║  │  Collections : 5 (Users, Companies, JobOffers, Applications,   │  ║
║  │               Messages)                                      │  ║
║  │  Routes API : 30+ endpoints RESTful                          │  ║
║  │  Components React : 40+ composants réutilisables              │  ║
║  │  Sécurité : JWT + bcrypt + Helmet + Rate Limiting            │  ║
║  └──────────────────────────────────────────────────────────────┘  ║
║                                                                      ║
╚════════════════════════════════════════════════════════════════════╝
```

---

## 🚀 Installation

### Prérequis
- Node.js >= 18
- MongoDB (local ou Atlas)
- npm ou yarn

### Backend
```bash
cd backend
npm install
cp .env.example .env   # Configurer les variables
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Docker (optionnel)
```bash
docker-compose up -d
```

## 🔐 Variables d'environnement

### Backend `.env`
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/jobconnect
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=30d
NODE_ENV=development
```

## 👤 Rôles utilisateurs
- **student** — Étudiant OFPPT
- **company** — Entreprise
- **admin** — Administrateur plateforme

## 📡 API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET  /api/auth/me`

### Students
- `GET  /api/students/profile`
- `PUT  /api/students/profile`
- `POST /api/students/upload-cv`

### Companies
- `GET  /api/companies/:id`
- `PUT  /api/companies/profile`

### Offers
- `GET  /api/offers`
- `POST /api/offers`
- `GET  /api/offers/:id`
- `PUT  /api/offers/:id`
- `DELETE /api/offers/:id`

### Applications
- `POST /api/applications`
- `GET  /api/applications/my`
- `PUT  /api/applications/:id/status`

### Messages
- `GET  /api/messages/:userId`
- `POST /api/messages`

### Admin
- `GET  /api/admin/stats`
- `GET  /api/admin/users`
- `PUT  /api/admin/users/:id`
