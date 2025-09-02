package clean.web.Business.Impl;

import clean.web.Business.CategoryService;
import clean.web.Business.ProductService;
import clean.web.Model.Category;
import clean.web.Model.DTO.ProductDTO;
import clean.web.Model.Exception.*;
import clean.web.Model.Product;
import clean.web.Persistence.ProductDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.parameters.P;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductDao productDao;
    @Autowired
    private CategoryService categoryService;


    @Override
    public Product saveProduct(ProductDTO productDTO) throws CategoryNotFoundException, InvalidPriceException, InvalidStockException {
        Product newProduct = new Product();

        newProduct.setName(productDTO.getName());
        newProduct.setDescription(productDTO.getDescription());
        newProduct.setStock(productDTO.getStock());
        newProduct.setPrice(productDTO.getPrice());
        newProduct.setImageUrl(productDTO.getImageUrl());

        Category category = categoryService.getCategoryById(productDTO.getCategoryId());
        newProduct.setCategory(category);
        return productDao.save(newProduct);
    }

    @Override
    public List<Product> getProducts() throws ProductNotFoundException {
        List<Product> products = productDao.findAll();
        if (products.size() == 0 || products == null)
            throw new ProductNotFoundException("No hay productos disponibles");
        return products;
    }


    @Override
    public Product aumentarStock(Long productId, Integer cantidad) throws ProductNotFoundException, InvalidStockException {
        Product product = productDao.findById(productId)
                .orElseThrow( () -> new ProductNotFoundException("Producto no encontrado") );
        product.setStock(product.getStock() + cantidad);
        return productDao.save(product);
    }

    @Override
    public Integer getStock(Long productId) throws ProductNotFoundException {
        Product product = productDao.findById(productId)
                .orElseThrow(() -> new ProductNotFoundException("Producto no encontrado"));
        return product.getStock();
    }

    @Override
    public Product getProductById(Long productId) throws ProductNotFoundException {
        Product product = productDao.findById(productId)
                .orElseThrow(() -> new ProductNotFoundException("Producto no encontrado"));
        return product;
    }

    @Override
    public Product deleteProduct(Long productId) throws ProductNotFoundException {
        Product product = getProductById(productId);
        productDao.delete(product);
        return product;
    }

    private void updateAttribute(Product product, String key, Object value) throws InvalidOrNullNewAttributes {
        if (key.equals("name")) product.setName((String) value);
        else if (key.equals("description")) product.setDescription((String) value);
        else if (key.equals("image")) product.setImageUrl((String) value);
        else throw new InvalidOrNullNewAttributes("Atributos nulos o invalidos");
    }

    @Override
    public Product updateProduct(Long productId, Map<String, Object> newAttributes) throws ProductNotFoundException {
        Product product = getProductById(productId);
        newAttributes.forEach( (key, value) -> {
                    try {
                        updateAttribute(product, key, value);
                    } catch (InvalidOrNullNewAttributes e) {
                        throw new RuntimeException(e);
                    }
                });
        return productDao.save(product);
    }

    @Override
    public List<Product> filterProducts(Map<String, Object> filters) throws ProductNotFoundException, CategoryNotFoundException {

        List<Product> products = getProducts(); // Obtén la lista de todos los productos
        List<Product> filteredProducts = new ArrayList<>();

        Integer categoryFilterInteger = (Integer) filters.get("category");
        Long categoryFilter = (categoryFilterInteger != null) ? categoryFilterInteger.longValue() : null;

        String searchTerm = (String) filters.get("search");

        for (Product product : products) {
            boolean matches = true;

            // Filtrar por categoría
            if (categoryFilter != null) {
                String category = categoryService.getCategoryById(categoryFilter).getName();
                String productCategory = categoryService.getCategoryById(product.getCategory().getId()).getName();
                matches = matches && productCategory.equalsIgnoreCase(category);
            }

            // Filtrar por nombre o descripción
            if (searchTerm != null && !searchTerm.isEmpty()) {
                matches = matches && (product.getName().toLowerCase().contains(searchTerm.toLowerCase()) ||
                        product.getDescription().toLowerCase().contains(searchTerm.toLowerCase()));
            }

            // Si coincide con los filtros, añadir a la lista filtrada
            if (matches) {
                filteredProducts.add(product);
            }
        }

        // Si no se encuentran productos, lanzar excepción
        if (filteredProducts.isEmpty()) {
            throw new ProductNotFoundException("No se encontraron  productos con esos filtros");
        }

        return filteredProducts;
    }
}
