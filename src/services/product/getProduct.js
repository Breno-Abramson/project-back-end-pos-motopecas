import Model from "../../model/index.js";

const getOne = async (sku) => {
  try {
    const product = await Model.Product.findOne({
      where: {
        sku: sku,
      },
    });

    if (!product) {
      return false;
    }

    return product;
  } catch (error) {
    throw new Error(error.message);
  }
};

export default getOne;
