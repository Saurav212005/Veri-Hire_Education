package com.jobintern.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "students")
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    private String password;

    private String collegeName;
    
    // Store PDF file as BLOB
    @Lob
    @Column(length = 10000000) // Large enough for PDFs
    private byte[] idProof;

    private String verificationStatus; // PENDING, VERIFIED, REJECTED, FLAGGED

    public Student() {}

    public Student(String username, String password, String collegeName, byte[] idProof, String verificationStatus) {
        this.username = username;
        this.password = password;
        this.collegeName = collegeName;
        this.idProof = idProof;
        this.verificationStatus = verificationStatus;
    }
}
