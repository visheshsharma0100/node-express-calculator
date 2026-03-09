const express=require('express');
const app=express();
// https://localhost:3001/add?a=1&b=2
// Query → ?a=1&b=2
// Params → /1/2
app.get("/",function(req,res){
    res.sendFile("D:\\Calculator\\index.html");
})
app.get("/add/:a/:b",function(req,res){
    const a=parseInt(req.params.a);
    const b=parseInt(req.params.b);
    const sum=a+b;
    res.json({
    ans:sum,
    })
});
app.get("/sub/:a/:b",function(req,res){
    const a=parseInt(req.params.a);
    const b=parseInt(req.params.b);
    const sum=a-b;
    res.json({
    ans:sum,
    })
});
app.get("/multiply/:a/:b",function(req,res){
    const a=parseInt(req.params.a);
    const b=parseInt(req.params.b);
    const sum=a*b;
    res.json({
    ans:sum,
    })
});
app.get("/divide/:a/:b",function(req,res){
    const a=parseInt(req.params.a);
    const b=parseInt(req.params.b);
    const sum=a/b;
    res.json({
    ans:sum,
    })
});
app.listen(3001,function(){
console.log("Server Running at port:3001")
})