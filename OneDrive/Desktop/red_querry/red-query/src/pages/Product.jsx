import React from 'react'
import { Link } from "react-router-dom";
import { useGetProductsQuery } from "../features/apiSlice"


const Product = () => {
    const {
        data: products,
        isLoading,
        isSuccess,
        isError,
        error,
    } = useGetProductsQuery();


    if (isLoading) return <h1>Loading Products....</h1>;
    if (isError) return <h1>Something went wrong....</h1>;

    return (
        <div>
            <div className="row">
                {isSuccess &&
                    products.map((product) => (
                        <div key={product.id} className="col-sm-4">
                            <div className="card" style={{ width: "18rem" }}>
                                <img src={product.image} className="card-img-top" alt="..." />
                                <div className="card-body">
                                    <h5 className="card-title">{product.tittle}</h5>
                                    <p className="card-text">{product.description}</p>
                                    <Link to={`/product/${product.id}`} className="btn btn-primary">Go somewhere</Link>
                                </div>
                            </div>
                        </div>
                    ))}
            </div>
        </div>

    )
}

export default Product;


