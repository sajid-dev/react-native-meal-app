import { useContext, useLayoutEffect } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import IconButton from '../components/IconButton';
import List from '../components/MealDetail/List';
import Subtitle from '../components/MealDetail/Subtitle';
import MealDetails from '../components/MealDetails';
import { MEALS } from '../data/dummy-data';
import { FavourateContext } from '../store/context/favourate-context';

const MealDetailScreen = ({ route, navigation }) => {
    const { mealId } = route.params;
    const selectedMeal = MEALS.find((meal) => meal.id === mealId);
    const favourateMealsCtx = useContext(FavourateContext);

    console.log(favourateMealsCtx);

    const favourateMeal = favourateMealsCtx?.ids?.includes(mealId);

    const onPressHeaderBtn = () => {
        if (favourateMeal) {
            favourateMealsCtx.removeFavourate(mealId);
        } else {
            favourateMealsCtx.addFavourate(mealId);
        }
    }

    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => {
                return <IconButton icon={favourateMeal ? 'star' : 'star-outline'} color='white' onPress={onPressHeaderBtn} />
            }
        });
    }, [navigation, onPressHeaderBtn]);

    return (
        <ScrollView style={styles.rootContainer}>
            <Image source={{ uri: selectedMeal.imageUrl }} style={styles.image} />
            <Text style={styles.title}>{selectedMeal.title}</Text>
            <MealDetails textStyle={styles.textStyle} duration={selectedMeal.duration} complexity={selectedMeal.complexity} affordability={selectedMeal.affordability} />
            <View style={styles.listContainer}>
                <Subtitle>Ingredients</Subtitle>
                <List data={selectedMeal.ingredients} />
                <Subtitle>Steps</Subtitle>
                <List data={selectedMeal.steps} />
            </View>
        </ScrollView>
    )
}

export default MealDetailScreen

const styles = StyleSheet.create({
    rootContainer: {
        marginBottom: 32,
        paddingBottom: 100,
    },
    image: {
        width: '100%',
        height: 250,
    },
    title: {
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 25,
        margin: 12,
        color: 'white',
    },
    textStyle: {
        color: 'white',
    },
    listContainer: {
        maxWidth: '80%',
        alignSelf: 'center',
        paddingBottom: 24,
    },
    outerContainer: {
        flex: 1,
    },
    innerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
})