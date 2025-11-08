import {useState, useEffect} from 'react'
import axios from "axios";
import './index.css'

const activeBtnList = [
  {btnId: 1},
  {btnId: 2},
  {btnId: 3},
  {btnId: 4},
  {btnId: 5},
]

const Products = () => {
    const [productsList, setProductsList] = useState([]);
    const [isActiveBtn, setActiveBtn] = useState(activeBtnList[0].btnId);

    useEffect(() => {
        axios.get('https://dummyjson.com/products')
            .then(response => {
                setProductsList(response.data.products)
            }).catch(error => {
                console.log("error", error)
            })
       
    }, [])
    console.log(productsList)
    return (
      <div className="products-container">
        <h1 className="main-heading">Products</h1>
        <div className="fetch-buttons-container">

          <button className={`fetch-button get-all-product-btn ${isActiveBtn===1? "active-btn" : ""}`} type="button" 
            onClick={() => {
              setActiveBtn(activeBtnList[0].btnId)
              axios.get('https://dummyjson.com/products')
              .then(res => {
                setProductsList(res.data.products)
              }).catch(e => {
                console.log("error", e)
              })
            }}
          >Get All Products</button>

          <button className={`fetch-button get-product-btn ${isActiveBtn===2? "active-btn": ""}`} type="button"
            onClick={() => {
              setActiveBtn(activeBtnList[1].btnId)
              axios.get('https://dummyjson.com/products/10')
              .then(res => {
                setProductsList([res.data])
              }).catch(e => {
                console.log("error", e)
              })
            }}
          >Get Product</button>

          <button className={`fetch-button add-product-btn ${isActiveBtn===3? "active-btn": ""}`} type="button"
            onClick={() => {
              setActiveBtn(activeBtnList[2].btnId)
              let data = {
                title: "Annibale Colombo Bed",
                availabilityStatus: "In Stock",
                brand: "Annibale Colombo",
                category: "furniture",
                discountPercentage: 10.57,
                description: "The Annibale Colombo Bed is a luxurious and elegant bed frame, crafted with high-quality materials for a comfortable and stylish bedroom.",
                price: 21999.99,
                rating: 4.89,
                stock: 15,
                images:["https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/2.webp"],
              }
              axios.post('https://dummyjson.com/products/add', data)
              .then(res => {
                setProductsList([res.data])
              }).catch(e => {
                console.log("error", e)
              })
            }}
          >Add Product</button>

          <button className={`fetch-button update-btn ${isActiveBtn===4? "active-btn": ""}`} type="button"
            onClick={()=> {
              setActiveBtn(activeBtnList[3].btnId)
              let data = {
                rating: 5,
              }
              axios.put('https://dummyjson.com/products/15', data)
              .then(res => {
                setProductsList([res.data])
              }).catch(e => {
                console.log("error", e)
              })
            }}
          >Update Protuct</button>

          <button className={`fetch-button delete-btn ${isActiveBtn===5? "active-btn" : ""}`} type="button"
            onClick={() => {
              setActiveBtn(activeBtnList[4].btnId)
              axios.delete('https://dummyjson.com/products/20')
              .then(res => {
                setProductsList([res.data])
              }).catch(e => {
                console.log("error", e)
              })
            }}
          >Delete Protuct</button>
        </div>
        <ul className="products-list-container">
          {productsList.map((eachProduct) => {
            return (
              <li key={eachProduct.id} className='product-item-container'>
                <img className="product-image" alt="product" src={eachProduct.images[0]} />
                <div className="product-info-container">
                  <p className="brand">Brand: {eachProduct.brand}</p>
                  <h1 className="product-name">{eachProduct.title}</h1>
                  <p className='product-description'>{eachProduct.description}</p>
                  <p><span className="category-text">category:</span> {eachProduct.category}</p>
                  <div className="responsive-container">
                    <p className="discount">Discounts: {eachProduct.discountPercentage}%</p>
                    <p className="price">MRP {eachProduct.price} Rs</p>
                  </div>
                  <div className="responsive-container">
                    <p className="rating">Rating: {eachProduct.rating}</p>
                    <p className="availability-status">Availability Status: {eachProduct.availabilityStatus}({eachProduct.stock})</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    )
}

export default Products