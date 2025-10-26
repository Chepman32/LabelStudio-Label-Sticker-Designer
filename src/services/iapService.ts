// In-App Purchase Service

import {
  initConnection,
  getProducts,
  requestPurchase,
  finishTransaction,
  purchaseUpdatedListener,
  purchaseErrorListener,
  Product,
  Purchase,
} from 'react-native-iap';
import { PRODUCT_IDS } from '../utils/constants';

class IAPService {
  private purchaseUpdateSubscription: any = null;
  private purchaseErrorSubscription: any = null;

  /**
   * Initialize IAP connection
   */
  async initialize(): Promise<void> {
    try {
      await initConnection();

      // Set up listeners
      this.purchaseUpdateSubscription = purchaseUpdatedListener((purchase: Purchase) => {
        this.handlePurchaseUpdate(purchase);
      });

      this.purchaseErrorSubscription = purchaseErrorListener((error: any) => {
        console.error('Purchase error:', error);
      });
    } catch (error) {
      console.error('IAP initialization error:', error);
    }
  }

  /**
   * Get available products
   */
  async getProducts(): Promise<Product[]> {
    try {
      const products = await getProducts({
        skus: Object.values(PRODUCT_IDS),
      });
      return products;
    } catch (error) {
      console.error('Get products error:', error);
      return [];
    }
  }

  /**
   * Purchase a product
   */
  async purchase(productId: string): Promise<void> {
    try {
      await requestPurchase({ sku: productId });
    } catch (error) {
      console.error('Purchase request error:', error);
      throw error;
    }
  }

  /**
   * Handle purchase update
   */
  private async handlePurchaseUpdate(purchase: Purchase): Promise<void> {
    try {
      const receipt = purchase.transactionReceipt;

      if (receipt) {
        // Verify receipt with your backend (if you have one)
        // For offline-first app, we trust the receipt

        // Grant the purchase
        // Update store state

        // Finish the transaction
        await finishTransaction({ purchase });
      }
    } catch (error) {
      console.error('Handle purchase error:', error);
    }
  }

  /**
   * Restore purchases
   */
  async restorePurchases(): Promise<void> {
    try {
      // Restoration logic would go here
      // This is handled automatically by react-native-iap
    } catch (error) {
      console.error('Restore purchases error:', error);
    }
  }

  /**
   * Clean up
   */
  async cleanup(): Promise<void> {
    if (this.purchaseUpdateSubscription) {
      this.purchaseUpdateSubscription.remove();
      this.purchaseUpdateSubscription = null;
    }

    if (this.purchaseErrorSubscription) {
      this.purchaseErrorSubscription.remove();
      this.purchaseErrorSubscription = null;
    }
  }
}

export const iapService = new IAPService();
