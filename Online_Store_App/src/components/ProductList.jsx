import React, {useState, useEffect} from "react";
import ProductCard from './ProductCard';

const ProductList = ({onProductClick}) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(response => response.json())
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(error =>{
                console.log('Error', error);
                setLoading(false);
            })
    }, []);

    if (loading) {
        return <div style={{textAlign:'center',padding:'50px'}}>Loading...</div>
    }

    return (
        <div>
            <h1 style={{textAlign:'center', padding:'20px'}}>Online Store</h1>
            <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',padding:'20px'}}>
                {products.map(product => (
                  <ProductCard key={product.id} product={product} onProductClick={onProductClick}/>  
                ))}
            </div>
        </div>
    )
}
export default ProductList;