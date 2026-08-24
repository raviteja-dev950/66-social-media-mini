package com.raviteja.socialmedia.repository;
import com.raviteja.socialmedia.model.Like; import org.springframework.data.jpa.repository.JpaRepository; import java.util.Optional;
public interface LikeRepository extends JpaRepository<Like, Long> { Optional<Like> findByPostIdAndUserId(Long p, Long u); long countByPostId(Long p); }