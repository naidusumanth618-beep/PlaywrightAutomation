const { expect, test } = require('@playwright/test');
import * as XLSX from 'xlsx'

test('my first script', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
const workbook = XLSX.readFile('tests/Data.xlsx');
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(worksheet);
    console.log('Excel Data:', data);

    console.log(data[1].Data);
    console.log(data[1].students);
    for (const row of data) {
        console.log('ID:', row.Data);
        console.log('Student:', row.students);
    }

});



