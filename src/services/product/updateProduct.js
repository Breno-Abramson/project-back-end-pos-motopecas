import Product from "../../model/product/Product.js"

const update = async (data, sku) => {
    const qtd = await Product.update(data, {
       where: {
        sku
       } 
    })

    if (qtd == 0) {
        return false
    }

    const product = await Product.findByPk(id)

    return product
}

export default update