package com.raviteja.socialmedia.model;
import jakarta.persistence.*;
@Entity @Table(name="LIKES")
public class Like {
 @Id @GeneratedValue(strategy=GenerationType.SEQUENCE, generator="seq") @SequenceGenerator(name="seq", sequenceName="MY_SEQ", allocationSize=1)
 private Long id; private Long postId; private Long userId;
 public Like(){} public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public Long getPostId(){return postId;} public void setPostId(Long p){postId=p;}
 public Long getUserId(){return userId;} public void setUserId(Long u){userId=u;}
}