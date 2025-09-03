import {Router} from 'express'

import {registratoin,getAccessToken} from '../utils/testserverhelp'

const router=Router()

router.get('/test/register',async (req,res)=>{
    try{
       const res=await registratoin();
       res.json(data);
      // return res.status(200).json(data);
    }
    catch(err)
    {
        console.error('error',err)
        res.status(500).json({error:err.message})
    }
})

router.get('/test/auth',async (req,res)=>{
    try{
        const {clientid,clientsecret}=req.query;
      const data=await getAccessToken(clientid,clientsecret);
      res.json(data);
    }
    catch(err)
    {
        res.status(500).json({error:err.message});
    }
})