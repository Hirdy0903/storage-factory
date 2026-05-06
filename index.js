const path=require('path');
const multer  = require('multer')
const express=require('express');
const app=express();
const port =1022;



const storage=multer.diskStorage({
    destination:function(req,file,cb){
        return cb(null,"./upload");
    },
    filename:function(req,file,cb){
        return cb(null,`${Date.now()}-${file.originalname}`);
    },
})
const upload=multer({storage:storage});
app.set("view engine","ejs");
app.set("views","./views");

app.use(express.json());
app.use(express.urlencoded({extended:false}));


app.get('/',(req,res)=>{
    res.render("homepage");

});
app.post("/upload",upload.single('profileImage'),(req,res)=>{
    console.log(req.body);
    console.log(req.file);

    res.redirect("/");
});
app.listen(port,()=>{
    console.log(`Example app listening on port ${port}`);
});
