package com.raviteja.socialmedia.model;
import jakarta.persistence.*; import java.time.LocalDateTime;
@Entity @Table(name="COMMENTS")
public class Comment {
 @Id @GeneratedValue(strategy=GenerationType.SEQUENCE, generator="seq") @SequenceGenerator(name="seq", sequenceName="MY_SEQ", allocationSize=1)
 private Long id; private Long postId; private Long userId; private String username; private String content; private LocalDateTime createdAt=LocalDateTime.now();
 public Comment(){} public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public Long getPostId(){return postId;} public void setPostId(Long p){postId=p;}
 public Long getUserId(){return userId;} public void setUserId(Long u){userId=u;}
 public String getUsername(){return username;} public void setUsername(String s){username=s;}
 public String getContent(){return content;} public void setContent(String s){content=s;}
 public LocalDateTime getCreatedAt(){return createdAt;} public void setCreatedAt(LocalDateTime c){createdAt=c;}
}