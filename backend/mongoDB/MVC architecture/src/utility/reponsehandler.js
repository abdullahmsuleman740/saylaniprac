const succsesres = (statuscode,status,message,res,data=[])=>{
    return res.status(statuscode).json({
        status:status,
        message:message,
        data:data
    })
}

const errorres = (statuscode,status,message,res)=>{
    return res.status(statuscode).json({
        status:status,
        message:message,
    })
}

export {succsesres ,errorres}