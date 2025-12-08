# ERP System Dashboard

Un système ERP (Enterprise Resource Planning) complet développé avec React.js, incluant la gestion des produits, fournisseurs, traçabilité et transferts de stock.

## 🚀 Fonctionnalités Complétées

### 1. Page de Connexion (Login)
- Formulaire de connexion avec email et mot de passe
- Option "Se souvenir de moi"
- Connexion avec Google
- Liens vers "Mot de passe oublié" et "Inscription"
- Design avec roue ERP en arrière-plan

### 2. Dashboard Traceability
- **6 KPIs avec indicateurs de changement:**
  - Total Products Tracked (1,247) +12%
  - Total Batches (3,892) +8%
  - Movements Today (156) +24%
  - Pending Quality Checks (23) -15%
  - Avg Lead Time (4.2 days) -8%
  - Stock Accuracy (98.5%) +2%
- **4 Graphiques interactifs:**
  - Stock By Category (Bar Chart)
  - Stock Evolution (Line Chart)
  - Traceability Flow Summary (Horizontal Bar Chart)
  - Top 10 Batches by Movements (Horizontal Bar Chart)
- Barre de recherche produits/batch

### 3. Liste des Fournisseurs
- Tableau avec 9 fournisseurs
- Colonnes: Supplier ID, Name, Phone, Email, Address, Type, Status
- Filtres par colonne
- Bouton "request" pour chaque fournisseur
- Badge de statut (Active/Inactive)
- Bouton "Add" pour ajouter un fournisseur

### 4. Formulaire de Demande Fournisseur
- Sélection de date (Mois/Jour/Année)
- Champs: Item Name, Quantity, Total Price
- Informations fournisseur (Supplier, Email)
- Méthode de paiement
- Zone de notes
- Boutons: Save as Draft, Submit Request, Cancel

### 5. Liste des Transferts de Stock
- Tableau avec informations de transfert
- Colonnes: ref, date, ref.product, label.prod, DW, origine, quantity
- Filtres par mois et année
- Boutons Add/Remove pour chaque ligne

## 📁 Structure du Projet

```
/
├── index.html                 # Point d'entrée HTML
├── README.md                  # Documentation
├── css/
│   └── style.css             # Styles CSS complets
└── js/
    ├── App.js                # Composant principal React
    ├── components/
    │   ├── Sidebar.js        # Barre latérale de navigation
    │   ├── TopNav.js         # Navigation supérieure
    │   └── Layout.js         # Layout wrapper
    └── pages/
        ├── Login.js          # Page de connexion
        ├── Traceability.js   # Dashboard traçabilité
        ├── Suppliers.js      # Liste des fournisseurs
        ├── SupplierRequest.js# Formulaire demande fournisseur
        └── StockTransfer.js  # Liste transferts stock
```

## 🛠️ Technologies Utilisées

- **React 18** (via CDN)
- **Chart.js** pour les graphiques
- **Font Awesome** pour les icônes
- **Google Fonts (Inter)** pour la typographie
- **Babel** pour la transpilation JSX

## 🎨 Design

- **Couleur principale:** #1e3a5f (Bleu marine)
- **Couleur secondaire:** #4a90d9 (Bleu clair)
- **Couleur accent:** #00bcd4 (Cyan)
- **Background:** #f0f4f8 (Gris clair)

## 📍 URIs Fonctionnelles

| Page | Navigation |
|------|------------|
| Login | Page d'accueil (non connecté) |
| Traceability | Top Nav → "TRACEABILITY" |
| Suppliers | Top Nav → "Suppliers" |
| Supplier Request | Suppliers → Bouton "request" |
| Stock Transfer | Sidebar → Datawarehouse → Stock transfert |

## 🔜 Fonctionnalités Non Implémentées

- [ ] Gestion des utilisateurs (Users)
- [ ] Gestion des produits (Products)
- [ ] Services
- [ ] Facturation
- [ ] Gestion bancaire (Banks)
- [ ] Agenda
- [ ] Outils (Tools)
- [ ] Statistiques détaillées
- [ ] API backend pour la persistance des données
- [ ] Authentification réelle

## 📝 Prochaines Étapes Recommandées

1. **Intégrer une API REST** pour la gestion des données
2. **Ajouter l'authentification** avec JWT
3. **Développer les autres modules** (Products, Services, etc.)
4. **Ajouter des fonctionnalités d'export** (PDF, Excel)
5. **Implémenter la recherche globale**
6. **Ajouter des notifications** temps réel
7. **Optimiser pour mobile** (version responsive améliorée)

## 🚀 Démarrage

1. Ouvrez `index.html` dans un navigateur moderne
2. Cliquez sur "Login" pour accéder au dashboard
3. Naviguez entre les pages via le menu supérieur et la sidebar

## 📄 Licence

Projet ERP Dashboard - Développé avec React.js
