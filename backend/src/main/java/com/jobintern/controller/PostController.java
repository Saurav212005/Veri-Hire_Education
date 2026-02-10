package com.jobintern.controller;

import com.jobintern.entity.Post;
import com.jobintern.repository.PostRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    @Autowired
    private PostRepository postRepository;

    @GetMapping
    public List<Post> getAllPosts() {
        return postRepository.findAll();
    }
    
    @GetMapping("/search")
    public List<Post> searchPosts(@RequestParam String query) {
        return postRepository.findByContentContaining(query);
    }

    @PostMapping
    public ResponseEntity<Post> createPost(
            @RequestParam("content") String content,
            @RequestParam("author") String author,
            @RequestParam(value = "file", required = false) MultipartFile file) throws IOException {
        
        Post post = new Post();
        post.setContent(content);
        post.setAuthorName(author);
        
        if (file != null && !file.isEmpty()) {
            post.setMediaData(file.getBytes());
            String type = file.getContentType();
            post.setMimeType(type);
            
            if (type != null && type.startsWith("image")) {
                post.setMediaType("IMAGE");
            } else if (type != null && type.startsWith("video")) {
                post.setMediaType("VIDEO");
            } else if (type != null && type.startsWith("audio")) {
                post.setMediaType("AUDIO");
            } else {
                post.setMediaType("OTHER");
            }
        } else {
            post.setMediaType("NONE");
        }
        
        Post savedPost = postRepository.save(post);
        return ResponseEntity.ok(savedPost);
    }
}
