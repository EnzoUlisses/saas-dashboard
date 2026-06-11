package com.projeto.api.service;

import com.projeto.api.dto.CadastroRequestDTO;
import com.projeto.api.dto.LoginRequestDTO;
import com.projeto.api.dto.LoginResponseDTO;
import com.projeto.api.entity.Usuario;
import com.projeto.api.repository.UsuarioRepository;
import com.projeto.api.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    @Transactional
    public LoginResponseDTO login(LoginRequestDTO request) {
        // Lança BadCredentialsException automaticamente se credenciais inválidas
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getSenha())
        );

        Usuario usuario = usuarioRepository.findByEmail(request.getEmail())
                .orElseThrow();

        String token = jwtUtil.gerarToken(usuario);
        return new LoginResponseDTO(token, "Bearer", usuario.getEmail(), usuario.getNome(), usuario.getRole());
    }

    @Transactional
    public void cadastrar(CadastroRequestDTO request) {
        if (usuarioRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("E-mail já cadastrado: " + request.getEmail());
        }

        Usuario usuario = Usuario.builder()
                .nome(request.getNome())
                .email(request.getEmail())
                .senha(passwordEncoder.encode(request.getSenha()))
                .role(request.getRole())
                .build();

        usuarioRepository.save(usuario);
    }
}
