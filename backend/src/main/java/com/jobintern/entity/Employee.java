package com.jobintern.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "employees")
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    private String password;

    private String companyName;

    @Column(unique = true, nullable = false)
    private String companyEmail;
    
    // Store PDF file as BLOB
    @Lob
    @Column(length = 10000000) // Large enough for PDFs
    private byte[] companyIdCard;

    private String verificationStatus; // PENDING, VERIFIED, REJECTED, FLAGGED

    public Employee() {}

    public Employee(String username, String password, String companyName, String companyEmail, byte[] companyIdCard) {
        this.username = username;
        this.password = password;
        this.companyName = companyName;
        this.companyEmail = companyEmail;
        this.companyIdCard = companyIdCard;
    }
}
