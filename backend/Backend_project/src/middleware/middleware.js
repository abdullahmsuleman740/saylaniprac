const errorMiddleware = (err,req,res,next) => {
    console.log("middleware error --> ",err);

    const statuscode = err.statuscode || 500
    const message = err  || err.message || "bad request"
    return res.status(statuscode).json({
        status : "false",
        message : message
    })
    
}


export {errorMiddleware}