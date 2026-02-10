package com.jobintern.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.jobintern.entity.User;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
}
