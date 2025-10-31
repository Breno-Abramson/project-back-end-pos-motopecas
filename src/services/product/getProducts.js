import Product from "../../model/product/Product.js";

const getAll = async () => {
  const products = await Product.findAll();
  return products;
};

export default getAll;
