import Model from "../../model/index.js";

const createProduct = async (product) => {
  try {
    const create = await Model.Product.create({
      sku: product.sku,
      name_product: product.name_product,
      descript: product.descript,
      category: product.category,
      price: product.price,
    });

    if (!create) {
      return false;
    }

    return create;
  } catch (error) {
    return false;
  }
};

export default createProduct;
