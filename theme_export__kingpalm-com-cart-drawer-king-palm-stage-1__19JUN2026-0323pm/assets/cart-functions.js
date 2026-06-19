/**
 * Cart functionality for product cards
 * This file contains all the functions related to adding, removing, and updating cart items
 */

/**
 * Fetches the VariantStockStatus current cart state from Shopify
 * @returns {Promise} - Promise that resolves with the cart data
 */
const SHOPIFY_STORE = "1165e2-72.myshopify.com";
// const ACCESS_TOKEN = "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";
const API_VERSION = "2025-01";

export function getVariantStockStatus(variantId) {
  const variantUrl = `https://${SHOPIFY_STORE}/admin/api/${API_VERSION}/variants/${variantId}.json`;

  return fetch(variantUrl, {
    headers: {
      "X-Shopify-Access-Token": ACCESS_TOKEN,
    },
  })
    .then((variantResponse) => {
      if (!variantResponse.ok) {
        throw new Error(
          `Failed to fetch variant details: ${variantResponse.statusText}`,
        );
      }
      return variantResponse.json();
    })
    .then((variantData) => {
      const inventoryItemId = variantData.variant.inventory_item_id;
      const inventoryUrl = `https://${SHOPIFY_STORE}/admin/api/${API_VERSION}/inventory_levels.json?inventory_item_ids=${inventoryItemId}`;

      return fetch(inventoryUrl, {
        headers: {
          "X-Shopify-Access-Token": ACCESS_TOKEN,
        },
      });
    })
    .then((inventoryResponse) => {
      if (!inventoryResponse.ok) {
        throw new Error(
          `Failed to fetch inventory levels: ${inventoryResponse.statusText}`,
        );
      }
      return inventoryResponse.json();
    })
    .then((inventoryData) => {
      // Step 3: Check stock status
      if (inventoryData.inventory_levels.length > 0) {
        const inventoryLevel = inventoryData.inventory_levels[0];
        return inventoryLevel.available > 0; // Return true if in stock, false if out of stock
      } else {
        throw new Error("No inventory levels found for the variant.");
      }
    })
    .catch((error) => {
      console.error("Error checking stock status:", error);
      return false;
    });
}
/**
 * Cart functionality for product cards
 * This file contains all the functions related to adding, removing, and updating cart items
 */

/**
 * Fetches the current cart state from Shopify
 * @returns {Promise} - Promise that resolves with the cart data
 */
export function getCart() {
  return fetch("/cart.js")
    .then((response) => response.json())
    .catch((error) => {
      console.error("Error fetching cart:", error);
      throw error;
    });
}

/**
 * Updates the cart count bubble in the UI
 */
export function updateCartBubble() {
  getCart()
    .then((cart) => {
      const cartCountBubble = document.querySelector(".cart-count-bubble");

      if (cartCountBubble) {
        cartCountBubble.innerText = cart.item_count || 0;
        cartCountBubble.style.display = cart.item_count > 0 ? "block" : "none"; // Hide if empty
      }
    })
    .catch((error) => console.error("Error updating cart bubble:", error));
}

/**
 * Adds an item to the cart using Shopify's API
 * @param {string} variantId - The variant ID of the product
 * @param {number} quantity - The quantity to add (default: 1)
 * @returns {Promise} - Promise that resolves when the cart is updated
 */
export function addToCart(variantId, freebiesLevel, quantity = 1) {
  return fetch("/cart/add.js", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      quantity: quantity,
      sections: "cart-drawer,cart-icon-bubble",
      id: variantId,
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      updateCartBubble(); // Refresh the cart after adding
      return data;
    })
    .catch((error) => {
      console.error("Error adding to cart:", error);
      throw error;
    });
}

/**
 * Updates or removes an item from the cart using Shopify's API
 * @param {string} lineItemId - The line item ID in the cart
 * @param {number} quantity - The new quantity (set to 0 to remove)
 * @returns {Promise} - Promise that resolves when the cart is updated
 */
export function reduceCartItem(lineItemId, quantity = 1) {
  return fetch("/cart/change.js", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: lineItemId, // Shopify's line item ID
      quantity: quantity, // New quantity (set to 0 to remove item)
    }),
  })
    .then((response) => response.json())
    .then((data) => {
      updateCartBubble(); // Refresh the cart UI
      return data;
    })
    .catch((error) => {
      console.error("Error updating cart item:", error);
      throw error;
    });
}

/**
 * Handles adding a product to the cart
 * @param {HTMLElement} addToCartBtn - The "Add to Cart" button element
 * @param {HTMLElement} quantityControl - The quantity control container element
 * @param {string} variantId - The variant ID of the product
 */
export function handleAddToCart(addToCartBtn, quantityControl, variantId) {
  // Update UI
  console.log("handleAddToCart function called");
  addToCartBtn.classList.add("hide-btn");
  quantityControl.classList.add("show-quantity");
  console.log("calling publist", PUB_SUB_EVENTS.cartUpdate);
  publish(PUB_SUB_EVENTS.cartUpdate, {
    source: "chat-bot",
    variantId: variantId,
  });
  // Add to cart via API
  if (variantId) {
    return addToCart(variantId, 1)
      .then((data) => {
        // Store the line item ID for future cart operations
        if (data && data.items) {
          const addedItem = data.items.find(
            (item) => item.variant_id.toString() === variantId.toString(),
          );
          if (addedItem) {
            quantityControl.setAttribute(
              "data-line-item-id",
              addedItem.key || addedItem.id,
            );
          }
        }
        return data;
      })
      .catch((error) => {
        console.error("Failed to add item to cart:", error);
        // Revert UI changes if API call fails
        addToCartBtn.classList.remove("hide-btn");
        quantityControl.classList.remove("show-quantity");
      });
  }
}

/**
 * Handles increasing the quantity of a product in the cart
 * @param {HTMLElement} quantityDisplay - The element displaying the current quantity
 * @param {string} variantId - The variant ID of the product
 */
export function handleIncreaseQuantity(quantityDisplay, variantId) {
  let quantity = parseInt(quantityDisplay.textContent);
  quantity++;
  quantityDisplay.textContent = quantity;

  // Update cart via API
  if (variantId) {
    addToCart(variantId, 1).catch((error) => {
      // Revert UI changes if API call fails
      quantity--;
      quantityDisplay.textContent = quantity;
    });
  }
}

/**
 * Handles decreasing the quantity of a product in the cart
 * @param {HTMLElement} quantityDisplay - The element displaying the current quantity
 * @param {HTMLElement} addToCartBtn - The "Add to Cart" button element
 * @param {HTMLElement} quantityControl - The quantity control container element
 * @param {string} lineItemId - The line item ID in the cart
 */
export function handleDecreaseQuantity(
  quantityDisplay,
  addToCartBtn,
  quantityControl,
  lineItemId,
) {
  let quantity = parseInt(quantityDisplay.textContent);

  if (quantity > 1) {
    // Decrease quantity if more than 1
    const newQuantity = quantity - 1;

    // Update UI optimistically
    quantityDisplay.textContent = newQuantity;

    // Update cart via API
    if (lineItemId) {
      reduceCartItem(lineItemId, newQuantity).catch((error) => {
        // Revert UI changes if API call fails
        quantityDisplay.textContent = quantity;
      });
    }
  } else {
    // Remove from cart if quantity is 1
    removeFromCart(addToCartBtn, quantityControl, lineItemId);
  }
}

/**
 * Removes a product from the cart
 * @param {HTMLElement} addToCartBtn - The "Add to Cart" button element
 * @param {HTMLElement} quantityControl - The quantity control container element
 * @param {string} lineItemId - The line item ID in the cart
 */
export function removeFromCart(addToCartBtn, quantityControl, lineItemId) {
  // Update UI optimistically
  addToCartBtn.classList.remove("hide-btn");
  quantityControl.classList.remove("show-quantity");

  // Reset quantity to 1
  const quantityDisplay = quantityControl.querySelector(".quantity-display");
  if (quantityDisplay) {
    quantityDisplay.textContent = "1";
  }

  // Remove from cart via API
  if (lineItemId) {
    reduceCartItem(lineItemId, 0).catch((error) => {
      // Revert UI changes if API call fails
      addToCartBtn.classList.add("hide-btn");
      quantityControl.classList.add("show-quantity");
    });
  }
}
