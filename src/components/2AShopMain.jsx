import {React, useState} from 'react'
import Navigator from './3Navigator.jsx'
import PlantsSection from './2BPlantsSection.jsx'
import Cart from './4Cart.jsx'
import '../style/shopmain.css'


const ShopMain = (props) => {
    const [isOnPlantSection, setIsOnPlantSection] = useState(true);
    console.log("In shopmain");

    const handleNavigation = (isOn) => {
        setIsOnPlantSection(isOn);
    }

    return(
        <>
        <header>
            <Navigator navi = {props.navi} naviCart = {handleNavigation} />
        </header>
        <section className="shopmain-container">
            {isOnPlantSection ? <PlantsSection /> : <Cart naviCart = {handleNavigation} />}
        </section>
        </>

    )
}

export default ShopMain;