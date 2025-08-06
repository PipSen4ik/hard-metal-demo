import React from 'react';

import YandexMap from './yandex-map';

const YandexMapContainer = () => {

    const initialState = {
        center: [55.742068, 37.973395],
        zoom: 10,
    }

    const points = [{
        coordinates: [55.7434245,37.5963092],
        options: {iconColor: "brown"},
        properties: {
            hintContent: "МО, Балашиха, улица Грайвороново дом 4.",
            balloonContent: "МО, Балашиха, улица Грайвороново дом 4.",
        }
    }, {
        coordinates: [55.7397534,37.6022012],
        options: {iconColor: "blue"},
        properties: {
            hintContent: "Москва, Красная площадь",
            balloonContent: "Москва, Красная площадь",
        }
    }]

    return <YandexMap initialState={initialState} points={points}/>
}

export default YandexMapContainer
