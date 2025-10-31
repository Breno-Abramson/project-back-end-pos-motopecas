import { DataTypes } from "@sequelize/core";
import sequelize from "../../config/database.js";

const Product = sequelize.define('product', {
    sku: {
        type: DataTypes.STRING,
        allowNull: false
    },
    name_product: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descript: {
        type: DataTypes.STRING,
        allowNull: false
    },
    category:{
        type: DataTypes.STRING,
        allowNull: false
    },
    price:{
        type: DataTypes.FLOAT,
        allowNull: false
    },
    status:{
        type: DataTypes.STRING,
        defaultValue: true
    }
})

export default Product