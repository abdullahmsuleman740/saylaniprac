const succsesResponse = (satatuscode,status,message,data=undefined,token,res) => {
    return res.status(satatuscode).json({
            status : status,
            message : message,
            data : data,
            token : token

        })
}


export {succsesResponse}