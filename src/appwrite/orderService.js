import { Client, Databases, ID, Query } from "appwrite";
import conf from "../conf/conf";

const client = new Client()
  .setEndpoint(conf.appwriteUrl)
  .setProject(conf.appwriteProjectId);

const databases = new Databases(client);

const orderService = {
  async createOrder(data) {
    return databases.createDocument(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId,
      ID.unique(),
      data
    );
  },

  async getOrders() {
    return databases.listDocuments(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId,
      [Query.orderDesc("$createdAt")]
    );
  },

  async getOrdersPaginated({ page = 1, limit = 10, status = "all" } = {}) {
    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.max(1, Number(limit) || 10);
    const offset = (safePage - 1) * safeLimit;

    const queries = [
      Query.orderDesc("$createdAt"),
      Query.limit(safeLimit),
      Query.offset(offset),
    ];

    if (status !== "all") {
      queries.push(Query.equal("status", status));
    }

    return databases.listDocuments(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId,
      queries
    );
  },

  getOrder: async (id) => {
    try {
      const order = await databases.getDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,  // Your orders collection ID
        id                     // The document ID
      );
      return order;
    } catch (error) {
      console.error("Failed to fetch order:", error);
      throw error; // Let the caller handle the error
    }
  },

  async updateOrder(id, data) {
    return databases.updateDocument(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId,
      id,
      data
    );
  },

  async deleteOrder(id) {
    return databases.deleteDocument(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId,
      id
    );
  },
};

export default orderService;
