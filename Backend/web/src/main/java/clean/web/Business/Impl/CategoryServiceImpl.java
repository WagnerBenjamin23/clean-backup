package clean.web.Business.Impl;

import clean.web.Business.CategoryService;
import clean.web.Model.Category;
import clean.web.Model.DTO.CategoryDTO;
import clean.web.Model.Exception.CategoryNotFoundException;
import clean.web.Model.Exception.InvalidOrNullNewAttributes;
import clean.web.Persistence.CategoryDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;


@Service
public class CategoryServiceImpl implements CategoryService {

    @Autowired
    private CategoryDao categoryaDao;

    @Override
    public Category saveCategory(CategoryDTO categoryDTO) {
        Category newCategory = new Category();
        newCategory.setName(categoryDTO.getName());
        newCategory.setDescription(categoryDTO.getDescription());
        return categoryaDao.save(newCategory);
    }

    @Override
    public Category getCategoryById(Long categoryId) throws CategoryNotFoundException {
        Category category = categoryaDao.findById(categoryId)
                .orElseThrow( () -> new CategoryNotFoundException("Categoria no encontrada"));
        return category;
    }

    @Override
    public Category deleteCategory(Long categoryId) throws CategoryNotFoundException {
        Category category = getCategoryById(categoryId);
        categoryaDao.delete(category);
        return category;
    }
    private void updateAttribute(Category category, String key, Object value) throws InvalidOrNullNewAttributes {
        if (key.equals("name")) category.setName((String) value);
        else if (key.equals("description")) category.setDescription((String) value);
        else if (key.equals("images")) category.setImages((List<String>) value);
        else throw new InvalidOrNullNewAttributes("Atributos nulos o invalidos");
    }

    @Override
    public Category updateCategory(Long categoryId, Map<String, Object> newAttributes) throws CategoryNotFoundException {
        Category category = getCategoryById(categoryId);
       newAttributes.forEach((key, value) -> {
           try {
               updateAttribute(category, key, value);
           } catch (InvalidOrNullNewAttributes e) {
               throw new RuntimeException(e);
           }
       });
        return categoryaDao.save(category);
    }

    @Override
    public List<Category> getCategories() throws CategoryNotFoundException {
        List<Category> categories = categoryaDao.findAll();
        if (categories.isEmpty()) throw new CategoryNotFoundException("No hay categorias para mostrar");
        return categories;
    }
}
