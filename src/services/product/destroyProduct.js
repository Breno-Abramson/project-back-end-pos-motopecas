import Product from "../../model/product/Product.js"

const destroy = async (sku) => {
    const product = await Product.destroy({
        where: {
            sku
        }
    })

    if (!product) {
        return false
    }

    return product
}

export default destroy