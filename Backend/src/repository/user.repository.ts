import User, {IUser} from "../model/user.model";
const crypto = require('crypto');
import { Encrypt } from '../encrypt';
const jwt = require("jsonwebtoken");
const { Op } = require("sequelize");

class UserRepository{
    private static userRepository: UserRepository;
    connString: string = "";

    private constructor(){}

    public static getInstance(){
        if(!this.userRepository){
            this.userRepository = new UserRepository();
        }
        return this.userRepository;
    }

    public async getUsers(): Promise<IUser[]>{
        try {
            let users = await User.findAll();
            return users.map((u:any) => u.get() as IUser);
        } catch (error) {
            console.log(error);
            throw new Error("error");
        }
    }

    public async getUser(user: IUser): Promise<IUser | any>{
        try {
            const username = user.username.toLowerCase();
            const password = user.password;
            let machedUser = await User.findOne({where: {username: username}});
            console.log('macheduser: ', machedUser?.get() as IUser);
            let matchedUserdb = machedUser?.get() as any;
            if(matchedUserdb){
                let isMached = await Encrypt.comparePassword(password, matchedUserdb.password);
                if(isMached){
                    delete matchedUserdb.dataValues.password;
                    matchedUserdb.dataValues.token = this.getToken(matchedUserdb);
                    return matchedUserdb;
                }
            }
           
            return null;
            //throw new Error('Incorrect Username or Password');
            // return User.findOne({
            //     where: {
            //         [Op.or]: [{username: username}]
            //     }
            // }).then((userdb: any) =>{
            //     if(!userdb) return null;
            //     return Encrypt.comparePassword(password, userdb.password).then((isMatch)=>{
            //         if(isMatch){
            //             delete userdb.dataValues.password;
            //             userdb.dataValues.token = this.getToken(userdb);
            //         }
            //         return userdb;
            //     },
            //     (error) =>{
            //         throw error;
            //     });
            // })
        } catch (error) {
            throw error;
        }
    }

    private getToken(user: IUser){
        return jwt.sign({id:user.id, username: user.username}, process.env.SECRET, {
            expiresIn: 86400 // 24 hours
        });
    }

    public async verifyToken(token: string){
        try {
            const decoded = jwt.verify(token, process.env.SECRET) as any;
            return decoded;
        } catch (error) {
            throw error;            
        }
    }
    
    public async createUser(user: any): Promise<any>{
        try {
            //check user existing 
            let userdb = await User.findOne({where: {username: user.username}});
            if(userdb) throw new Error( "User already exist.");
            user.password = await Encrypt.cryptPassword(user.password);
            let result = await User.create(user);
            delete result.dataValues.password;
            return result;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    private async createPasswordResetToken(user: IUser) {
        const resetToken = crypto.randomBytes(32).toString('hex');
      
        let passwordResetToken = crypto
          .createHash('sha256')
          .update(resetToken)
          .digest('hex');
        
        //console.log({ resetToken }, passwordResetToken);
        // update passwordResetExpires and passwordResetToken in user table 
        let passwordResetExpires = Date.now() + 10 * 60 * 1000;
        await User.update({ passwordResetToken: passwordResetToken, passwordResetExpires: passwordResetExpires}, {
            where: {
                id: user.id
            }
          });

        return resetToken;
    };

    private async getUserByEmail(email: string) : Promise<IUser>{
        try {
            let user = await User.findOne({where: {username: email}});
            return user?.get() as IUser;
        } catch (error) {
            console.log(error);
            throw new Error("error");
        }
    }

    public async forgotPassword (email: string) : Promise<any>{
        // 1) Get user based on posted email
        const user:any = await this.getUserByEmail(email);
        if(!user){
            throw new Error('There is no user with the email.');
        }

        //2) Generate the random reset token
        const resetToken = await this.createPasswordResetToken(user);
        return {resetToken, user: user.dataValues} ;
    }


    public async getUserByToken(token: string): Promise<IUser> {
        let user; 
        const hashedToken = crypto
        .createHash('sha256')
        .update(token)
        .digest('hex');

        try {
            user = await User.findOne({
                where:  {
                    [Op.and]:[
                  {passwordResetToken: hashedToken},
                  {passwordResetExpires: { [Op.gt]: new Date() }},
                ]},
              });
        } catch (error) {
            console.log(error);
            console.log(error)
            throw error;
        }

        // 2) If token has not expired, and there is user, set the new password
        if (!user) {
            //return next(new AppError('Token is invalid or has expired', 400));
            console.log('user not exits')
            throw new Error('user not exists. Token is invalid or has expired')
            
        }

        return user.get() as IUser;
    }

    public async updateUser(user: any): Promise<any>{
        let userdb
        try {
            userdb = await User.update({
                firstname: user.firstname, 
                lastname: user.lastname,
                password: user.password = await Encrypt.cryptPassword(user.password),
                token: user.token,
                passwordChangedAt: user.passwordChangedAt,
                passwordResetToken: user.passwordResetToken,
                passwordResetExpires: user.passwordResetExpires
            },{ 
                where: {
                id: user.id
            }
        });
    
        } catch (error) {
            console.log(error)
            throw error;
        }
        return userdb;
    }

    public async updatePassword(user: any, currentPassword: string, toChangePassword: string): Promise<boolean>{
        const password = currentPassword;
        let isUpdated: boolean = false;
        let userdb:any = new User();
        try {
            let encriptedPasswordToChange = await Encrypt.cryptPassword(toChangePassword);
            userdb = await User.findByPk(user.id); 
            let isMatch = await Encrypt.comparePassword(currentPassword, userdb.password);
            if(isMatch){
                await User.update({password: encriptedPasswordToChange}, {where: {id: user.id}});
                isUpdated = true;
            }
        } catch (error) {
            throw error;
        }
        return isUpdated;
    }

    public async updateMe(user: any): Promise<any>{
        try {
            let updateUser = await User.update({firstname: user.firstname, lastname: user.lastname}, {where: {id: user.id}});
            return updateUser;
        } catch (error) {
            throw error;
        }
    }
}

export default UserRepository;


// import User, { IUser } from "../model/user.model";
// import crypto from "crypto";
// import { Encrypt } from "../encrypt";
// import jwt from "jsonwebtoken";
// import { Op } from "sequelize";

// class UserRepository {
//     private static userRepository: UserRepository;

//     private constructor() {}

//     public static getInstance(): UserRepository {
//         if (!this.userRepository) {
//             this.userRepository = new UserRepository();
//         }
//         return this.userRepository;
//     }

//     public async getUsers(): Promise<IUser[]> {
//         try {
//             const users = await User.findAll();
//             return users.map((user) => user.get() as IUser);
//         } catch (error) {
//             console.error("Error fetching users:", error);
//             throw new Error("Error fetching users");
//         }
//     }

//     public async getUser(user: IUser): Promise<IUser | null> {
//         try {
//             const username = user.username.toLowerCase();
//             const password = user.password;

//             const matchedUser = await User.findOne({ where: { username } });

//             if (!matchedUser) {
//                 return null;
//             }

//             // const passwordHash = matchedUser.get("password") as string | undefined;
//             // if (!passwordHash) {
//             //     throw new Error("Password hash not found for the user");
//             // }

//             //const isMatched = await Encrypt.comparePassword(password, passwordHash);
//             const passwordHash = matchedUser.get("password") as string | undefined;
//             if (!passwordHash) {
//                 throw new Error("Password hash is undefined for the matched user.");
//             }
//             else{
//                 const isMatched = await Encrypt.comparePassword(password, passwordHash);
//             }
            
                        
//             if (isMatched) {
//                 const userObject = matchedUser.get() as IUser;
//                 delete userObject.password;
//                 userObject.token = this.getToken(userObject);
//                 return userObject;
//             }

//             return null;
//         } catch (error) {
//             console.error("Error in getUser:", error);
//             throw new Error("Error while fetching or validating the user");
//         }
//     }

//     private getToken(user: IUser): string {
//         return jwt.sign(
//             { id: user.id, username: user.username },
//             process.env.SECRET || "defaultSecret",
//             { expiresIn: 86400 }
//         );
//     }

//     public async createUser(user: IUser): Promise<IUser> {
//         try {
//             const existingUser = await User.findOne({ where: { username: user.username } });

//             if (existingUser) {
//                 throw new Error("User already exists");
//             }

//             user.password = await Encrypt.cryptPassword(user.password!);
//             const createdUser = await User.create(user);
//             const userObject = createdUser.get() as IUser;

//             delete userObject.password;
//             return userObject;
//         } catch (error) {
//             console.error("Error creating user:", error);
//             throw error;
//         }
//     }

//     public async updateUser(user: IUser): Promise<IUser> {
//         try {
//             const [updatedRows] = await User.update(
//                 {
//                     firstname: user.firstname,
//                     lastname: user.lastname,
//                     password: user.password ? await Encrypt.cryptPassword(user.password) : undefined,
//                 },
//                 { where: { id: user.id }, returning: true }
//             );

//             if (updatedRows === 0) {
//                 throw new Error("User not found or no updates were applied");
//             }

//             const updatedUser = await User.findByPk(user.id);
//             return updatedUser?.get() as IUser;
//         } catch (error) {
//             console.error("Error updating user:", error);
//             throw error;
//         }
//     }

//     public async updatePassword(user: IUser, currentPassword: string, toChangePassword: string): Promise<boolean> {
//         try {
//             const existingUser = await User.findByPk(user.id);

//             if (!existingUser) {
//                 throw new Error("User not found");
//             }

//             const passwordHash = existingUser.get("password") as string | undefined;
//             if (!passwordHash) {
//                 throw new Error("Password hash not found for the user");
//             }

//             const isMatch = await Encrypt.comparePassword(currentPassword, passwordHash);
//             if (isMatch) {
//                 const hashedNewPassword = await Encrypt.cryptPassword(toChangePassword);
//                 await User.update({ password: hashedNewPassword }, { where: { id: user.id } });
//                 return true;
//             }

//             return false;
//         } catch (error) {
//             console.error("Error updating password:", error);
//             throw error;
//         }
//     }
// }

// export default UserRepository;
