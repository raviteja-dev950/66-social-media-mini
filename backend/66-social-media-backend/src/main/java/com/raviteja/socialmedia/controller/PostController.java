package com.raviteja.socialmedia.controller;
import com.raviteja.socialmedia.model.Post; import com.raviteja.socialmedia.repository.PostRepository;
import org.springframework.beans.factory.annotation.Autowired; import org.springframework.web.bind.annotation.*; import java.util.List;
@RestController @RequestMapping("/api") @CrossOrigin(origins="http://localhost:5173")
public class PostController { @Autowired PostRepository postRepository; @GetMapping("/posts") public List<Post> getPosts(){ return postRepository.findAllByOrderByCreatedAtDesc(); } @PostMapping("/posts") public Post createPost(@RequestBody Post post){ return postRepository.save(post); } }