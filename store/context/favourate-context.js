import { createContext, useState } from 'react';
export const FavourateContext = createContext({
    favourateMeals: [],
    addFavourate: (mealId) => { },
    removeFavourate: (mealId) => { },
});

const FavourateContextProvider = ({ children }) => {
    const [favourateMeals, setFavourateMeals] = useState([]);

    const addFavourate = (mealId) => {
        setFavourateMeals((currentFavs) => [...currentFavs, mealId]);
    }

    const removeFavourate = (mealId) => {
        setFavourateMeals((currentFavs) =>
            currentFavs.filter((id) => id !== mealId)
        );
    }

    return (<FavourateContext.Provider value={{ ids: favourateMeals, addFavourate, removeFavourate }}>
        {children}
    </FavourateContext.Provider>
    );
}

export default FavourateContextProvider;