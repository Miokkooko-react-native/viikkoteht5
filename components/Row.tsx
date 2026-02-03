import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';


type RowProps = {
    id: number;
    title: string;
    done?: boolean;
    toggleDone: (id: number) => void;
};



const Row = ({ id, title, done, toggleDone }: RowProps) => (
    <View style={styles.row}>
        <View style={styles.textContainer}>
            <Text onPress={() => toggleDone(id)}
                style={[styles.title, { textDecorationLine: done ? 'line-through' : 'none' }]}>{title}</Text>
        </View>
    </View>
);

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f2f2f2',
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    image: {
        width: 56,
        height: 56,
        borderRadius: 28,
        marginRight: 16,
        backgroundColor: '#ccc',
    },
    textContainer: {
        flex: 1,
        alignItems: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 4,
    },
    description: {
        fontSize: 14,
        color: '#555',
    },
});

export default Row;