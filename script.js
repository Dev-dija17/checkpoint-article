document.addEventListener('DOMContentLoaded', () => {
  // Sélection des éléments DOM globaux
  const productList = document.querySelector('.list-products');
  const totalDisplay = document.querySelector('.total');

  /**
   * Fonction pour calculer et mettre à jour le prix total du panier.
   */
  function updateTotal() {
    let totalPrice = 0;
    // Sélectionne tous les articles du panier
    const productItems = document.querySelectorAll('.product-item');

    productItems.forEach(item => {
      // Récupère le prix unitaire stocké dans l'attribut data-price
      const unitPrice = parseFloat(item.getAttribute('data-price'));
      // Récupère la quantité actuelle
      const quantity = parseInt(item.querySelector('.quantity').textContent);

      if (!isNaN(unitPrice) && !isNaN(quantity)) {
        totalPrice += unitPrice * quantity;
      }
    });

    // Affiche le total mis à jour
    totalDisplay.textContent = `${totalPrice.toFixed(2)} $`;
  }

  /**
   * Gestion des clics sur tous les éléments interactifs du panier (délégation d'événements)
   */
  productList.addEventListener('click', (event) => {
    const target = event.target;
    // Trouve l'élément parent de l'article (la carte)
    const productItem = target.closest('.product-item');
    
    if (!productItem) return; // Ignore le clic si ce n'est pas dans un article

    const quantitySpan = productItem.querySelector('.quantity');

    // 1. Bouton d'incrémentation (+)
    if (target.classList.contains('increment-btn')) {
      let currentQuantity = parseInt(quantitySpan.textContent);
      currentQuantity++;
      quantitySpan.textContent = currentQuantity;
      updateTotal(); // Recalcule le total
    }

    // 2. Bouton de décrémentation (-)
    else if (target.classList.contains('decrement-btn')) {
      let currentQuantity = parseInt(quantitySpan.textContent);
      if (currentQuantity > 0) {
        currentQuantity--;
      }
      quantitySpan.textContent = currentQuantity;
      updateTotal(); // Recalcule le total
    }

    // 3. Bouton "J'aime" (Cœur)
    else if (target.classList.contains('like-btn')) {
      // Bascule la classe CSS 'red-heart' pour changer la couleur
      target.classList.toggle('red-heart');
    }

    // 4. Bouton "Supprimer" (Poubelle)
    // NOTE : La logique est de remettre la quantité à zéro.
    else if (target.classList.contains('remove-btn')) {
      // Remet la quantité à 0
      quantitySpan.textContent = 0;
      updateTotal(); // Recalcule le total
      
      // Si vous voulez supprimer l'article du DOM : 
      // productItem.parentElement.remove();
      // updateTotal();
    }
  });

  // --- Exécute le calcul initial au chargement de la page ---
  updateTotal();
});