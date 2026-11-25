function plot_growth_factors()
    %% 1. Growth Factor for Normal Distribution (log-log scatter)
    ms = round(logspace(1, 3, 50)); % m values from 10^1 to 10^3
    trials = 496; % number of matrices per size
    rhos = [];

    figure;
    hold on;
    for m = ms
        for i = 1:trials
            A = randn(m); % N(0,1)
            rho = growth_factor(A);
            rhos = [rhos; m, rho];
        end
    end
    loglog(rhos(:,1), rhos(:,2), '.');
    hold on;
    loglog(ms, sqrt(ms), 'k--');
    text(50, 10, 'm^{1/2}');
    xlabel('m'); ylabel('growth factor \rho');
    title('Growth Factor for Normal Random Matrices');
    grid on;

    %% 2. Probability Density for Normal Distribution
    figure;
    hold on;
    dims = [8, 16, 32, 64];
    N = 2^20; % 1048576
    edges = linspace(1, 10, 200);

    for m = dims
        rhos = zeros(N,1);
        for i = 1:N
            A = randn(m);
            rhos(i) = growth_factor(A);
        end
        h = histogram(rhos, edges, 'Normalization', 'pdf');
        plot(h.BinEdges(1:end-1), h.Values);
    end
    set(gca, 'YScale', 'log');
    xlabel('\rho'); ylabel('probability density');
    legend('m = 8', 'm = 16', 'm = 32', 'm = 64');
    title('Probability Density of Growth Factors (Normal)');
    grid on;

    %% 3. Growth Factor for Uniform Distribution [0,1]
    figure;
    hold on;
    ms = round(logspace(1, log10(2048), 50));
    trials = 1024;
    rhos = [];

    for m = ms
        for i = 1:trials
            A = rand(m); % uniform in [0,1]
            rho = growth_factor(A);
            rhos = [rhos; m, rho];
        end
    end
    loglog(rhos(:,1), rhos(:,2), '.');
    hold on;
    loglog(ms, sqrt(ms), 'k--');
    text(100, 10, 'm^{1/2}');
    xlabel('m'); ylabel('growth factor \rho');
    title('Growth Factor for Uniform Random Matrices');
    grid on;

    %% 4. Probability Density for Uniform Distribution
    figure;
    hold on;
    dims = [8, 16, 32, 64];
    N = 2^20; % 1048576
    edges = linspace(1, 10, 200);

    for m = dims
        rhos = zeros(N,1);
        for i = 1:N
            A = rand(m); % uniform in [0,1]
            rhos(i) = growth_factor(A);
        end
        h = histogram(rhos, edges, 'Normalization', 'pdf');
        plot(h.BinEdges(1:end-1), h.Values);
    end
    set(gca, 'YScale', 'log');
    xlabel('\rho'); ylabel('probability density');
    legend('m = 8', 'm = 16', 'm = 32', 'm = 64');
    title('Probability Density of Growth Factors (Uniform)');
    grid on;
end

function rho = growth_factor(A)
    % Computes growth factor using Gaussian Elimination with Partial Pivoting
    n = size(A,1);
    maxA = max(abs(A(:)));
    for k = 1:n-1
        [~, idx] = max(abs(A(k:n,k)));
        idx = idx + k - 1;
        A([k idx], :) = A([idx k], :);
        A(k+1:n,k) = A(k+1:n,k) / A(k,k);
        A(k+1:n,k+1:n) = A(k+1:n,k+1:n) - A(k+1:n,k) * A(k,k+1:n);
    end
    rho = max(abs(A(:))) / maxA;
end