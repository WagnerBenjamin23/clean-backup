package clean.web.Controller;

import clean.web.Business.CategoryService;
import clean.web.Model.Category;
import clean.web.Model.DTO.CategoryDTO;
import clean.web.Model.Exception.CategoryNotFoundException;
import clean.web.Model.Exception.NullAttributeException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.parameters.P;
import org.springframework.web.bind.annotation.*;

import java.lang.reflect.Field;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("api/category")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @GetMapping
    public ResponseEntity<List<Category>> getCategories() throws CategoryNotFoundException {
        return ResponseEntity.ok(categoryService.getCategories());
    }
    @GetMapping("/{categotyId}")
    public ResponseEntity<Category> getCategoryById(@PathVariable Long categotyId) throws CategoryNotFoundException {
        return ResponseEntity.ok(categoryService.getCategoryById(categotyId));
    }
    @PostMapping("/")
    public ResponseEntity<Category> saveCategory(@RequestBody CategoryDTO categoryDTO) throws NullAttributeException {

        for (Field field : categoryDTO.getClass().getDeclaredFields()){
            field.setAccessible(true);
            Object value = null;
            try {
                value = field.get(categoryDTO);
            } catch (IllegalAccessException e) {
                throw new NullAttributeException(field.getName() + " es NULL");
            }
            // Verifica si el valor es nulo
            if (value == null) {
                throw new NullAttributeException(field.getName() + " es NULL");
            }
        }
        return ResponseEntity.ok(categoryService.saveCategory(categoryDTO));
    }
    @PatchMapping("/{categoryId}")
    public ResponseEntity<Category> updateCategory(@PathVariable Long categoryId, @RequestBody Map<String, Object> newAttributes) throws CategoryNotFoundException {
        return ResponseEntity.ok(categoryService.updateCategory(categoryId, newAttributes));
    }
    @DeleteMapping("/{categoryId}")
    public ResponseEntity<Category> deleteCategory(@PathVariable Long categoryId) throws CategoryNotFoundException {
        return ResponseEntity.ok(categoryService.deleteCategory(categoryId));
    }
}
