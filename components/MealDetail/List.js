import { StyleSheet, Text, View } from 'react-native';

const List = ({ data }) => {
    return data.map((dataPoint) => (
        <View style={styles.listItem}>
            <Text style={styles.itemText} key={dataPoint}>
                {dataPoint}
            </Text>
        </View>
    ));
}

export default List;

const styles = StyleSheet.create({
    listItem: { 
        borderRadius: 6,
        paddingVertical: 6,
        paddingHorizontal: 16,
        marginVertical: 4,
        backgroundColor: '#e2b497',
    },
    itemText:{
            color: '#351401',
    },
    listContainer: {
        width: '80%',
    }

})