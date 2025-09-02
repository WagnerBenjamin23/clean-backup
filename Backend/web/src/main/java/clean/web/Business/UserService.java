package clean.web.Business;


import clean.web.Model.DTO.UserDTO;
import clean.web.Model.Exception.UserEmailNotFoundException;
import clean.web.Model.User;

import java.util.Map;

public interface UserService {

    public User saveUser(UserDTO userDTO);
    public User getUser(Long userId);
    public User updateUser(Map<String, Object> nuevosDatos, Long userId);
    public User deleteUser(Long userId);
    public User changePassword(Long userId, String password, String newPassword);
    public User loadUserByEmail(String email) throws UserEmailNotFoundException;

}
