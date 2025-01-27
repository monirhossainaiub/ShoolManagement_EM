import { Optional } from "sequelize";
import Test, { ITest } from "../model/test.model";

const Sequelize = require("sequelize");

class TestRepository{
    private static testRepository: TestRepository;
    connString: string = "";

    private constructor(){}

    public static getInstance(){
        if(!this.testRepository){
            this.testRepository = new TestRepository();
        }
        return this.testRepository;
    }

    public async getTests(): Promise<ITest[]>{
        try {
            let testdb  = await Test.findAll();
            return testdb.map((test:any) => test.get() as ITest);
        } catch (error) {
            console.log(error);
            throw new Error("error");
        }
    }

    public async getTest(id: number): Promise<ITest>{
        try {
            let testdb = await Test.findByPk(id);
            return testdb?.get() as ITest;
        } catch (error) {
            throw error;
        }
    }

    public async createTest(test: ITest | null): Promise<ITest> {
        try {
            console.log(test)
            let testdb = await Test.create(test as Optional<ITest, 'id'>);
            return testdb.get() as ITest;
        } catch (error) {
            throw error;
        }
    }

    // public async updateTest(test: ITest): Promise<ITest | null> {
    //     try {
    //         // Find the test by primary key (id)
    //         let testdb = await Test.findByPk(test.id);
    
    //         // Check if the test exists
    //         if (testdb) {
    //             // Perform the update
    //             await Test.update(
    //                 { name: test.name },
    //                 { where: { id: test.id } }
    //             );
    
    //             // Fetch the updated test record from the database
    //             let updatedTest = await Test.findByPk(test.id);
    
    //             // Return the updated test, or null if not found
    //             return updatedTest ? updatedTest.get() as ITest : null;
    //         }
    //        return null;
    //     } catch (error) {
    //         throw error;
    //     }
    // }

    
    public async deleteTest(test: ITest): Promise<ITest> {
        try {
            let result;
            let testdb = await Test.findByPk(test.id);
            if(testdb){
                result = await Test.destroy(
                    { where: { id: test.id } }
                  )
            }
            return testdb?.get() as ITest;
        } catch (error) {
            throw error;
        }
    }
}

export default TestRepository;