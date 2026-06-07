# EPF Marketplace - Frontend React

Frontend React/Vite pour l'API Laravel EPF Marketplace.

## Prerequis

- Node.js
- API Laravel lancee sur `http://127.0.0.1:8000`
- Base de donnees migree et seedee cote backend

## Installation

```bash
npm install
```

Copier le fichier d'environnement :

```bash
cp .env.example .env
```

Sous Windows PowerShell :

```powershell
Copy-Item .env.example .env
```

La variable attendue est :

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

## Lancement

```bash
npm run dev
```

Le frontend est accessible sur :

```text
http://localhost:5173
```

## Comptes de demonstration

Apres les seeders Laravel :

```text
Acheteur : buyer@example.com / secret12
Vendeur  : seller@example.com / secret12
Admin    : admin@example.com / secret12
```

## Scripts

```bash
npm run dev
npm run build
npm run lint
```

## Fonctionnalites deja mises en place

- Configuration API avec `axios`
- Token Bearer envoye automatiquement
- Deconnexion automatique en cas de `401`
- Gestion du message `403`
- `AuthContext` pour l'utilisateur connecte
- `CartContext` avec persistance locale
- Routes publiques et routes protegees
- Routes par role `seller` et `admin`
- Formulaires connexion, inscription et profil
- Catalogue produits connecte a l'API
