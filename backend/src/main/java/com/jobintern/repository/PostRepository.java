package com.jobintern.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.jobintern.entity.Post;
import java.util.List;

public interface PostRepository extends JpaRepository<Post, Long> {
    List<Post> findByContentContaining(String keyword);
    // Find within author if needed later
}
