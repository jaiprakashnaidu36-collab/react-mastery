import config from "../config/config";
import {Client , Account , ID, Databases , Storage , Query} from 'appwrite'


export class Service{
    Client = new Client();
    databases;
    bucket;

    constructor(){
        this.Client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId);
        this.databases = new Databases(this.Client)
        this.bucket = new Storage(this.Client)
    }

    async createPost({title,slug,content,featuredImage,status,userID}){
        try {
           return await this.databases.createDocument(
            config.appwriteDatabaseId,
            config.appwriteCollectionId,
            slug,
            {
                title,
                content,
                featuredImage,
                status,
                userID
            }
           )         
        } catch (error) {
            throw error
        }
    }

    async updataPost(slug,{title,content,featuredImage,status}){
        try {
            return await this.databases.updateDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug,{
                    title,
                    content,
                    featuredImage,
                    status
                }
            )
        } catch (error) {
            throw error
        }
    }

    async deletePost(slug){
        try {
             await this.databases.deleteDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug

            )
            return true
        } catch (error) {
            console.log(error) 
            return false
        }
    }

    async getDocument(slug){
        try {
            return await this.databases.getDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug
            )
        } catch (error) {
            throw error
        }
    }

    async getPost(query = [Query.equal("status" , "active")]){
        try {
            return await this.databases.listDocuments(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                query,

            )
        } catch (error) {
            throw error
            return false
        }
    }

    async uploadFile(file){
        try {
            return await this.bucket.createFile(
                config.appwriteBucketId,
                ID.unique(),
                file,
            )
        } catch (error) {
            throw error
        }
    }

    async deleteFile(fileID){
        try {
            return await this.bucket.deleteFile(
                config.appwriteBucketId,
                fileID
            )
        } catch (error) {
            throw error
        }
    }

    getFilePreview_(fileID){
        return this.bucket.getFilePreview(
            config.appwriteBucketId,
            fileID
        )
    }
}


const service = new Serviceervice()
export default service