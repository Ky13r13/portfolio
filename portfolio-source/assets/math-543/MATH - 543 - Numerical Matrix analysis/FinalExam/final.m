%% Setup
clc; clear;
N = 20;
eigvals = 3*(1:N);
Lambda = diag(eigvals);
disp('True Eigen Vals')
disp(eigvals)
%% 1a - Symmetric Matrix
[Qsym, ~] = qr(randn(N));
Asym = Qsym * Lambda * Qsym';
disp('Symmetric Matrix Eigenvalues (Library Call):')
disp(sort(eig(Asym))')

%% 1b - Non-Symmetric Matrix
T = diag(eigvals) + triu(randn(N),1);
[Qnonsym, ~] = qr(randn(N) + 1i*randn(N));
Anonsym = real(Qnonsym * T * Qnonsym');
disp('Non-Symmetric Matrix Eigenvalues (Library Call):')
disp(sort(real(eig(Anonsym)))')

%% 2a - Hessenberg Forms
tol = 1e-12;
Hsym = hess(Asym);
Hnonsym = hess(Anonsym);

figure; spy(abs(Hsym) > tol); title('Symmetric Matrix - Hessenberg');
figure; spy(abs(Hnonsym) > tol); title('Non-Symmetric Matrix - Hessenberg');

%% 3 - QR Algorithm with Wilkinson Shifts
function [lambdas, iter_counts, total_iters] = qr_wilkinson_all_track(H, tol)
    n = size(H, 1);
    lambdas = zeros(n, 1);
    iter_counts = zeros(n, 1);
    total_iters = 0;
    A = H;
    for k = n:-1:2
        count = 0;
        prev_lambda = A(k,k);
        while abs(A(k, k-1)) > tol
            a = A(k-1,k-1); b = A(k-1,k); d = A(k,k);
            delta = (a - d)/2;
            mu = d - sign(delta) * b^2 / (abs(delta) + sqrt(delta^2 + b^2));
            [Q, R] = qr(A(1:k,1:k) - mu*eye(k));
            A(1:k,1:k) = R * Q + mu * eye(k);
            count = count + 1;
            curr_lambda = A(k,k);
            if abs(curr_lambda - prev_lambda) < tol
                break;
            end
            prev_lambda = curr_lambda;
        end
        lambdas(k) = A(k,k);
        iter_counts(k) = count;
        total_iters = total_iters + count;
        A = A(1:k-1, 1:k-1);
    end
    lambdas(1) = A(1,1);
    iter_counts(1) = 0;
end

[lambdassym, iterssym, ~] = qr_wilkinson_all_track(Hsym, tol);
[lambdasnonsym, itersnonsym, ~] = qr_wilkinson_all_track(Hnonsym, tol);

fprintf('\n--- QR Iteration Results (Symmetric) ---\n');
cumulative = 0;
for i = N:-1:2
    cumulative = cumulative + iterssym(i);
    fprintf('%2d\t%10.8f\t%5d\t\t%5d\n', i, lambdassym(i), iterssym(i), cumulative);
end
fprintf(' 1\t%10.8f\t     -\t\t%5d\n', lambdassym(1), cumulative);

fprintf('\n--- QR Iteration Results (Non-Symmetric) ---\n');
cumulative = 0;
for i = N:-1:2
    cumulative = cumulative + itersnonsym(i);
    fprintf('%2d\t%10.8f\t%5d\t\t%5d\n', i, lambdasnonsym(i), itersnonsym(i), cumulative);
end
fprintf(' 1\t%10.8f\t     -\t\t%5d\n', lambdasnonsym(1), cumulative);

%% 4 - Relative Errors
true_eigs = eigvals';

sorted_sym = sort(real(lambdassym));
rel_err_sym = abs(sorted_sym - true_eigs) ./ abs(true_eigs);

fprintf('\n--- Relative Errors (Symmetric) ---\n');
for i = 1:N
    fprintf('%2d\t%.16f\t%.16e\n', i, sorted_sym(i), rel_err_sym(i));
end

sorted_nonsym = sort(real(lambdasnonsym));
rel_err_nonsym = abs(sorted_nonsym - true_eigs) ./ abs(true_eigs);

fprintf('\n--- Relative Errors (Non-Symmetric) ---\n');
for i = 1:N
    fprintf('%2d\t%.16f\t%.16e\n', i, sorted_nonsym(i), rel_err_nonsym(i));
end

%% 5 - Inverse Iteration and Rayleigh Quotient
fprintf('\n--- Inverse Iteration (Symmetric) ---\n');
[~, idxs] = maxk(rel_err_sym, 5);
for i = 1:5
    idx = idxs(i);
    mu = sorted_sym(idx);
    x = randn(N,1);
    x = (Asym - mu*eye(N)) \ x;
    x = x / norm(x);
    rq = (x' * Asym * x) / (x' * x);
    rel_diff = abs(rq - mu) / abs(mu);
    fprintf('%2d\t%.16f\t%.16f\t%.16e\n', idx, mu, rq, rel_diff);
end

fprintf('\n--- Inverse Iteration (Non-Symmetric) ---\n');
[~, idxs] = maxk(rel_err_nonsym, 5);
for i = 1:5
    idx = idxs(i);
    mu = sorted_nonsym(idx);
    x = randn(N,1);
    x = (Anonsym - mu*eye(N)) \ x;
    x = x / norm(x);
    rq = (x' * Anonsym * x) / (x' * x);
    rel_diff = abs(rq - mu) / abs(mu);
    fprintf('%2d\t%.16f\t%.16f\t%.16e\n', idx, mu, rq, rel_diff);
end
