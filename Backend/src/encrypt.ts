import bcrypt from 'bcrypt';

export const Encrypt = {
  cryptPassword: async (password: any): Promise<any> => {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    return hash;
  },
  
  comparePassword: async (password: any, hashPassword: any): Promise<boolean> => {
    try {
        return await bcrypt.compare(password, hashPassword);
    } catch (error) {
      console.error(error);
      return false;
    }
  }
};



// import bcrypt from "bcrypt";

// export const Encrypt = {
//     cryptPassword: async (password: string): Promise<string> => {
//         const salt = await bcrypt.genSalt(10);
//         return bcrypt.hash(password, salt);
//     },
    
//     comparePassword: async (password: string, hashPassword: string): Promise<boolean> => {
//         try {
//             return await bcrypt.compare(password, hashPassword);
//         } catch (error) {
//             console.error("Error comparing passwords:", error);
//             return false;
//         }
//     }
// };
