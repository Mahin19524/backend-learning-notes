// Making a JavaScript programm that generates a specific star pattern

for(let i = 1; i <= 5; i++){
    let ini_star = ''
    for(let j = 1; j <= i; j++){
        ini_star += `*`
        console.log(ini_star);
    }
}

