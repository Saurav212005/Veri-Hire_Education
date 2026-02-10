package com.jobintern.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
@Table(name = "posts")
public class Post {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 1000)
    private String content;

    private String authorName;
    
    private String mediaType; // IMAGE, VIDEO, NONE
    
    @Lob
    @Column(columnDefinition = "LONGBLOB")
    private byte[] mediaData;

    private String mimeType;

    private LocalDateTime timestamp;

    // Helper to store hashtags as comma-separated string or just search within content
    // For simplicity, we'll extract hashtags from content during search
    
    @PrePersist
    protected void onCreate() {
        timestamp = LocalDateTime.now();
    }
}
