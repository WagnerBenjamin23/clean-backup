package clean.web.Configuration;

import com.cloudinary.Cloudinary;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.HashMap;
import java.util.Map;

@Configuration
public class CloudinaryConfig {

    @Bean
    public Cloudinary cloudinary() {
        Map<String, String> config = new HashMap<>();
        config.put("cloud_name", "db6i1piht");
        config.put("api_key", "613335716951578");
        config.put("api_secret", "_kt9vcp8O1nqhx4AWy_awBrOQtU");
        return new Cloudinary(config);
    }
}