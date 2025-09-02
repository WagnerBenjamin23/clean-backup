package clean.web.Business;

import clean.web.Model.Category;
import clean.web.Model.DTO.CategoryDTO;
import clean.web.Model.Exception.CategoryNotFoundException;

import java.util.List;
import java.util.Map;


public interface CategoryService {

    public Category saveCategory (CategoryDTO categoryDTO);
    public Category getCategoryById(Long categoryId) throws CategoryNotFoundException;
    public Category deleteCategory(Long categoryId) throws CategoryNotFoundException;
    public Category updateCategory(Long categoryId, Map<String, Object> newAttributes) throws CategoryNotFoundException;

    public List<Category> getCategories() throws CategoryNotFoundException;
}
