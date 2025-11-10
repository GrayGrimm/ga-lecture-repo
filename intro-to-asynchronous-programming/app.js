const { error } = require('node:console');
const fs = require('node:fs/promises');

const readDataFiles = async () => {
    const data = await fs.readFile('test.txt', 'utf8')
        console.log(data)
    const data2 = await fs.readFile('test2.txt', 'utf8')
        console.log(data2)
    const data3 = await fs.readFile('test3.txt', 'utf8')
        console.log(data3)
}
readDataFiles();
// fs.readFile('test.txt', 'utf8', (err, data) => {
//     console.log(data)
//     fs.readFile('test2.txt', 'utf8', (err2, data2) => {
//         console.log(data2)
//         fs.readFile('test3.txt', 'utf8', (err3, data3) => {
//             console.log(data3)
//         })
//     })
// })


//this really display an error object
const readAnotherFiler = async () => {
    try {
        const data = await fs.readFile('test4.txt', 'utf8')
        console.log(data)
    } catch (error) {
        console.log(error)
    }
}
readAnotherFiler();
console.log('Run This Code ASAP')