# Plan du site Église — Next.js

## Stack recommandée

- Next.js App Router
- TypeScript
- Tailwind CSS
- CMS optionnel:
  - Sanity
  - Strapi
  - Payload CMS
- Déploiement:
  - Vercel

---

# Structure du site

```txt
app/
│
├── page.tsx
├── historique/
│   └── page.tsx
│
├── branches/
│   ├── page.tsx
│   └── [slug]/
│       └── page.tsx
│
├── calendrier/
│   └── page.tsx
│
├── contact/
│   └── page.tsx
│
├── components/
│   ├── layout/
│   ├── home/
│   ├── branches/
│   ├── calendar/
│   └── ui/
│
├── data/
│   ├── branches.ts
│   ├── events.ts
│   └── recurring-events.ts
│
└── lib/
```

---

# Navigation principale

- Accueil
- Historique
- Branches
- Calendrier
- Contact

---

# Page d’accueil

## Sections

### Hero

- Nom de l’église
- Verset ou slogan
- Bouton:
  - Voir le prochain culte
  - Voir le calendrier

---

### Prochain culte

Informations:

- Date
- Heure
- Branche
- Lieu
- Pasteur ou responsable

---

### Mot du pasteur

- Photo
- Message court
- Signature

---

### Évènements à venir

Afficher:

- Titre
- Date
- Branche concernée
- Lieu

---

### Contact rapide

- Adresse
- Téléphone
- Email
- Réseaux sociaux

---

# Page Historique

## Sections

- Introduction
- Fondation
- Dates importantes
- Vision
- Mission
- Valeurs
- Galerie photos

---

# Page Branches

## Affichage

- Grid responsive
- Recherche
- Filtre par catégorie

---

# Catégories de branches

## Sampana

### SSA

- Nom complet:
  - Sampana Sekoly Alahady
- Abréviation:
  - SSA

### SAF

- Nom complet:
  - Sampana Fifohazana
- Abréviation:
  - SAFIF

### SAM

- Nom complet:
  - Sampana Mpanazava sy Tily
- Abréviation:
  - SAMPATI

### DOR

- Nom complet:
  - Sampana Dorkasy
- Abréviation:
  - DORKASY

### SLK

- Nom complet:
  - Sampana Lehilahy Kristiana
- Abréviation:
  - SLK

### STK

- Nom complet:
  - Sampana Tanora Kristiana
- Abréviation:
  - STK

---

## Fikambanana

### FLD

- Nom complet:
  - Fikambanan'ny Loholona sy Diakona
- Abréviation:
  - FLD

### AFF

- Nom complet:
  - Asa sy Fitoriana ny Filazantsara
- Abréviation:
  - AFF

### FIM

- Nom complet:
  - Fikambanan'ny Mpitendry Zavamaneno
- Abréviation:
  - FIMPIZ

### MIA

- Nom complet:
  - Antoko Mpihira Miako Fiderana
- Abréviation:
  - Miako Fiderana

---

## Voamiera

### HAZ

- Nom complet:
  - Voamieran'ny Hazakazaka Masina
- Abréviation:
  - Hazakazaka Masina

### FAN

- Nom complet:
  - Voamieran'ny Fananana
- Abréviation:
  - Fananana

### VOL

- Nom complet:
  - Voamieran'ny Vola
- Abréviation:
  - Vola

### SOS

- Nom complet:
  - Voamieran'ny Sosialy
- Abréviation:
  - Sosialy

### TET

- Nom complet:
  - Voamieran'ny Tetikasa
- Abréviation:
  - Tetikasa

### SER

- Nom complet:
  - Voamieran'ny Serasera sy Teknika
- Abréviation:
  - Serasera

---

# Page Détails Branche

## URL

```txt
/branches/ssa
/branches/saf
/branches/stk
```

## Sections

### Header

- Logo
- Nom
- Description

---

### Informations

- Responsable
- Horaires
- Lieu
- Téléphone
- Email

---

### Évènements

- Réunions
- Activités
- Conférences
- Répétitions

---

### Virement Interac

Informations:

- Email
- Nom du destinataire
- Instructions

---

# Page Calendrier

## Sections

### Calendrier principal

Afficher:

- Mois actuel
- Prochain mois

Fonctionnalités:

- Navigation mois précédent/suivant
- Responsive mobile
- Vue desktop complète

---

### Évènements récurrents

Exemples:

- Culte du dimanche
- Réunion de prière
- Répétition chorale
- Jeunesse
- École du dimanche

---

### Filtrage

Filtres:

- Branche
- Catégorie
- Date

---

# Composants principaux

```txt
components/
│
├── layout/
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── MobileNav.tsx
│
├── home/
│   ├── HeroSection.tsx
│   ├── NextServiceSection.tsx
│   ├── PastorMessageSection.tsx
│   ├── UpcomingEventsSection.tsx
│   └── ContactSection.tsx
│
├── branches/
│   ├── BranchCard.tsx
│   ├── BranchHeader.tsx
│   ├── BranchEvents.tsx
│   └── InteracCard.tsx
│
├── calendar/
│   ├── CalendarGrid.tsx
│   ├── EventCard.tsx
│   └── RecurringEvents.tsx
│
└── ui/
```

---

# Modèles de données

## Branch

```ts
type Branch = {
  id: string;
  slug: string;
  code: string;
  name: string;
  shortName: string;
  category: "sampana" | "fikambanana" | "voamiera";
  description: string;
  logo: string;
  email?: string;
  phone?: string;
  interacEmail?: string;
};
```

---

## Event

```ts
type Event = {
  id: string;
  title: string;
  description?: string;
  branchSlug?: string;
  startDate: string;
  endDate?: string;
  isRecurring: boolean;
  recurrenceLabel?: string;
  location?: string;
};
```

Instruction: Minimal stack
