// Check Readme.md file
const sumTwoSmallestNumbers = (numbers) => numbers.sort((a, b) => a - b).slice(0, 2).reduce((acc, cur) => acc + cur, 0)
