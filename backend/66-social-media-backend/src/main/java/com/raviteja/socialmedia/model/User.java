package com.raviteja.socialmedia.model;
import jakarta.persistence.*; import java.time.LocalDateTime;
@Entity @Table(name="USERS")
public class User {
 @Id @GeneratedValue(strategy=GenerationType.SEQUENCE, generator="seq") @SequenceGenerator(name="seq", sequenceName="MY_SEQ", allocationSize=1)
 private Long id;
 @Column(unique=true, nullable=false) private String username;
 @Column(unique=true, nullable=false) private String email;
 @Column(nullable=false) private String password;
 private LocalDateTime createdAt=LocalDateTime.now();
 public User(){} public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public String getUsername(){return username;} public void setUsername(String s){username=s;}
 public String getEmail(){return email;} public void setEmail(String s){email=s;}
 public String getPassword(){return password;} public void setPassword(String s){password=s;}
 public LocalDateTime getCreatedAt(){return createdAt;} public void setCreatedAt(LocalDateTime c){createdAt=c;}
}