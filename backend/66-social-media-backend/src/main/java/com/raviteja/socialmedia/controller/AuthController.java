package com.raviteja.socialmedia.controller;
import com.raviteja.socialmedia.model.User; import com.raviteja.socialmedia.repository.UserRepository; import com.raviteja.socialmedia.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired; import org.springframework.http.ResponseEntity; import org.springframework.security.crypto.password.PasswordEncoder; import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/auth") @CrossOrigin(origins="http://localhost:5173")
public class AuthController {
 @Autowired UserRepository userRepository; @Autowired PasswordEncoder passwordEncoder; @Autowired JwtUtil jwtUtil;
 @PostMapping("/register") public ResponseEntity<?> register(@RequestBody User user){ if(userRepository.findByUsername(user.getUsername()).isPresent()) return ResponseEntity.badRequest().body(Map.of("message","Username exists")); user.setPassword(passwordEncoder.encode(user.getPassword())); userRepository.save(user); return ResponseEntity.ok(Map.of("message","Registered")); }
 @PostMapping("/login") public ResponseEntity<?> login(@RequestBody User req){ var opt=userRepository.findByUsername(req.getUsername()); if(opt.isEmpty()) return ResponseEntity.status(401).body(Map.of("message","User not found")); User u=opt.get(); if(!passwordEncoder.matches(req.getPassword(), u.getPassword())) return ResponseEntity.status(401).body(Map.of("message","Wrong password")); String token=jwtUtil.generateToken(u.getUsername()); Map<String,Object> res=new HashMap<>(); res.put("token",token); res.put("username",u.getUsername()); res.put("id",u.getId()); return ResponseEntity.ok(res); }
}