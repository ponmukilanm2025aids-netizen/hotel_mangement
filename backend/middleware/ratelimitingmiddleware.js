const ratelimiter=require("express-rate-limit")
const limiter=ratelimiter({
    windowsMs:1 * 60 * 1000,
    limit:5,
    message:{
        success:false,
        message:"too many attemptes please try again after sometimes"
    },
   standardHeaders:"draft-8",
   legacyHeaders:false
})
module.exports= limiter;
