import React from 'react';

const ProductCard = ({ product, onProductClick}) => {
    return (
        <div style={{ border:'1px solid', padding:'15px', margin:'10px',borderRadius:'5px',textAlign:'center',width:'200px',backgroundColor:'white'}}
        onClick={() => onProductClick(product.id)}>
            <img src={product.image} alt={product.title} 
            style={{width:'100px',height:'100px',marginBottom:'10px',objectFit:'contain'}}/>
            <h3 style={{fontSize:'10px', margin: '5px', height:'40px'}}>
            {product.title}
            </h3>
            <p style={{fontSize:'15px', fontWeight:'bold',color:'green'}}>
            {product.price}
            </p>
        </div>
    )
}
export default ProductCard;