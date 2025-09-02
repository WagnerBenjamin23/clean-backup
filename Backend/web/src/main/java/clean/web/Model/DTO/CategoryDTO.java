package clean.web.Model.DTO;

import java.util.ArrayList;
import java.util.List;

public class CategoryDTO {

    private String name;
    private String description;
    private List<String> images = new ArrayList<>();

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
