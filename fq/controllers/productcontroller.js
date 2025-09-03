import axios from "axios";
import dotenv from 'dotenv';
import {v4 as uuidv4 } from 'uuid'
import {getAccessToken} from '../utils/testserverhelp'

dotenv.config();

const Baseurl=process.env.TEST_SERVER_BASE_URL
let cachedToken = null;
const gettoken=async ()=>{
    if(!cachedToken)
    {
        const tokenData=await getAccessToken(process.env.CLIENT_ID,process.env.CLIENT_SECRET)
        cachedToken=tokenData.access_token;
    }
    return cachedToken;
}
let com=["AMZ","WAL","A","F","HYN"]

export const getProducts=async (req,res)=>{
  try{
    const {category}=req.params
    const {n=10,sort="price",page=1,order="desc",minprice=1,maxprice=1000}=req.query;
    const token=await gettoken();
    let allProducts=[]
    for(const items of com)
    {
      const url = `${BASE_URL}/companies/${company}/categories/${category}/products/top-${n}/minPrice-${minprice}/maxPrice-${maxprice}`;
      const resp=await axios.get(url,{
            headers:{Authorization:`Bearer ${token}`}
      })    

   const compproducts=resp.map((p)=>({
     ...p,
     uid:uuidv4(),
     source:items
   }));

    allProducts=allProducts.concat(compproducts);

    }

    const filtereditems=allProducts.filter((p)=>{
        p.price>=minprice && p.price<=maxprice
    });

    filtereditems.sort((a,b)=>{
        if(sort==='price')
        {
            return order==='desc'?b.price-a.price:a.price-b.price 
        }
        else if(sort==='rating')
        {
            return order==='desc'?b.rating-a.rating:a.rating-b.rating
        }
        else if(sort==='discount')
        {
            return order==='desc'?b.discount-a.discount:b.discount-a.discount
        }
        return 0
    })

    const perpage=parseInt(n);
    const currentpage=parseInt(page);
    const start=(currentpage-1)*perpage;
    const end=start+perpage;
    const paginated=filtereditems.slice(start,end);

    res.json({
        total:filtereditems.length,
        page:currentpage,   
        perpage,
        products:paginated
    });
    
  }
  catch(err)
  {
    res.status(400).json({error:err.message})
  }
}
