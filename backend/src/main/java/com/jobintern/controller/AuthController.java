package com.jobintern.controller;

import com.jobintern.entity.Employee;
import com.jobintern.entity.Student;
import com.jobintern.entity.User;
import com.jobintern.repository.EmployeeRepository;
import com.jobintern.repository.StudentRepository;
import com.jobintern.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173") // Allow frontend access
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private com.jobintern.service.FraudDetectionService fraudDetectionService;

    // --- STUDENT ENDPOINTS ---

    @PostMapping(value = "/signup/student", consumes = {"multipart/form-data"})
    public ResponseEntity<?> signupStudent(
            @RequestParam("username") String username,
            @RequestParam("password") String password,
            @RequestParam("collegeName") String collegeName,
            @RequestParam("idProof") org.springframework.web.multipart.MultipartFile idProofFile
    ) throws java.io.IOException {
        
        if (studentRepository.findByUsername(username).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Username already exists"));
        }

        Student student = new Student();
        student.setUsername(username);
        student.setPassword(password);
        student.setCollegeName(collegeName);
        if (idProofFile != null && !idProofFile.isEmpty()) {
            student.setIdProof(idProofFile.getBytes());
        }
        
        // AI Fraud Check using object (Note: Verification logic simplified for BLOB)
        String status = fraudDetectionService.verifyStudent(student);
        student.setVerificationStatus(status);
        
        if ("REJECTED".equals(status)) {
             return ResponseEntity.badRequest().body(Map.of("message", "Registration rejected: Potential fraud detected with ID proof."));
        }

        Student saved = studentRepository.save(student);
        // Avoid sending huge byte array back in response
        saved.setIdProof(null); 
        return ResponseEntity.ok(Map.of("message", "Student registered successfully. Status: " + status, "user", saved));
    }

    // --- EMPLOYEE ENDPOINTS ---

    @PostMapping(value = "/signup/employee", consumes = {"multipart/form-data"})
    public ResponseEntity<?> signupEmployee(
            @RequestParam("username") String username,
            @RequestParam("password") String password,
            @RequestParam("companyEmail") String companyEmail,
             @RequestParam(value = "companyIdCard", required = false) org.springframework.web.multipart.MultipartFile companyIdCardFile
    ) throws java.io.IOException {

        if (employeeRepository.findByUsername(username).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Username already exists"));
        }
        
        Employee employee = new Employee();
        employee.setUsername(username);
        employee.setPassword(password);
        employee.setCompanyEmail(companyEmail);
        employee.setCompanyName(companyEmail.substring(companyEmail.indexOf("@") + 1)); // Extracted
        
        if (companyIdCardFile != null && !companyIdCardFile.isEmpty()) {
            employee.setCompanyIdCard(companyIdCardFile.getBytes());
        }

        // AI Fraud Check
        String status = fraudDetectionService.verifyEmployee(employee);
        employee.setVerificationStatus(status);

        if ("REJECTED".equals(status)) {
             return ResponseEntity.badRequest().body(Map.of("message", "Registration rejected: Company email verification failed."));
        }
        
        if (employeeRepository.findByCompanyEmail(employee.getCompanyEmail()).isPresent()) {
             return ResponseEntity.badRequest().body(Map.of("message", "Company email already registered"));
        }

        Employee saved = employeeRepository.save(employee);
        saved.setCompanyIdCard(null); // Don't return blob
        return ResponseEntity.ok(Map.of("message", "Employee registered successfully. Status: " + status, "user", saved));
    }

    // --- LOGIN ENDPOINT ---

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> loginRequest) {
        String username = loginRequest.get("username");
        String password = loginRequest.get("password");
        String role = loginRequest.get("role"); // "STUDENT" or "EMPLOYEE"

        if ("STUDENT".equalsIgnoreCase(role)) {
            Optional<Student> student = studentRepository.findByUsername(username);
            if (student.isPresent() && student.get().getPassword().equals(password)) {
                 Map<String, Object> response = new HashMap<>();
                 response.put("message", "Login successful");
                 response.put("user", student.get());
                 response.put("role", "STUDENT");
                 return ResponseEntity.ok(response);
            }
        } else if ("EMPLOYEE".equalsIgnoreCase(role) || "OFFICIAL".equalsIgnoreCase(role)) {
            Optional<Employee> employee = employeeRepository.findByUsername(username);
            if (employee.isPresent() && employee.get().getPassword().equals(password)) {
                Map<String, Object> response = new HashMap<>();
                response.put("message", "Login successful");
                response.put("user", employee.get());
                response.put("role", "EMPLOYEE");
                return ResponseEntity.ok(response);
            }
        } else {
             // Fallback to legacy User table if needed, or just fail
             // For this task, we focus on the new requirements.
        }

        return ResponseEntity.status(401).body(Map.of("message", "Invalid credentials or role"));
    }
}
