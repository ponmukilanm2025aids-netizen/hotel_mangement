const express = require("express")
const router = express.Router();

const {getusers,getuserbyid, updateuser} = require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)
router.get("/getuserbyid",authmiddleware,getuserbyid)
router.patch("/updateuser",authmiddleware,authorizedrole("admin"),updateuser)
module.exports=router;

