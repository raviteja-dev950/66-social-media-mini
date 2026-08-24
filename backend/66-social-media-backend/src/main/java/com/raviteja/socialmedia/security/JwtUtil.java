package com.raviteja.socialmedia.security;
import io.jsonwebtoken.Jwts; import io.jsonwebtoken.security.Keys; import org.springframework.beans.factory.annotation.Value; import org.springframework.stereotype.Component;
import javax.crypto.SecretKey; import java.util.Date;
@Component public class JwtUtil {
 @Value("${jwt.secret}") private String secret; @Value("${jwt.expiration}") private long exp;
 private SecretKey getKey(){ return Keys.hmacShaKeyFor(secret.getBytes()); }
 public String generateToken(String u){ return Jwts.builder().subject(u).issuedAt(new Date()).expiration(new Date(System.currentTimeMillis()+exp)).signWith(getKey()).compact(); }
}