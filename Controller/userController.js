import userModel from "../Model/userModel.js"



export const createUserController = async (req,res) => {
    try {
        const{name,email,password}=req.body
        const response = await userModel.createUser(name, email, password);
        res.status(201).json({
            message: "user has been created",
            userId: response
        })
    }
    catch (err){
        res.status(500).json({error:err.message})
    }
}
//get all the users
export const getAllUsersController = async (req,res) => {
    try {
        const data=await userModel.getAllUsersModel();
        res.jsin(data)
    }catch (err){
        res.status(500).json({message: "cannot get users"})
    }
}

export const updateUserPasswordController=async(req,res)=>{
    try{
        const {password}=req.body
        const updatePassword=await userModel.updateUserPasswordmodel(req.params.id,{password});
        if(updatePassword===0){
            return res.status(404).json({message:"user not found"})
        }
        else{
            res.status(200).json({message:"password updated successfully"})
        }
    }
    catch(err){
        res.status(500).json({message:"cannot update password"})
    }
}
    export const deleteUserController = async (req, res) => {
    try {
        const deletedUser = await userModel.deleteUserModel(req.params.id);

        if (deletedUser === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "User deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Cannot delete user" });
    }
};


