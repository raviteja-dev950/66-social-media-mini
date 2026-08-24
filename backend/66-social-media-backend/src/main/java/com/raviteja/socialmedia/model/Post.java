package com.raviteja.socialmedia.model;
import jakarta.persistence.*; import java.time.LocalDateTime;
@Entity @Table(name="POSTS")
public class Post {
 @Id @GeneratedValue(strategy=GenerationType.SEQUENCE, generator="seq") @SequenceGenerator(name="seq", sequenceName="MY_SEQ", allocationSize=1)
 private Long id; private String content; private String imageUrl; private Long userId; private String username;
 private LocalDateTime createdAt=LocalDateTime.now(); private int likeCount=0;
 public Post(){} public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public String getContent(){return content;} public void setContent(String c){content=c;}
 public String getImageUrl(){return imageUrl;} public void setImageUrl(String s){imageUrl=s;}
 public Long getUserId(){return userId;} public void setUserId(Long u){userId=u;}
 public String getUsername(){return username;} public void setUsername(String s){username=s;}
 public LocalDateTime getCreatedAt(){return createdAt;} public void setCreatedAt(LocalDateTime c){createdAt=c;}
 public int getLikeCount(){return likeCount;} public void setLikeCount(int l){likeCount=l;}
}