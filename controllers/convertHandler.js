function ConvertHandler() {

  this.getNum = function (input) {
    // Split input to find where letters start
    let result = input.split(/[a-zA-Z]/)[0];

    // If no number is provided, default to 1
    if (result === "") return 1;

    // Check for double fractions
    if (result.split('/').length > 2) return 'invalid number';

    // Handle fractions and decimals
    try {
      // Using eval-like logic via split and division is safer here
      let nums = result.split('/');
      if (nums.length === 2) {
        result = parseFloat(nums[0]) / parseFloat(nums[1]);
      } else {
        result = parseFloat(nums[0]);
      }
    } catch (e) {
      return 'invalid number';
    }

    return isNaN(result) ? 'invalid number' : result;
  };

  this.getUnit = function (input) {
    let result = input.match(/[a-zA-Z]+/g);
    if (!result) return 'invalid unit';

    result = result[0].toLowerCase();
    const validUnits = ['gal', 'l', 'mi', 'km', 'lbs', 'kg'];

    if (!validUnits.includes(result)) return 'invalid unit';

    // Return 'L' as uppercase per FCC requirements, others lowercase
    return result === 'l' ? 'L' : result;
  };

  this.getReturnUnit = function (initUnit) {
    const unitMap = {
      'gal': 'L',
      'L': 'gal',
      'mi': 'km',
      'km': 'mi',
      'lbs': 'kg',
      'kg': 'lbs'
    };
    return unitMap[initUnit] || 'invalid unit';
  };

  this.spellOutUnit = function (unit) {
    const spellMap = {
      'gal': 'gallons',
      'L': 'liters',
      'mi': 'miles',
      'km': 'kilometers',
      'lbs': 'pounds',
      'kg': 'kilograms'
    };
    return spellMap[unit] || 'invalid unit';
  };

  this.convert = function (initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    let result;

    switch (initUnit) {
      case 'gal': result = initNum * galToL; break;
      case 'L': result = initNum / galToL; break;
      case 'lbs': result = initNum * lbsToKg; break;
      case 'kg': result = initNum / lbsToKg; break;
      case 'mi': result = initNum * miToKm; break;
      case 'km': result = initNum / miToKm; break;
      default: return 'invalid unit';
    }

    // Round to 5 decimal places
    return parseFloat(result.toFixed(5));
  };

  this.getString = function (initNum, initUnit, returnNum, returnUnit) {
    return `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
  };

}

module.exports = ConvertHandler;