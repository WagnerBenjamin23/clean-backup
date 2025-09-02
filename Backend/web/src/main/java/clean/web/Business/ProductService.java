package clean.web.Business;

import clean.web.Model.DTO.ProductDTO;
import clean.web.Model.Exception.CategoryNotFoundException;
import clean.web.Model.Exception.InvalidPriceException;
import clean.web.Model.Exception.InvalidStockException;
import clean.web.Model.Exception.ProductNotFoundException;
import clean.web.Model.Product;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public interface ProductService {

    public Product saveProduct(ProductDTO productDTO) throws CategoryNotFoundException, InvalidPriceException, InvalidStockException;
    public List<Product> getProducts() throws ProductNotFoundException;
    public Product aumentarStock(Long productId, Integer cantidad) throws ProductNotFoundException, InvalidStockException;
    public Integer getStock(Long productId) throws ProductNotFoundException;
    public Product getProductById(Long productId) throws ProductNotFoundException;
    public Product deleteProduct(Long productId) throws ProductNotFoundException;
    public Product updateProduct(Long productId, Map<String, Object> newAttributes) throws ProductNotFoundException;
    public List<Product> filterProducts(Map<String, Object> filters) throws ProductNotFoundException, CategoryNotFoundException;
}
