import {useState, useEffect } from "react";
import axios from "axios";
import Card from 'react-bootstrap/Card';
import './ProductList.css'


const ProductList = ()=>{

    const [products, setProducts] = useState(null)

    useEffect(() => {
        axios.get('https://dummyjson.com/products?limit=25').then(response=>{setProducts(response.data.products)});
    },[]);
    if(!products){
        return <p>Loading....</p>
    }

    return(
    <div className="container">
        {products.map((product)=>(
 <Card style={{ width: '18rem' }} key={product.id}>
      <Card.Body>
        <Card.Img variant="top" src={product.images} />
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>{product.description}</Card.Text>
        <Card.Text>Price: {product.price} eur</Card.Text>
        <Card.Text>Rating: {product.rating}</Card.Text>
        <Card.Text className={product.stock? 'text-sucees': 'text-danger'}>Stock: {product.stock}</Card.Text>
      </Card.Body>
    </Card>
))}
        </div>
    )
}

export default ProductList;