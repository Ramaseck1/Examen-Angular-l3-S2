import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface Approvisionnement {
  reference: string;
  date: string;
  fournisseur: string;
  nbArticles: number;
  montantTotal: number;
  statut: 'Reçu' | 'En attente';
}

@Component({
  selector: 'app-liste-appro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './liste-appro.html',
  styleUrls: ['./liste-appro.css']
})
export class ListeAppro implements OnInit {
  // Propriétés de filtrage
  searchTerm: string = '';
  selectedFournisseur: string = '';
  selectedArticle: string = '';
  dateDebut: string = '';
  dateFin: string = '';
  sortOrder: string = 'recent';

  // Données des approvisionnements
  approvisionnements: Approvisionnement[] = [
    {
      reference: 'APP-2023-001',
      date: '15/04/2023',
      fournisseur: 'Textiles Dakar SARL',
      nbArticles: 4,
      montantTotal: 750000,
      statut: 'Reçu'
    },
    {
      reference: 'APP-2023-002',
      date: '10/04/2023',
      fournisseur: 'Mercerie Centrale',
      nbArticles: 3,
      montantTotal: 320000,
      statut: 'Reçu'
    },
    {
      reference: 'APP-2023-003',
      date: '05/04/2023',
      fournisseur: 'Tissus Premium',
      nbArticles: 5,
      montantTotal: 450000,
      statut: 'En attente'
    },
    {
      reference: 'APP-2023-004',
      date: '01/04/2023',
      fournisseur: 'Textiles Dakar SARL',
      nbArticles: 6,
      montantTotal: 680000,
      statut: 'Reçu'
    },
    {
      reference: 'APP-2023-005',
      date: '25/03/2023',
      fournisseur: 'Mercerie Centrale',
      nbArticles: 2,
      montantTotal: 520000,
      statut: 'Reçu'
    }
  ];

  // Approvisionnements filtrés
  filteredApprovisionnements: Approvisionnement[] = [];
  
  // Pagination
  currentPage: number = 1;
  itemsPerPage: number = 5;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Initialiser la liste filtrée avec toutes les données
    this.filteredApprovisionnements = [...this.approvisionnements];
    console.log('Liste des approvisionnements chargée:', this.approvisionnements.length);
  }

  /**
   * Calcule le montant total de tous les approvisionnements filtrés
   */
  get totalApprovisionnements(): number {
    return this.filteredApprovisionnements.reduce((sum, a) => sum + a.montantTotal, 0);
  }

  /**
   * Retourne le nombre d'approvisionnements filtrés
   */
  get nombreApprovisionnements(): number {
    return this.filteredApprovisionnements.length;
  }

  /**
   * Calcule le fournisseur principal avec son montant et pourcentage
   */
  get fournisseurPrincipal(): { nom: string; montant: number; pourcentage: number } {
    const fournisseurs = new Map<string, number>();
    
    // Calculer le montant total par fournisseur
    this.filteredApprovisionnements.forEach(a => {
      const current = fournisseurs.get(a.fournisseur) || 0;
      fournisseurs.set(a.fournisseur, current + a.montantTotal);
    });

    // Trouver le fournisseur avec le montant le plus élevé
    let maxFournisseur = '';
    let maxMontant = 0;

    fournisseurs.forEach((montant, nom) => {
      if (montant > maxMontant) {
        maxMontant = montant;
        maxFournisseur = nom;
      }
    });

    // Calculer le pourcentage
    const pourcentage = this.totalApprovisionnements > 0 
      ? (maxMontant / this.totalApprovisionnements) * 100 
      : 0;

    return {
      nom: maxFournisseur || 'Aucun',
      montant: maxMontant,
      pourcentage: pourcentage
    };
  }

  /**
   * Retourne les approvisionnements de la page actuelle
   */
  get paginatedApprovisionnements(): Approvisionnement[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.filteredApprovisionnements.slice(start, end);
  }

  /**
   * Calcule le nombre total de pages
   */
  get totalPages(): number {
    return Math.ceil(this.filteredApprovisionnements.length / this.itemsPerPage);
  }

  /**
   * Applique les filtres de recherche
   */
  filtrer(): void {
    console.log('Filtrage avec:', {
      searchTerm: this.searchTerm,
      fournisseur: this.selectedFournisseur,
      article: this.selectedArticle,
      dateDebut: this.dateDebut,
      dateFin: this.dateFin,
      sortOrder: this.sortOrder
    });

    this.filteredApprovisionnements = this.approvisionnements.filter(a => {
      // Filtre de recherche (référence ou fournisseur)
      const matchSearch = !this.searchTerm || 
        a.reference.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        a.fournisseur.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      // Filtre par fournisseur
      const matchFournisseur = !this.selectedFournisseur || 
        a.fournisseur === this.selectedFournisseur;
      
      // TODO: Ajouter filtre par article et dates si nécessaire
      
      return matchSearch && matchFournisseur;
    });

    // Appliquer le tri
    this.applierTri();

    // Revenir à la première page
    this.currentPage = 1;

    console.log('Résultats du filtrage:', this.filteredApprovisionnements.length);
  }

  /**
   * Applique le tri sur les approvisionnements filtrés
   */
  applierTri(): void {
    switch (this.sortOrder) {
      case 'recent':
        // Tri par date décroissante (plus récent d'abord)
        this.filteredApprovisionnements.sort((a, b) => {
          return this.comparerDates(b.date, a.date);
        });
        break;
      case 'ancien':
        // Tri par date croissante (plus ancien d'abord)
        this.filteredApprovisionnements.sort((a, b) => {
          return this.comparerDates(a.date, b.date);
        });
        break;
      case 'montant':
        // Tri par montant décroissant
        this.filteredApprovisionnements.sort((a, b) => b.montantTotal - a.montantTotal);
        break;
    }
  }

  /**
   * Compare deux dates au format DD/MM/YYYY
   */
  comparerDates(date1: string, date2: string): number {
    const [j1, m1, a1] = date1.split('/').map(Number);
    const [j2, m2, a2] = date2.split('/').map(Number);
    const d1 = new Date(a1, m1 - 1, j1);
    const d2 = new Date(a2, m2 - 1, j2);
    return d1.getTime() - d2.getTime();
  }

  /**
   * Réinitialise tous les filtres
   */
  reinitialiser(): void {
    this.searchTerm = '';
    this.selectedFournisseur = '';
    this.selectedArticle = '';
    this.dateDebut = '';
    this.dateFin = '';
    this.sortOrder = 'recent';
    this.filteredApprovisionnements = [...this.approvisionnements];
    this.currentPage = 1;

    console.log('Filtres réinitialisés');
  }

  /**
   * Navigation vers une page spécifique
   */
  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      console.log('Navigation vers la page:', page);
    }
  }

  /**
   * Navigation vers la page suivante
   */
  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      console.log('Page suivante:', this.currentPage);
    }
  }

  /**
   * Navigation vers la page précédente
   */
  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      console.log('Page précédente:', this.currentPage);
    }
  }

  /**
   * Navigation vers le formulaire de nouvel approvisionnement
   */
  nouvelApprovisionnement(): void {
    this.router.navigate(['/approvisionnement']);
  }

  /**
   * Affiche les détails d'un approvisionnement
   */
  voirDetails(appro: Approvisionnement): void {
    console.log('Voir détails de:', appro);
    // TODO: Navigation vers la page de détails
    // this.router.navigate(['/appro/details', appro.reference]);
    alert(`Détails de ${appro.reference}\nFournisseur: ${appro.fournisseur}\nMontant: ${appro.montantTotal} FCFA`);
  }

  /**
   * Modifie un approvisionnement
   */
  modifier(appro: Approvisionnement): void {
    console.log('Modifier:', appro);
    // TODO: Navigation vers la page de modification
    // this.router.navigate(['/appro/edit', appro.reference]);
    alert(`Modification de ${appro.reference}`);
  }

  /**
   * Supprime un approvisionnement
   */
  supprimer(appro: Approvisionnement): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'approvisionnement ${appro.reference} ?\n\nCette action est irréversible.`)) {
      // Supprimer de la liste principale
      this.approvisionnements = this.approvisionnements.filter(a => a.reference !== appro.reference);
      
      // Réappliquer les filtres
      this.filtrer();
      
      console.log('Approvisionnement supprimé:', appro.reference);
      
      // TODO: Appeler le service pour supprimer en base de données
      // this.approvisionnementService.delete(appro.reference).subscribe(...)
    }
  }
}