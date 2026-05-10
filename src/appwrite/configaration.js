import config from "../config/config";
import { Client, Databases, ID, Storage, Query } from "appwrite";

export class Service {
  client = new Client();
  databases;
  bucket;

  constructor() {
    this.client
      .setEndpoint(config.appwriteUrl)
      .setProject(config.appwriteProjectid);
    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
  }

  async createPost({ title, slug, content, featuredImage, status, userId }) {
    try {
      return await this.databases.createDocument(
        config.appwriteDatabaseid,
        config.appwriteCollectionid,
        slug,
        {
          title,
          content,
          featuredimage: featuredImage,
          status,
          userid: userId,
        },
      );
    } catch (error) {
      console.log("Appwrite serive:: createPost:: error", error);
    }
  }

  async updatePost(slug, { title, content, featuredImage, status }) {
    try {
      return await this.databases.updateDocument(
        config.appwriteDatabaseid,
        config.appwriteCollectionid,
        slug,
        {
          title,
          content,
          featuredimage: featuredImage,
          status,
        },
      );
    } catch (error) {
      console.log("Appwrite serive:: createPost:: error", error);
    }
  }

  async deletePost(slug) {
    try {
      await this.databases.deleteDocument(
        config.appwriteDatabaseid,
        config.appwriteCollectionid,
        slug,
      );
      return true;
    } catch (error) {
      console.log("Appwrite serive:: deletePost:: error", error);
      return false;
    }
  }

  async getPost(slug) {
    try {
      return await this.databases.getDocument(
        config.appwriteDatabaseid,
        config.appwriteCollectionid,
        slug,
      );
    } catch (error) {
      console.log("Appwrite serive:: getPost:: error", error);
      return false;
    }
  }

  async getPosts(queries = [Query.equal("status", "active")]) {
    try {
      return await this.databases.listDocuments(
        config.appwriteDatabaseid,
        config.appwriteCollectionid,
        queries,
      );
    } catch (error) {
      console.log("Appwrite serive:: getPost:: error", error);
      return false;
    }
  }

  //file upload service

  async uploadFile(file) {
    try {
      return await this.bucket.createFile(
        config.appwriteBucketid,
        ID.unique(),
        file,
      );
    } catch (error) {
      console.log("Appwrite serive:: uploadFile:: error", error);
      return false;
    }
  }

  async deleteFile(fileId) {
    try {
      await this.bucket.deleteFile(config.appwriteBucketid, fileId);
      return true;
    } catch (error) {
      console.log("Appwrite serive:: deleteFalse:: error", error);
      return false;
    }
  }

  getFilePreview(fileId) {
    return this.bucket.getFileView(config.appwriteBucketid, fileId);
  }
}

const service = new Service();
export default service;
