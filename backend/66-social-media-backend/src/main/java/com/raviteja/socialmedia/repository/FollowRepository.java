package com.raviteja.socialmedia.repository;
import com.raviteja.socialmedia.model.Follow; import org.springframework.data.jpa.repository.JpaRepository; import java.util.Optional;
public interface FollowRepository extends JpaRepository<Follow, Long> { Optional<Follow> findByFollowerIdAndFollowingId(Long f1, Long f2); long countByFollowingId(Long id); long countByFollowerId(Long id); }