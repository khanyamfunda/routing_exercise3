import { log } from 'console'
import mysql from 'mysql2/promise'

const pool = mysql.createPool({
    user: 'root',
    host: 'localhost',
    password: 'somnyama2006!',
    database: 'shopleft_database',
    port: '3307'
})

const getproducts = async() =>{
  let rows = await pool.query('SELECT * FROM products')
  return rows
}
// console.log(await getproducts());

const getusers = async() =>{
  let rows = await pool.query('SELECT * FROM users')
  return rows
}
// console.log(await getusers());

const deleteproduct = async(product_code) =>{
  let [rows] = await pool.query('DELETE FROM products WHERE product_code = ?', [product_code])
  return rows
}
// console.log(await deleteproduct('baro1'));

const insertproduct = async( product_code, product_name, product_price, product_quantity ) =>{
  let [rows] = await pool.query('INSERT INTO products (product_code, product_name, product_price, product_quantity) VALUES (?, ?, ?, ?)', [product_code, product_name, product_price, product_quantity])
  return rows
}

// console.log(await insertproduct('zaza1', 'PurpleKush', '200.00', '10'));

const updateproduct = async( product_code, product_name ) =>{
let [rows] = await pool.query('UPDATE products SET product_name = ? WHERE product_code = ?', [product_code, product_name])
return rows
}
console.log(await updateproduct('zaza1', 'Toy Car'));