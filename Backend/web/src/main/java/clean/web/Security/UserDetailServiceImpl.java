package clean.web.Security;

import clean.web.Model.User;
import clean.web.Persistence.UserDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class UserDetailServiceImpl implements UserDetailsService {
    @Autowired
    private UserDao userDao;
    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = new User();
        try {
            user = userDao.findByUsername(username);
        }catch (Exception e){
            throw new UsernameNotFoundException("No se encontro un usuario con ese Username");
        }

        System.out.println(user);
        return new UserDetailsImpl(user);
    }
}
