package clean.web.Model.DTO;

import javax.management.relation.Role;

public class UserDTO {
    private String userName;
    private Role role;
    private String password;

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public String getPassword() {
        return password;
    }
}
