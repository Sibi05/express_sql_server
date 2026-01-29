import {db} from "../Db/db.js";

const table = "user2";

class userModel{

    static async createUser(name, email, password){
        const sql =`INSERT INTO ${table} (name, email, password) VALUES (?,?,?)`;

        const [result] = await db.execute(sql,[name, email, password])

        return result.insertID;
    }
    static async getAllUsersModel(){
        const sql = `SELECT * FROM ${table}`;
        const [rows] = await db.execute(sql);
        return rows;
    }
    static async updateUserPasswordmodel(id,{password}){
        const sql = `UPDATE  ${table} SET password=? WHERE id=?`;   
        //await db.execute(sql,[password,id]);
        const[update]=await db.execute(sql,[password,id])
        return update.affectedRows;
    }
    static async deleteUserModel(id) {
    const sql = `DELETE FROM ${table} WHERE id = ?`;
    const [result] = await db.execute(sql, [id]);
    return result.affectedRows;
}

}

export default userModel