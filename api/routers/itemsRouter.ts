import express from "express"
import { Error } from "mongoose"

const itemsRouter = express.Router()


itemsRouter.get("/", async(req, res, next)=>{
    try{

    }catch(error){
        if(error instanceof Error.ValidationError){
            res.status(400).send(error)
        }
        next(error)
    }
})

itemsRouter.post("/", async(req, res, next)=>{
    try{

    }catch(error){
        if(error instanceof Error.ValidationError){
            res.status(400).send(error)
        }
        next(error)
    }
})


itemsRouter.delete("/", async(req, res, next)=>{
    try{

    }catch(error){
        if(error instanceof Error.ValidationError){
            res.status(400).send(error)
        }
        next(error)
    }
})


