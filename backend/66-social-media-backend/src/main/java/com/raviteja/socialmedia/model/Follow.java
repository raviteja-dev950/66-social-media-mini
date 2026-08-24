package com.raviteja.socialmedia.model;
import jakarta.persistence.*; import java.time.LocalDateTime;
@Entity @Table(name="FOLLOWS")
public class Follow {
 @Id @GeneratedValue(strategy=GenerationType.SEQUENCE, generator="seq") @SequenceGenerator(name="seq", sequenceName="MY_SEQ", allocationSize=1)
 private Long id; private Long followerId; private Long followingId; private String followerUsername; private String followingUsername; private LocalDateTime createdAt=LocalDateTime.now();
 public Follow(){} public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public Long getFollowerId(){return followerId;} public void setFollowerId(Long f){followerId=f;}
 public Long getFollowingId(){return followingId;} public void setFollowingId(Long f){followingId=f;}
 public String getFollowerUsername(){return followerUsername;} public void setFollowerUsername(String s){followerUsername=s;}
 public String getFollowingUsername(){return followingUsername;} public void setFollowingUsername(String s){followingUsername=s;}
 public LocalDateTime getCreatedAt(){return createdAt;} public void setCreatedAt(LocalDateTime c){createdAt=c;}
}