





%part a
% delta is 0.0001 

A = [1 1; 1 1.0001; 1 1.0001];
b = [2; 0.0001; 4.0001];
format rational  % Ensure exact results

A_pinv = pinv(sym(A)); 

P = A * A_pinv;

% Display 
disp('Exact Pseudoinverse A+:');
disp(A_pinv);

disp('Exact Projection Matrix P:');
disp(P);

%part b

x_exact = A_pinv * sym(b);

y_exact = A * x_exact;


disp('Exact Least-Squares Solution x:');
disp(x_exact);

disp('Exact Projected Solution y = Ax:');
disp(y_exact);


%part c
format long  % Switch to numerical results


[U, S, V] = svd(A);
sigma_max = max(diag(S));
sigma_min = min(diag(S));


k_A = sigma_max / sigma_min;


x_num = double(A_pinv) * double(b);


y_num = A * x_num;

theta = acos(norm(y_num) / norm(b));


eta = norm(b - y_num) / norm(b);

% Display numerical results
disp('Numerical Condition Number k(A):');
disp(k_A);

disp('Numerical Angle theta (radians):');
disp(theta);

disp('Numerical Relative Error eta:');
disp(eta);



%part d


sigma_max = max(diag(S));
sigma_min = min(diag(S));


% 1. Standard Condition Number k(A)
k_A = sigma_max / sigma_min;

% 2. Condition Number for Least Squares Problem k(A)^2
k_A_squared = k_A^2;

% 3. Condition Number for Normal Equations k(A^T A)
k_ATA = k_A^2;  % Since k(A^T A) = k(A)^2

% 4. Condition Number of Pseudoinverse k(A+)
A_pinv = pinv(A);
sigma_pinv = svd(A_pinv);
k_A_pinv = max(sigma_pinv) / min(sigma_pinv);

% Display results
format long
disp('Condition Number k(A):');
disp(k_A);

disp('Condition Number for Least Squares Problem k(A)^2:');
disp(k_A_squared);

disp('Condition Number for Normal Equations k(A^T A):');
disp(k_ATA);

disp('Condition Number for Pseudoinverse k(A+):');
disp(k_A_pinv);


% part e

% Define small perturbation size
epsilon = 1e-4;

% Compute worst-case perturbations
v_min = V(:, end);             % Right singular vector 
u_min = U(:, end);             % Left singular vector 
delta_b = epsilon *A* v_min; 
delta_A = epsilon * sigma_min * (u_min * v_min');

disp('Worst-case perturbation Delta b:');
disp(delta_b);

disp('Worst-case perturbation Delta A:');
disp(delta_A);


A_perturbed = A + delta_A;
b_perturbed = [2; 0.0001; 4.0001] + delta_b;

% Compute new least squares solutions
x_original = pinv(A) * [2; 0.0001; 4.0001];
x_perturbed_b = pinv(A) * b_perturbed;  % Effect of Delta b
x_perturbed_A = pinv(A_perturbed) * [2; 0.0001; 4.0001];  % Effect of Delta A

% Compute relative changes to verify condition numbers
relative_error_x_b = norm(x_perturbed_b - x_original) / norm(x_original);
relative_error_x_A = norm(x_perturbed_A - x_original) / norm(x_original);

% Expected bounds using condition numbers
expected_bound_b = k_A * norm(delta_b) / norm(b_perturbed);
expected_bound_A = k_A_squared * norm(delta_A) / norm(A);

disp('Relative Change in x due to Delta b:');
disp(relative_error_x_b);

disp('Expected Bound for Delta b (k(A)):');
disp(expected_bound_b);

disp('Relative Change in x due to Delta A:');
disp(relative_error_x_A);

disp('Expected Bound for Delta A (k(A)^2):');
disp(expected_bound_A);


% Problem 2 

x = linspace(0, 1, 101)';
L = 1000; %  "see something interesting"
c = zeros(L+1, 1);

for k = 0:L
    A = x .^ (0:k);  %  Vandermonde matrix
    A = fliplr(A);   
    c(k+1) = cond(A);
end

semilogy(0:L, c, 'o-');
xlabel('Degree k');
ylabel('Condition Number (log scale)');
title('Condition Number vs Polynomial Degree (Vandermonde Matrix)');
grid on;
