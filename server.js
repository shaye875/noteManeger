import express from 'express'
import { writeUser,isNmae } from './utils/user.js';
import { writeNote,update,getNotesByNmae,deleteNote} from './utils/note.js';

const app = express()

app.listen(3000,()=>{
    console.log("server run");
})

app.use(express.json())

app.post("/users",async(req,res)=>{
    const body = req.body
    const write = await writeUser(body)
    for(let k in write){
        if(k === "true"){
        res.json(write[k])
        }else{
            if(write[k] === "mising data"){
                res.status(400)
                res.json(write)
            }else{
                res.status(409)
                res.json(write)
            }
        }
    }
})

const chcking1 = async function(req,res,next){
    const hader = req.headers
    if(hader["username"]){
    const ifNme = await isNmae(hader["username"])
    if(ifNme === true){
       next()
    }else{
        res.status(404)
        res.json({"false":"user not exist"})
        return
    }
    }else{
        res.status(400)
        res.json({"false":"mising hader"})
        return
    }
}

const checking2 =async function(req,res,next){
    const body = req.body
    if(body["owner"] === req.headers["username"]){
        next()
    }else{
        res.status(409)
        res.json({"false":"not yor name"})
        return
    }
}

app.post("/notes",chcking1,checking2,async(req,res)=>{
    const body = req.body
    const write = await writeNote(body)
    for(let k in write){
        if(k === "true"){
            res.json(write[k])
        }else{
            if(write[k] === "data missing"){
                res.status(400)
                res.json(write)
            }else{
                res.status(409)
                res.json(write)
            }
        }
    }
})

app.put("/notes/:id",chcking1,async(req,res)=>{
    const {id} = req.params
    const body = req.body
    const put = await update(id,body)
    for(let k in put){
        if(k === "true"){
            res.json(put[k])
        }else{
            res.status(404)
            res.json(put)
        }
    }
})

app.delete("/notes/:id",chcking1,async(req,res)=>{
    const hader = req.headers
    const {id} = req.params
    const get = await deleteNote(id,hader["username"])
     for(let k in get){
        if(k === "true"){
            res.json(get)
        }else{
            res.status(404)
            res.json(get)
        }
    }
})

app.get("/notes",chcking1,async(req,res)=>{
    const hader = req.headers
    const get = await getNotesByNmae(hader["username"])
     for(let k in get){
        if(k === "true"){
            res.json(get[k])
        }else{
            res.status(404)
            res.json(get)
        }
    }
})