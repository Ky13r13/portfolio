% Script to analyze ||e^{tA}||_2 vs. t and compare with e^{t * alpha(A)}
% for 10 random matrices

t = linspace(0, 20, 150);  % 150 data points in [0, 20]
num_matrices = 10;

figure;
hold on;

for k = 1:num_matrices
    % Generate random 10x10 matrix and shift eigenvalues
    A = randn(10) - 2*eye(10);

    % Preallocate norm vector
    norm_vals = zeros(size(t));

    for i = 1:length(t)
        expAt = expm(t(i) * A);
        norm_vals(i) = norm(expAt, 2); % 2-norm (spectral norm)
    end

    % Compute spectral abscissa
    eigvals = eig(A);
    alphaA = max(real(eigvals));

    % Compare with e^{t * alpha(A)}
    comparison_line = exp(t * alphaA);

    % Plot norm ||e^{tA}||_2 and e^{t*alpha(A)} on log scale
    semilogy(t, norm_vals, 'b');
    semilogy(t, comparison_line, 'r--');
end

title('Comparison of ||e^{tA}||_2 and e^{t·\alpha(A)} for 10 Random Matrices');
xlabel('t');
ylabel('Norm (log scale)');
legend('||e^{tA}||_2', 'e^{t·\alpha(A)}', 'Location', 'northwest');
grid on;


%% problem 2

function H = hessenberg_householder(A)
    % Reduces a square matrix A to Hessenberg form using Householder reflections
    [n, ~] = size(A);
    H = A;

    for k = 1:n-2
        x = H(k+1:n, k);
        e1 = zeros(length(x), 1); e1(1) = 1;
        v = sign(x(1)) * norm(x) * e1 + x;
        v = v / norm(v);

        % Apply transformation on both sides: H := Q' * H * Q
        H(k+1:n, k:n) = H(k+1:n, k:n) - 2 * v * (v' * H(k+1:n, k:n));
        H(1:n, k+1:n) = H(1:n, k+1:n) - 2 * (H(1:n, k+1:n) * v) * v';
    end
end

% 5x5 Example
A1 = randn(5);
H1 = hessenberg_householder(A1);
disp('5x5 validation:');
disp(norm(H1 - triu(H1, -1)));  % should be near zero
disp(norm(H1 - A1));            % should NOT be near zero

% 7x7 Example
A2 = randn(7);
H2 = hessenberg_householder(A2);
disp('7x7 validation:');
disp(norm(H2 - triu(H2, -1)));

% 9x9 Random Matrix
Atest = randn(9);

% Custom Householder Hessenberg reduction
H_custom = hessenberg_householder(Atest);

% MATLAB's built-in function
[Q_lib, H_lib] = hess(Atest);  % Q is orthogonal, H is Hessenberg

% Check: Is H_lib in Hessenberg form?
disp('Built-in H is Hessenberg?');
disp(norm(H_lib - triu(H_lib, -1)));  % Should be ~1e-15

% Check: Are H_custom and H_lib similar?
% They won't be exactly equal because the transformations differ,
% but they should be similar via an orthogonal transform.

% Validate similarity: A = Q * H_lib * Q'
A_reconstructed = Q_lib * H_lib * Q_lib';
disp('||A - Q*H*Q''|| (should be ~0):');
disp(norm(Atest - A_reconstructed));

% Compare custom and library Hessenberg forms (up to similarity)
disp('||H_custom - H_lib|| (NOT necessarily small):');
disp(norm(H_custom - H_lib));

%% problem 3

function [lambda, v, num_iters] = rayleigh_quotient_iteration(A, x0, tol, max_iters)
    % Inputs:
    % A - symmetric matrix
    % x0 - initial guess vector
    % tol - tolerance for convergence
    % max_iters - maximum number of iterations

    x = x0 / norm(x0);
    lambda_old = x' * A * x;

    for k = 1:max_iters
        % Shift
        mu = x' * A * x;

        % Solve (A - mu*I) y = x
        y = (A - mu * eye(size(A))) \ x;

        % Normalize
        x = y / norm(y);

        % Rayleigh quotient update
        lambda_new = x' * A * x;

        if abs(lambda_new - lambda_old) < tol
            break;
        end

        lambda_old = lambda_new;
    end

    lambda = lambda_new;
    v = x;
    num_iters = k;
end


% Create symmetric matrix
Athree= randn(15);
Athree = (Athree + Athree') / 2;

% Initial guess (can be random)
x0 = randn(15, 1);

% Run RQI
[lambda_rqi, v_rqi, iters] = rayleigh_quotient_iteration(Athree, x0, 1e-10, 100);

% Compare with MATLAB's eig()
[V, D] = eig(Athree);
eigenvalues = diag(D);

% Find closest library eigenvalue to RQI result
[closest_diff, idx] = min(abs(eigenvalues - lambda_rqi));
lambda_true = eigenvalues(idx);
v_true = V(:, idx);

% Normalize and compare vectors up to sign
alignment = abs(dot(v_rqi, v_true));

fprintf('RQI converged in %d iterations.\n', iters);
fprintf('RQI eigenvalue:     %.12f\n', lambda_rqi);
fprintf('Closest eig value:  %.12f (diff = %.2e)\n', lambda_true, abs(lambda_true - lambda_rqi));
fprintf('Eigenvector match (|dot|): %.6f\n', alignment);


%% extra

% Bauer–Fike Visualization

% Step 1: Create diagonalizable matrix A (15x15)
Aextra= randn(15);
[V, D] = eig(Aextra);  % Diagonalize: A = V * D * V^-1
eigAextra = diag(D);   % Eigenvalues of A

% Step 2: Create a perturbation
deltaAextra = 1e-2 * randn(15);       % Small random perturbation
A_perturbed = Aextra + deltaAextra;
eigA_perturbed = eig(A_perturbed);

% Step 3: Compute Bauer–Fike disks
kappaV = cond(V);                % 2-norm condition number
radii = kappaV * norm(deltaAextra, 2); % Uniform radius for each disk

% Step 4: Plot original and perturbed eigenvalues
figure;
hold on;
axis equal;
title('Bauer–Fike Disks and Eigenvalue Perturbation');
xlabel('Re'); ylabel('Im');

% Plot eigenvalues of A
plot(real(eigAextra), imag(eigAextra), 'bo', 'MarkerFaceColor', 'b');

% Plot perturbed eigenvalues
plot(real(eigA_perturbed), imag(eigA_perturbed), 'rx', 'MarkerSize', 8, 'LineWidth', 1.5);

% Plot disks around each eigenvalue of A
theta = linspace(0, 2*pi, 200);
for j = 1:length(eigAextra)
    center = eigAextra(j);
    circle = center + radii * exp(1i * theta);
    plot(real(circle), imag(circle), 'b--');
end

legend('Eigenvalues of A', 'Eigenvalues of A + δA', 'Bauer–Fike Disks');
grid on;
