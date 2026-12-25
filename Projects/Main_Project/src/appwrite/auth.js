import config from "../config/config";
import {Client , Account , ID} from 'appwrite'

export class AuthService{
    Client = new Client();
    Account;

    constructor(){
        this.Client
            .setEndpoint(config.appwriteUrl)
            .setProject(config.appwriteProjectId);
        this.Account = new Account()
    }

    async createAccount({email,password,name}){
        try {
            const UserAccount = await this.Account.create(ID.unique(),email,password,name)
            if(UserAccount){
                // 
                return this.login({email,password});
            }
            else{
                return UserAccount
            }
        } catch (error) {
            throw error;
        }
    }

    async login({email,password}){
        try {
            return await this.Account.createEmailPasswordSession(email,password)
        } catch (error) {
            throw error
        }
    }

    async getCurrentUser() {
        try {
            return await this.Account.get();
        } catch (error) {
            throw error
        }

        return null;
    }

    async logout(){
        try {
            await this.Account.deleteSessions();
        } catch (error) {
            throw error
        }
    }
}

const authService = new authService()

export default AuthService