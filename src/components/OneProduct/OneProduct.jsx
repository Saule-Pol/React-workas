import {useState, useEffect } from "react";
import axios from "axios";
import Card from 'react-bootstrap/Card';


const OneProduct = ()=>{

    const [product, setProduct] = useState(null)

    useEffect(() => {
        axios.get('https://dummyjson.com/products/1').then(response=>{setProduct(response.data); console.log(response.data)});
    },[]);
    if(!product){
        return <p>Loading....</p>
    }

    return(
    <>
 <Card style={{ width: '18rem' }}>
      <Card.Body>
        <Card.Img variant="top" src="holder.js/100px180" />
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>{product.description}</Card.Text>
        <Card.Text>Price: {product.price} eur</Card.Text>
        <Card.Text>Rating: {product.rating}</Card.Text>
        <Card.Text className={product.stock? 'text-sucees': 'text-danger'}>Stock: {product.stock}</Card.Text>
      </Card.Body>
    </Card> 
        </>
    )
}

export default OneProduct