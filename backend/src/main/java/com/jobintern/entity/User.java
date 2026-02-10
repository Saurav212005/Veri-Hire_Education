package com.jobintern.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    private String password;

    private String role; // STUDENT, COMPANY
    private String bio;
    private String qualifications;
    
    // Student specific
    private String collegeName;

    // Official specific
    private String companyName;
    @Column(unique = true) // Optional: ensure company email is unique if desired, or just standard column
    private String companyEmail;
    
    // File paths (for future use/storage reference)
    private String idProofPath;
    private String companyIdCardPath;
    
    @Lob
    @Column(columnDefinition = "LONGBLOB")
    private byte[] photo;

    public User() {}

    public User(String username, String password, String role) {
        this.username = username;
        this.password = password;
        this.role = role;
    }
}
