package com.studenthub.service;

import com.studenthub.dto.AuthResponse;
import com.studenthub.dto.LoginRequest;

public interface AuthService {
    AuthResponse authenticate(LoginRequest loginRequest);
}
