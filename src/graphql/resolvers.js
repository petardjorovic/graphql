const products = require('../data/product');
const Product = require('../database/models/product');

const resolvers = {
    Query: {
        products: async () => await Product.find(),
        product: async (_, {id}) => await Product.findById(id)
    },
    Mutation: {
        createProduct: async (_, {title, category, price, inStock}) => {
            const newlyCreatedProduct = new Product({
                title,
                category,
                price,
                inStock
            });
            
            return await newlyCreatedProduct.save();
        },
        updateProduct: async (_, {id, ...updatedProduct}) => {
            return await Product.findByIdAndUpdate(id, updatedProduct, {new: true});

        },
        deleteProduct: async (_,{id}) => {
            const deleted = await Product.findByIdAndDelete(id);

            return !!deleted;
        }
    }
}

module.exports = resolvers;