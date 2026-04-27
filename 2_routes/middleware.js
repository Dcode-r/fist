const reqage=(req,res,next)=>{
    const age=req.query.age;
    if(!age)
        res.send('Please provide age');
    else if(age<18)
        res.send('Not allowed');
    else
        next();
};
module.exports=reqage;