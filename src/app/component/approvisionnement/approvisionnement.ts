import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Article {
  nom: string;
  quantite: number;
  prixUnitaire: number;
  montant: number;
}

@Component({
  selector: 'app-approvissionnement',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './approvisionnement.html',
  styleUrls: ['./approvisionnement.css']
})
export class Approvisionnement {
articlesDisponibles: string[] = [
  'Tissu coton',
  'Tissu polyester',
  'Fil à coudre',
  'Boutons',
  'Fermetures éclair'
];

// Champs du modal
nouvelArticleNom: string = '';

   dateAppro: string = '';
  fournisseur: string = '';
  reference: string = '';
  observations: string = '';
  
   articleSelectionne: string = '';
  quantite: number = 0;
  prixUnitaire: number = 0;
  
   articles: Article[] = [];

  constructor(private router: Router) {}

   
  get montantTotal(): number {
    return this.articles.reduce((sum, article) => sum + article.montant, 0);
  }

 
  ajouterArticle(): void {
    // Validation des champs
    if (!this.articleSelectionne) {
      alert('Veuillez sélectionner un article.');
      return;
    }

    if (this.quantite <= 0) {
      alert('Veuillez entrer une quantité valide.');
      return;
    }

    if (this.prixUnitaire <= 0) {
      alert('Veuillez entrer un prix unitaire valide.');
      return;
    }

    // Calcul du montant
    const montant = this.quantite * this.prixUnitaire;

    // Ajout de l'article
    this.articles.push({
      nom: this.articleSelectionne,
      quantite: this.quantite,
      prixUnitaire: this.prixUnitaire,
      montant: montant
    });
    
     this.articleSelectionne = '';
    this.quantite = 0;
    this.prixUnitaire = 0;

    console.log('Article ajouté:', this.articles);
  }

  isModalOpen: boolean = false;

ouvrirModal() {
  this.isModalOpen = true;
}

fermerModal() {
  this.isModalOpen = false;
  this.nouvelArticleNom = '';
}

ajouterNouvelArticle() {
  if (!this.nouvelArticleNom.trim()) {
    alert("Veuillez saisir un nom d'article.");
    return;
  }

  this.articlesDisponibles.push(this.nouvelArticleNom.trim());
  this.articleSelectionne = this.nouvelArticleNom.trim();
  this.nouvelArticleNom = '';
  this.isModalOpen = false;

  console.log("Nouvel article ajouté :", this.articlesDisponibles);
}

  /**
    * @param index Index de l'article à supprimer
   */
  supprimerArticle(index: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet article ?')) {
      this.articles.splice(index, 1);
      console.log('Article supprimé. Liste actuelle:', this.articles);
    }
  }

  
  annuler(): void {
    if (this.articles.length > 0 || this.dateAppro || this.fournisseur || this.reference || this.observations) {
      if (!confirm('Êtes-vous sûr de vouloir annuler ? Toutes les données seront perdues.')) {
        return;
      }
    }

     this.dateAppro = '';
    this.fournisseur = '';
    this.reference = '';
    this.observations = '';
    this.articleSelectionne = '';
    this.quantite = 0;
    this.prixUnitaire = 0;
    this.articles = [];

    console.log('Formulaire réinitialisé');
  }

   
  enregistrer(): void {
    // Validation
    if (!this.dateAppro) {
      alert('Veuillez sélectionner une date d\'approvisionnement.');
      return;
    }

    if (!this.fournisseur) {
      alert('Veuillez sélectionner un fournisseur.');
      return;
    }

    if (this.articles.length === 0) {
      alert('Veuillez ajouter au moins un article.');
      return;
    }

    // Préparation des données
    const approvisionnement = {
      date: this.dateAppro,
      fournisseur: this.fournisseur,
      reference: this.reference || `APP-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
      observations: this.observations,
      articles: this.articles,
      montantTotal: this.montantTotal,
      statut: 'En attente',
      dateCreation: new Date().toISOString()
    };

    // Simulation de l'enregistrement
    console.log('Enregistrement de l\'approvisionnement:', approvisionnement);

   
    alert('Approvisionnement enregistré avec succès!');
    
     this.router.navigate(['/liste-appro']);
  }

  /**
   * Retourne à la liste des approvisionnements
   */
  retourListe(): void {
    if (this.articles.length > 0 || this.dateAppro || this.fournisseur) {
      if (!confirm('Voulez-vous vraiment quitter ? Les données non enregistrées seront perdues.')) {
        return;
      }
    }
    
    this.router.navigate(['/liste-appro']);
  }
  nouvelArticle = {
  nom: '',
  prix: 0,
  qte: 0,
  date: ''
};
}