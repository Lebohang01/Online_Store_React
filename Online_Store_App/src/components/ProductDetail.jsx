import React, {useState, useEffect} from "react";

const ProductDetail = ({productId}) => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect (() => {
        if (productId){
            fetch(`https://fakestoreapi.com/products/${productId}`)
                .then(response => response.json())
                .then(data => {
                    setProduct(data);
                    setLoading(false);
                })
                .catch(error => {
                    console.log('Error', error);
                    setLoading(false);
                })
        }
    }, [productId]);

    if (loading){
        return <div style={{textAlign:'center', padding:'40px'}}>Loading...</div>
    }
    if (!product){
        return <div style={{textAlign:'center', padding:'40px'}}>Product not found!</div>
    }

    return (
        <div style={{padding:'20px', maxWidth:'500px',margin: '0 auto'}}>
            <div style={{textAlign:'center'}}>
                <img src={product.image} alt={product.title} style={{width :'200px', height:'200px', objectFit:'contain', marginBottom:'20px'}}/>
                <h1 style={{fontSize:'20px'}}>{product.title}</h1>
                <p style={{fontSize:'15px', color:'green', fontWeight:'bold'}}>Price :${product.price}</p>
                <p style={{textAlign:'left', padding:'15px', backgroundColor:'lightgray'}}>Description: {product.description}</p>
                <p>Category: {product.category}</p>
            </div>
        </div>
    )
}
export default ProductDetail;