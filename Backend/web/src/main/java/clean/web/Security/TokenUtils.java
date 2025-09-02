package clean.web.Security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.Collections;
import java.util.Date;
import java.util.function.Function;

public class TokenUtils {

    private static SecretKey secretKey = Keys.secretKeyFor(SignatureAlgorithm.HS512);

    public static String generateToken(UserDetails userDetails){
        final long expiration = 3600000;


        String base64EncodedSecretKey = Base64.getEncoder().encodeToString(secretKey.getEncoded());

        return Jwts.builder()
                .setSubject(userDetails.getUsername())
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + expiration))
                .signWith(SignatureAlgorithm.HS512, base64EncodedSecretKey)
                .compact();
    }
    public static UsernamePasswordAuthenticationToken validateToken(String token){
        final Claims claims = Jwts.parser().setSigningKey(secretKey).parseClaimsJws(token).getBody();
        final String username = extractUsername(token);
        return new UsernamePasswordAuthenticationToken(username, null, Collections.emptyList());
    }

    private static boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }

    private static Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    private static <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    private static Claims extractAllClaims(String token) {
        return Jwts.parser().setSigningKey(secretKey).parseClaimsJws(token).getBody();
    }

    static String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    @Bean
    public TokenUtils tokenUtils() {
        return new TokenUtils();
    }

}
