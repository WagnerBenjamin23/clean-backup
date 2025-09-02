package clean.web.Controller;

import clean.web.Business.ProductService;
import clean.web.Model.DTO.ProductDTO;
import clean.web.Model.Exception.CategoryNotFoundException;
import clean.web.Model.Exception.InvalidPriceException;
import clean.web.Model.Exception.InvalidStockException;
import clean.web.Model.Exception.ProductNotFoundException;
import clean.web.Model.Product;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.parameters.P;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("api/product")
public class ProductController {
    @Autowired
    private ProductService productService;

    @PostMapping("/")
    public ResponseEntity<Product> saveProduct(@RequestBody ProductDTO productDTO) throws CategoryNotFoundException, InvalidPriceException, InvalidStockException {
        return ResponseEntity.ok(productService.saveProduct(productDTO));
    }


    @GetMapping
    public ResponseEntity<List<Product>> getProducts() throws ProductNotFoundException {
        return ResponseEntity.ok(productService.getProducts());
    }

    @GetMapping("/{productId}")
    public ResponseEntity<Product> getProductById(@PathVariable Long productId) throws ProductNotFoundException {
        return ResponseEntity.ok(productService.getProductById(productId));
    }

    @PatchMapping("/{productId}")
    public ResponseEntity<Product> updateProduct(@PathVariable Long productId, @RequestBody Map<String, Object> newAttributes) throws ProductNotFoundException {
        return ResponseEntity.ok(productService.updateProduct(productId, newAttributes));
    }
    @DeleteMapping("/{productId}")
    public ResponseEntity<Product> deleteProduct(@PathVariable Long productId) throws ProductNotFoundException {
        return ResponseEntity.ok(productService.deleteProduct(productId));
    }

    @PostMapping("/filter")
    public  ResponseEntity<List<Product>> filterProducts(@RequestBody Map<String, Object> filters) throws CategoryNotFoundException, ProductNotFoundException {
        return ResponseEntity.ok(productService.filterProducts(filters));
    }

}
