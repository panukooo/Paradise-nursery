import React from 'react'
import {useSelector} from 'react-redux'
import '../style/navigator.css'

const Navigator = (props) => {
    const itemsOnCart = useSelector(state => state.nursery.cartQuantity);

    return(
        <nav className="navigator">
            <h1 className="nav-title" onClick={() => {props.navi(true)}}>Nursing Paradise</h1>
            <h1 className="nav-plants">Plants</h1>
            <button className="nav-button" onClick={() => {props.naviCart(false)}}>{itemsOnCart}</button>
        </nav>
    )

}

export default Navigator;