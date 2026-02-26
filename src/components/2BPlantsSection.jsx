import React from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {addToCart} from '../state/nurseryParadiseSlice'
import '../style/plantsSection.css'


const PlantsSection = () => {
    const plants = useSelector(state => state.nursery.plants);
    const dispatch = useDispatch();


    const handleAddToCart = (payload) => {
        dispatch(addToCart(payload));
    }


    return(
        <>
            {plants.map((type, index1) => 
                <section id={type.category}>
                    <h1>{type.category}</h1>
                    <div class="plants-container-flex">
                    {type.plants.map((plant, index2) => 
                        <article class={`plant-card ${plant.added ? "plant-selected" : ""}`}>
                            <h2>{plant.name}</h2>
                            <img className="main-shop-img" src={plant.image} alt={plant.name} />
                            <p>{plant.description}</p>
                            <p>{plant.cost}</p>
                            <button onClick={() => {handleAddToCart({typeIndex: index1, plantId: index2})}} disabled={plant.added ? true : false}>{plant.added ? "Added to Cart" : "Add To Cart"}</button>
                        </article>
                    )}
                    </div>
                </section>
            )}
        </>
    )
}

export default PlantsSection;