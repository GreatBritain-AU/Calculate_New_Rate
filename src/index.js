'use strict'

/**
 * Обчислює новий рейтинг переможця після матчу
 * @param {number} myRate - рейтинг переможця
 * @param {number} enemyRate - рейтинг суперника
 * @returns {number} новий рейтинг переможця (округлений до десятих)
 */

function countRate(myRate, enemyRate) {
    
    if(typeof myRate !== 'number' || typeof enemyRate !== 'number'){
       return console.log(NaN);
    }

    if(myRate < 0 || enemyRate < 0){
        return console.log('Рейтинг не може бути менше 0.')
    }
       
    if(myRate === 0){
       return Number(enemyRate.toFixed(1));
    }

    if(enemyRate === 0){
        return Number(myRate.toFixed(1));
    }

    let newRate = myRate;
    const dif = myRate - enemyRate;

    if(myRate >= enemyRate) {
        if(dif >= 0 && dif <= 2){
            newRate += 2;
        }
        if(dif > 2 && dif < 20){
            newRate += 1;
        }
    } else {
        newRate = (enemyRate - myRate + 5) / 3;
    }

    return Number(newRate.toFixed(1));
}

console.log(countRate(42, 15));