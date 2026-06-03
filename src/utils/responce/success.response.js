

export const successresponce = (
    {res, message="done", status =200 ,data=undefined}
)=>{
 res.status(status).json({message , data})
}

// ===    res.json({message:"done", data})