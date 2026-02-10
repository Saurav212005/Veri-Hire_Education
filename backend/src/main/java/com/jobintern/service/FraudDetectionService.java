package com.jobintern.service;

import com.jobintern.entity.Employee;
import com.jobintern.entity.Student;
import org.springframework.stereotype.Service;

import java.util.Random;

@Service
public class FraudDetectionService {

    // Simulating AI-based fraud score (0.0 to 1.0)
    // < 0.2: High Risk (Fraud)
    // > 0.7: Low Risk (Verified)
    // Else: Manual Review

    public String verifyStudent(Student student) {
        // AI Logic Simulation: Check college name reputable lists, ID pattern, etc.
        if (student.getCollegeName() == null || student.getCollegeName().length() < 3) {
            return "FLAGGED"; // Suspicious
        }
        
        // Simulating external API call for document verification
        double score = Math.random(); 
        if (score < 0.1) return "REJECTED"; // AI detected fake ID
        if (score > 0.3) return "VERIFIED";
        return "PENDING";
    }

    public String verifyEmployee(Employee employee) {
        // AI Logic: Check company domain authority, email pattern
        String email = employee.getCompanyEmail().toLowerCase();
        
        if (email.endsWith("@gmail.com") || email.endsWith("@yahoo.com")) {
            return "REJECTED"; // Policy violation / High fraud risk
        }

        // Simulate lookup against corporate registry
        double score = Math.random();
        if (score < 0.1) return "FLAGGED"; // Suspicious activity
        if (score > 0.3) return "VERIFIED";
        return "PENDING";
    }
}
