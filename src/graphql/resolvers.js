const products = require('../data/product');

const resolvers = {
    Query: {
        products: () => products,
        product: (_, {id}) => products.find(product => product.id === id)
    },
    Mutation: {
        createProduct: (_, {title, category, price, inStock}) => {
            const newlyCreatedProduct = {
                id: (products.length + 1).toString(),
                title,
                category,
                price,
                inStock
            };
            products.push(newlyCreatedProduct);
            return newlyCreatedProduct;
        },
        updateProduct: (_, {id, ...updatedProduct}) => {
            const index = products.findIndex(product => product.id === id);
            if (index === -1) return null;

            products[index] = {...products[index], ...updatedProduct};
            return products[index];
        },
        deleteProduct: (_,{id}) => {
            const index = products.findIndex(product => product.id === id);
            if (index === -1) return false;
            
            products.splice(index, 1);
            return true;
        }
    }
}

module.exports = resolvers;