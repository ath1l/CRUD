const mongoose = require('mongoose');
const Product = require('./models/product');

mongoose.connect('mongodb://localhost:27017/farmStand')
.then(() => {
    console.log("mongoose Connection open")
})
.catch(err=>{
    console.log("mongooose Error bhaayi")
    console.log(err)
});
 /* 
const p = new Product({
    name:'Ruby',
    price:12,
    category:'fruit'
})
p.save()
    .then(p => {
        console.log(p)
    })
    .catch(e => {
        console.log(e)
    }) */
   const seedProducts = [ 
    { 
        name: 'Fairy Eggplant',
        price: 1.00,
        category: 'vegetable'
    },
    {
    name: 'Organic Goddess Melon',
    price: 4.99, 
    category: 'fruit'
    },
    {
    name: 'Organic Mini Seedless Watermelon',
    price: 3.99, 
    category: 'fruit'
    },
    {
     name: 'Organic Celery',
     price: 1.50, category: 'vegetable'
    },
    { 
     name: 'Chocolate Whole Milk', 
     price: 2.69, 
     category: 'dairy'
    },
   ]

   Product.insertMany(seedProducts)
   //in insertmany default nothing will be inserted if one doesnt pass the validation
   .then(res => {
    console.log(res)
   })
   .catch(err => {
    console.log(err)
   })