import { React, useState } from 'react'
import Welcome from './components/1Welcome.jsx'
import ShopMain from './components/2AShopMain.jsx'


const NurseryParadise = () => {
    var [isOnWelcomePage, setIsOnWelcomePage] = useState(true);

    console.log("In nurseryParadise");
    
    const navigator = (isOn) => {
        setIsOnWelcomePage(isOn);
    }

    return(
        <>
            {isOnWelcomePage ? <Welcome navi = {navigator}/> : <ShopMain navi = {navigator}/>}
        </>
    )
}


export default NurseryParadise;