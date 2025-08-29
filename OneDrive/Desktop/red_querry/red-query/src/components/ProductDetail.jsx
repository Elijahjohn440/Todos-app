import React from "react";
import { useParams } from "react-router-dom";
import { useGetProductByIdQuery } from "../features/apiSlice";

const ProductDetail = () => {
    const { id } = useParams();
    const {
        data: product,
        isLoading,
        isSuccess,
        isError,
        error, } = useGetProductByIdQuery(id);
    if (isLoading) return <h1>Loading Products...</h1>

    return (
        <div>
            <div className="row">
                <div className="col-sm-4 ms-5 mt-5">
                    <img src={product.image} Alt="" />
                </div>
                <div className="col-sm-6 ms-5 mt-5">
                    <h1>{product.tittle}</h1>
                    <p>{product.description}</p>
                    <i>${product.price}</i>
                </div>

            </div>
        </div>
    );
};
export default ProductDetail;