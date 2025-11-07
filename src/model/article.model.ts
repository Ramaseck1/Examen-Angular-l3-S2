 export interface Article {
  id?: string;
  nom: string;
  categorie: string;
  unite: string;
  prixReference?: number;
  description?: string;
  dateCreation?: string;
}

// Interface pour les articles dans un approvisionnement
export interface ArticleAppro {
  articleId?: string;
  nom: string;
  quantite: number;
  prixUnitaire: number;
  montant: number;
}

// Liste des catégories d'articles
export const CATEGORIES_ARTICLES = [
  'Tissu',
  'Fil',
  'Accessoires',
  'Fournitures',
  'Autres'
];

 export const UNITES_MESURE = [
  'Mètre',
  'Pièce',
  'Rouleau',
  'Boîte',
  'Kg',
  'Lot'
];