import getAll from "../../services/product/getProducts.js";
import getOne from "../../services/product/getProduct.js";
import create from "../../services/product/createProduct.js";
import destroy from "../../services/product/destroyProduct.js";
import update from "../../services/product/updateProduct.js";

const getProduct = async (req, res) => {
  try {
    const id = req.params.id;

    if (!id) {
      res.status(400);
      res.json({
        message: "id é obrigatório",
      });
      return;
    }

    const product = await getOne(id);

    if (!product) {
      res.status(404);
      res.json({
        message: "Produto não localizado!!",
      });
      return;
    }

    res.status(200);

    res.json({
      data: product,
    });
  } catch (error) {
    console.log(error);
    res.status(500);
    res.json({
      message: "ocorreu um erro",
    });
  }
};

const getProducts = async (req, res) => {
  const product = await getAll();

  res.status(200);
  res.json({
    data: product,
  });
};

const createProduct = async (req, res) => {
  try {
    const { sku, name_product, descript, category, price } = req.body;

    if (!sku || !name_product || !descript || !category || !price) {
      res.status(400);
      res.json({
        message:
          "Sku, nome do produto, descrição do produto, categoria e preço são obrigatorios!",
      });
      return;
    }

    const createProduct = await create(req.body);

    if (!createProduct) {
      res.status(400);
      res.json({
        message: "Erro na criação do Produto!",
      });
      return;
    }

    res.status(201);
    res.json({
      data: createProduct,
    });
  } catch (error) {
    console.log(error);
    res.status(500);
    res.json({
      message: "ocorreu um erro",
    });
  }
};

const destroyProduct = async (req, res) => {
  const id = req.params.id;

  const product = await destroy(id);

  if (!product) {
    res.status(400);
    res.json({
      message: "Erro no sistema",
    });
    return;
  }

  res.status(200);
  res.json({
    message: "Deletado com sucesso"
  });
};

const updateProduct = async (req, res) => {
  const data = req.body;
  const id = req.params.id;

  const product = await update(data, id);

  if (!product) {
    res.status(400);
    res.json({
      message: "Erro na atualização",
    });
    return;
  }

  res.status(200);
  res.json({
    message: "Producto atualizado com sucesso",
    product,
  });
};

export default {
  getProduct,
  getProducts,
  createProduct,
  destroyProduct,
  updateProduct,
};
