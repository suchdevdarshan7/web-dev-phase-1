const Users = require('./../model/user.model');
const catchAsync = require('./../helpers/catchAsync')


exports.getAllUsers = catchAsync(async (req,res,next)=>{
    const users = await Users.find();
    res.status(200).json({"status": "success", users});
})

