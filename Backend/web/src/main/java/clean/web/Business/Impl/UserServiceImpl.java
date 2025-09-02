package clean.web.Business.Impl;

import clean.web.Business.UserService;
import clean.web.Model.DTO.UserDTO;
import clean.web.Model.Exception.UserEmailNotFoundException;
import clean.web.Model.User;
import clean.web.Persistence.UserDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserDao userDao;

    @Override
    public User saveUser(UserDTO userDTO) {

        User user = new User();
        user.setUsername(userDTO.getUserName());
        user.setPassword(userDTO.getPassword());
        return userDao.save(user);
    }
    @Override
    public User getUser(Long userId) {
        return null;
    }

    @Override
    public User updateUser(Map<String, Object> nuevosDatos, Long userId) {
        return null;
    }

    @Override
    public User deleteUser(Long userId) {
        return null;
    }

    @Override
    public User changePassword(Long userId, String password, String newPassword) {
        return null;
    }

    @Override
    public User loadUserByEmail(String email) throws UserEmailNotFoundException {
        User user = userDao.findAll().stream()
                .filter(u -> u.getEmail().equals(email))
                .findFirst()
                .orElseThrow(() -> new UserEmailNotFoundException("No se encontró un usuario con email  " + email));

        return user;
    }
}
