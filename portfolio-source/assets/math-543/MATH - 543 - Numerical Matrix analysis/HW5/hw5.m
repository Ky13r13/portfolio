

clc; clear; close all;

m_values = [8, 16, 32, 64, 128,256,512]; % Different matrix sizes
num_matrices = 100;

figure;
hold on;
title('Eigenvalue Distribution for Random Matrices');
xlabel('Re(\lambda)');
ylabel('Im(\lambda)');
grid on;

for m = m_values
    eigenvalues = [];
    
    for i = 1:num_matrices
        A = randn(m, m) / sqrt(m); 
        eigvals = eig(A); 
        eigenvalues = [eigenvalues; eigvals]; 
    end
    
    scatter(real(eigenvalues), imag(eigenvalues), 10, 'filled', 'DisplayName', sprintf('m=%d', m));
end

legend;
hold off;

%% Part (b): Spectral Radius and 2-Norm
spectral_radius = zeros(length(m_values), num_matrices);
matrix_norms = zeros(length(m_values), num_matrices);

for idx = 1:length(m_values)
    m = m_values(idx);
    
    for i = 1:num_matrices
        A = randn(m, m) / sqrt(m);
        spectral_radius(idx, i) = max(abs(eig(A))); % spectral radius
        matrix_norms(idx, i) = norm(A, 2); % 2-norm
    end
end

figure;
subplot(1,2,1);
boxplot(spectral_radius', 'Labels', string(m_values));
title('Spectral Radius Distribution');
xlabel('Matrix Size m');
ylabel('\rho(A)');

subplot(1,2,2);
boxplot(matrix_norms', 'Labels', string(m_values));
title('2-Norm Distribution');
xlabel('Matrix Size m');
ylabel('||A||_2');

%% Part (c): Smallest Singular Value
smallest_singular_values = zeros(length(m_values), num_matrices);

for idx = 1:length(m_values)
    m = m_values(idx);
    
    for i = 1:num_matrices
        A = randn(m, m) / sqrt(m);
        singular_values = svd(A);
        smallest_singular_values(idx, i) = min(singular_values);
    end
end

figure;
boxplot(smallest_singular_values', 'Labels', string(m_values));
title('Smallest Singular Value Distribution');
xlabel('Matrix Size m');
ylabel('\sigma_{\min}(A)');
grid on;

