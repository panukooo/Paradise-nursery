import {createSlice} from '@reduxjs/toolkit'
import plantsArray from '../data/nurseryData'


let initialState = {
    plants: plantsArray,
    cartTotal: 0,
    plantsInCart: [],
    cartQuantity: 0
}


const plantsSlice = createSlice({
    name: "plants",
    initialState,
    reducers: {
        increaseQuantity: (state, action) => {
            let plantId = action.payload;
            let plantToIncrease = state.plantsInCart[plantId];
            plantToIncrease.quantity += 1;
            plantToIncrease.total = plantToIncrease.quantity * parseInt(plantToIncrease.cost.substring(1));
            state.cartTotal += parseInt(plantToIncrease.cost.substring(1));
        },
        decreaseQuantity: (state, action) => {
            let plantId = action.payload;
            let plantToDecrease = state.plantsInCart[plantId];
            plantToDecrease.quantity -= 1;
            plantToDecrease.total = plantToDecrease.quantity * parseInt(plantToDecrease.cost.substring(1));
            state.cartTotal -= parseInt(plantToDecrease.cost.substring(1));
        },
        addToCart: (state, action) => {
            let typeIndex = action.payload.typeIndex;
            let plantId = action.payload.plantId;
            let plantToAdd = state.plants[typeIndex].plants[plantId];
            plantToAdd.added = true;
            plantToAdd.quantity = 1;
            state.plantsInCart.push(plantToAdd);
            state.cartQuantity = state.plantsInCart.length;
            state.cartTotal = state.plantsInCart.reduce((accum, current) => accum + parseInt(current.cost.substring(1)), 0);
        },
        deleteItem: (state, action) => {
            let itemToDelete = state.plantsInCart[action.payload];
            let updatedCart = state.plantsInCart.filter((plant, index) => index !== action.payload);
            state.plants.map(item => {
                item.plants.map(plant => {
                    if(plant.name === itemToDelete.name) {
                        plant.added = false;
                    }
                })
            });
            state.cartTotal -= itemToDelete.total ? itemToDelete.total : parseInt(itemToDelete.cost.substring(1));
            state.plantsInCart = updatedCart;
            state.cartQuantity = state.plantsInCart.length;
        }
    }
});


export const {increaseQuantity, decreaseQuantity, addToCart, deleteItem} = plantsSlice.actions;
export default plantsSlice.reducer;