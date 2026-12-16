const contains = function(object, value) {
    if (object === value) return true
    if (Number.isNaN(object) && Number.isNaN(value)) return true
    if (typeof object === 'object' && object !== null && object !== undefined) {
        for(let key in object) {
            if(contains(object[key], value)) return true
        }
    }
    return false
};
  
// Do not edit below this line
module.exports = contains;
