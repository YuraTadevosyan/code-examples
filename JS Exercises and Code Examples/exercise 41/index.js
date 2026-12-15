// Check Readme.md file
const perfectSquare = (string) => {
    const slashN = string.split('.').filter(Boolean)
    const dots = string.split('\n')
    return slashN.length + 1 === dots[0].length && dots.every(el => el === dots[0])
}
