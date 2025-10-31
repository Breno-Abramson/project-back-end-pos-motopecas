import sequelize from "../config/database.js";
import Product from "./product/Product.js";
import User from "./user/user.js";

User.hasMany(Product, {
  foreignKey: {
    name: "userId",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  },
});

sequelize
  .sync({
    force: false,
    alter: true,
  })
  .then(() => {
    console.log("Todas as tabelas foram sincronizadas com sucesso.");
  });

export default {
  Product,
};
