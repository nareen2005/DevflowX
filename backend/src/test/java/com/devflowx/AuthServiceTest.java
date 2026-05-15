package com.devflowx;

import com.devflowx.dto.AuthDto;
import com.devflowx.entity.User;
import com.devflowx.repository.UserRepository;
import com.devflowx.security.JwtTokenProvider;
import com.devflowx.service.AuthService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock private UserRepository userRepository;
    @Mock private PasswordEncoder passwordEncoder;
    @Mock private JwtTokenProvider tokenProvider;
    @Mock private AuthenticationManager authenticationManager;

    @InjectMocks private AuthService authService;

    private User testUser;

    @BeforeEach
    void setUp() {
        testUser = User.builder()
                .id(1L).username("testuser").email("test@test.com")
                .password("encoded").fullName("Test User")
                .role(User.Role.DEVELOPER).active(true).build();
    }

    @Test
    void login_Success() {
        when(authenticationManager.authenticate(any())).thenReturn(
                new UsernamePasswordAuthenticationToken("testuser", "password"));
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(testUser));
        when(tokenProvider.generateAccessToken("testuser")).thenReturn("access-token");
        when(tokenProvider.generateRefreshToken("testuser")).thenReturn("refresh-token");

        AuthDto.LoginRequest request = new AuthDto.LoginRequest("testuser", "password");
        AuthDto.AuthResponse response = authService.login(request);

        assertNotNull(response);
        assertEquals("access-token", response.getAccessToken());
        assertEquals("testuser", response.getUsername());
        assertEquals("DEVELOPER", response.getRole());
    }

    @Test
    void signup_Success() {
        when(userRepository.existsByUsername("newuser")).thenReturn(false);
        when(userRepository.existsByEmail("new@test.com")).thenReturn(false);
        when(passwordEncoder.encode("password")).thenReturn("encoded");
        when(userRepository.save(any(User.class))).thenReturn(testUser);
        when(tokenProvider.generateAccessToken(any(String.class))).thenReturn("access-token");
        when(tokenProvider.generateRefreshToken(any(String.class))).thenReturn("refresh-token");

        AuthDto.SignupRequest request = new AuthDto.SignupRequest("newuser", "new@test.com", "password", "New User", "DEVELOPER");
        AuthDto.AuthResponse response = authService.signup(request);

        assertNotNull(response);
        verify(userRepository).save(any(User.class));
    }

    @Test
    void signup_DuplicateUsername_ThrowsException() {
        when(userRepository.existsByUsername("existing")).thenReturn(true);

        AuthDto.SignupRequest request = new AuthDto.SignupRequest("existing", "new@test.com", "password", "User", null);
        assertThrows(Exception.class, () -> authService.signup(request));
    }
}
